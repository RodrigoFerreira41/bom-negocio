import {ACADEMY_TABLES} from './academy/migrate.mjs';
// Provisionamento exclusivo do banco bom-negocio-ia. Nenhuma chave é impressa.
import {readFile,appendFile} from 'node:fs/promises';
import {randomBytes,createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {ACCOUNT_ID} from './cloudflare-connection.mjs';
const WORKER='bom-negocio',DB_NAME='bom-negocio-ia';
const EXPECTED={
  users:['id','username','password_hash','salt','recovery_hash','credits','created_at','terms_version'],
  sessions:['token_hash','user_id','expires_at'],
  workspaces:['user_id','data','revision','updated_at'],
  attempts:['bucket','count','expires_at'],
  ai_requests:['id','user_id','request_hash','provider','model','created_at','day','status','result_json','input_tokens','output_tokens'],
  credit_events:['id','actor_id','user_id','amount','created_at']
};
const UUID=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
export async function prepareDatabase(apiToken,schema,fetcher=fetch,generateSecret=()=>randomBytes(32).toString('hex')){
  if(typeof apiToken!=='string'||!apiToken.trim()||/[\r\n]/.test(apiToken))throw new Error('CLOUDFLARE_API_TOKEN ausente ou inválido.');
  if(typeof schema!=='string'||!schema.includes('CREATE TABLE IF NOT EXISTS users'))throw new Error('Migração de contas ausente.');
  const base='https://api.cloudflare.com/client/v4/accounts/'+ACCOUNT_ID+'/';
  async function call(path,label,method='GET',body){
    let response;
    try{response=await fetcher(base+path,{method,headers:{Authorization:'Bearer '+apiToken.trim(),'Content-Type':'application/json',Accept:'application/json'},body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(30000),redirect:'error'});}
    catch{throw new Error(label+': falha de conexão. Não houve repetição automática.');}
    if(!response.ok){await response.body?.cancel();throw new Error(label+': HTTP '+response.status+'. Verifique as permissões do token.');}
    let data;try{data=await response.json();}catch{throw new Error(label+': resposta inválida.');}
    if(data.success!==true)throw new Error(label+': a Cloudflare não confirmou a operação.');
    return data;
  }
  const getSettings=async()=>{const data=await call('workers/scripts/'+WORKER+'/settings','Configuração do Worker');if(!Array.isArray(data.result?.bindings))throw new Error('Configuração de bindings inesperada.');return data.result;};
  const settings=await getSettings();
  const binding=settings.bindings.find(b=>b.name==='DB');
  const auth=settings.bindings.find(b=>b.name==='AUTH_PEPPER');
  if(binding&&binding.type!=='d1')throw new Error('O nome DB já é usado por outro recurso. Configuração preservada.');
  if(auth&&auth.type!=='secret_text')throw new Error('AUTH_PEPPER já existe com outro tipo. Configuração preservada.');
  const list=await call('d1/database?per_page=100','Listagem de bancos');
  if(!Array.isArray(list.result))throw new Error('Listagem de bancos inesperada.');
  if(list.result_info?.total_count>100)throw new Error('Há mais bancos do que o limite de inspeção. Nenhum banco foi criado.');
  const matches=list.result.filter(db=>db.name===DB_NAME);
  if(matches.length>1)throw new Error('Há bancos com nomes duplicados. Nenhuma alteração foi aplicada.');
  let database=matches[0];
  if(binding&&(!database||binding.id!==database.uuid))throw new Error('O binding DB aponta para outro banco. Configuração preservada.');
  if(!database){
    const created=await call('d1/database','Criação do banco D1','POST',{name:DB_NAME});
    database=created.result;
  }
  if(!UUID.test(database?.uuid||''))throw new Error('Identificador do banco inválido. Interrompido antes das consultas.');
  const dbPath='d1/database/'+database.uuid+'/query';
  async function query(sql){
    const data=await call(dbPath,'Consulta ao banco','POST',{sql,params:[]});
    if(!Array.isArray(data.result)||data.result.some(item=>item.success!==true))throw new Error('O banco não confirmou todas as instruções SQL.');
    return data.result;
  }
  const hash=createHash('sha256').update(schema).digest('hex');
  const tables=(await query("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%' AND name NOT LIKE 'd1_%';"))[0].results.map(row=>row.name);
  if(tables.length){
    if(!tables.includes('_bnia_schema')||tables.some(name=>!Object.hasOwn(EXPECTED,name)&&name!=='_bnia_schema'&&!ACADEMY_TABLES.includes(name)))throw new Error('Banco existente sem identificação compatível. Dados preservados; revisão necessária.');
    const marker=(await query("SELECT schema_hash FROM _bnia_schema WHERE version='0001_accounts';"))[0].results[0];
    if(marker?.schema_hash!==hash)throw new Error('A migração existente difere da versão atual. Nenhum dado foi alterado.');
  }else{
    await query(schema.replace(/^\s*PRAGMA foreign_keys\s*=\s*ON\s*;\s*/i,''));
  }
  const tableNames=Object.keys(EXPECTED);
  const infos=await query(tableNames.map(name=>'PRAGMA table_info('+name+');').join('\n'));
  if(infos.length!==tableNames.length||infos.some((result,index)=>!EXPECTED[tableNames[index]].every(column=>result.results.some(row=>row.name===column))))throw new Error('O esquema não corresponde à aplicação. Interrompido antes de configurar a autenticação.');
  if(!tables.length)await query("CREATE TABLE IF NOT EXISTS _bnia_schema(version TEXT PRIMARY KEY,schema_hash TEXT NOT NULL,applied_at INTEGER NOT NULL); INSERT INTO _bnia_schema(version,schema_hash,applied_at) VALUES('0001_accounts','"+hash+"',unixepoch());");
  // Reler antes de criar: nunca substituir deliberadamente um pepper existente.
  const latest=await getSettings(),existing=latest.bindings.find(b=>b.name==='AUTH_PEPPER');
  if(existing&&existing.type!=='secret_text')throw new Error('AUTH_PEPPER mudou durante a execução. Configuração preservada.');
  if(!existing){
    const secret=generateSecret();
    if(typeof secret!=='string'||secret.length<64||/[\r\n]/.test(secret))throw new Error('Não foi possível gerar a configuração segura.');
    await call('workers/scripts/'+WORKER+'/secrets','Criação da configuração de autenticação','PUT',{name:'AUTH_PEPPER',text:secret,type:'secret_text'});
  }
  const verified=await getSettings();
  if(!verified.bindings.some(b=>b.name==='AUTH_PEPPER'&&b.type==='secret_text'))throw new Error('A configuração de autenticação ainda não foi confirmada.');
  return {databaseId:database.uuid,databaseName:DB_NAME,schemaReady:true,authenticationSecretConfigured:true,databaseBound:Boolean(binding)};
}
async function main(){
  try{
    const schema=await readFile(new URL('../migrations/0001_accounts.sql',import.meta.url),'utf8');
    const result=await prepareDatabase(process.env.CLOUDFLARE_API_TOKEN,schema);
    const lines=['## Infraestrutura de contas preparada','',
      'Database ID: '+result.databaseId,
      'Database name: '+result.databaseName,
      'Schema: validado.',
      'AUTH_PEPPER: configurado sem exibir ou substituir valor existente.',
      'Binding DB: '+(result.databaseBound?'já existente.':'pendente de inclusão no wrangler.jsonc e publicação.'),
      '',
      'Cadastro público, APIs pagas, pagamentos, DNS e plano de hospedagem não foram ativados ou alterados.'
    ];
    console.log(lines.join('\n'));
    if(process.env.GITHUB_STEP_SUMMARY)await appendFile(process.env.GITHUB_STEP_SUMMARY,lines.join('\n')+'\n');
  }catch(error){console.error(error.message);process.exitCode=1;}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await main();
