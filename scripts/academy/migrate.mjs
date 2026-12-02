import {readFile,appendFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {ACCOUNT_ID} from '../cloudflare-connection.mjs';
export const ACADEMY_TABLES=['academy_schema','academy_enrollments','academy_progress','academy_activities','academy_banks','academy_exams','academy_practices','academy_tickets','academy_commerce','academy_orders','academy_certificates','academy_audit','academy_admin_sessions','academy_mfa_used','academy_roles','academy_mfa'];
export async function migrateAcademy(token,schema,databaseId,fetcher=fetch){
  if(typeof token!=='string'||!token.trim()||/[\r\n]/.test(token))throw new Error('CLOUDFLARE_API_TOKEN ausente ou inválido.');
  if(!/^[a-f0-9-]{36}$/.test(databaseId)||typeof schema!=='string'||!schema.includes("'0002_academy'")||/(?:^|;)\s*(?:DROP|ALTER|DELETE|REPLACE)\b/im.test(schema))throw new Error('Migração aditiva ou banco inválido.');
  const base=`https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/`;
  async function call(path,method='GET',body){
    let response;try{response=await fetcher(base+path,{method,headers:{Authorization:'Bearer '+token.trim(),'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body),redirect:'error',signal:AbortSignal.timeout(30000)});}catch{throw new Error('Falha de conexão ao preparar a Academia. Nenhum retry automático.');}
    if(!response.ok){await response.body?.cancel();throw new Error('Cloudflare não confirmou a migração: HTTP '+response.status+'.');}
    const data=await response.json();if(data.success!==true)throw new Error('Cloudflare não confirmou a operação.');return data.result;
  }
  const settings=await call('workers/scripts/bom-negocio/settings');
  if(!settings.bindings?.some(b=>b.type==='d1'&&b.name==='DB'&&b.id===databaseId))throw new Error('Binding de banco diferente do configurado. Nenhum dado alterado.');
  const query=async sql=>{const result=await call('d1/database/'+databaseId+'/query','POST',{sql,params:[]});if(!Array.isArray(result)||result.some(r=>r.success!==true))throw new Error('D1 não confirmou todas as instruções.');return result;};
  const existing=(await query("SELECT name FROM sqlite_master WHERE type='table';"))[0].results.map(r=>r.name);
  if(!existing.includes('users'))throw new Error('Banco de contas não preparado. Nenhuma tabela da Academia criada.');
  if(existing.includes('academy_schema')){
    const version=(await query("SELECT version FROM academy_schema WHERE version='0002_academy';"))[0].results;
    if(version.length&&ACADEMY_TABLES.every(t=>existing.includes(t)))return {version:'0002_academy',tables:ACADEMY_TABLES.length,alreadyApplied:true};
    throw new Error('Migração parcial ou incompatível. Preservada para revisão, sem alteração automática.');
  }
  if(existing.some(t=>t.startsWith('academy_')))throw new Error('Tabelas da Academia sem versão reconhecida. Dados preservados.');
  await query(schema);
  const verified=(await query("SELECT name FROM sqlite_master WHERE type='table';"))[0].results.map(r=>r.name);
  if(!ACADEMY_TABLES.every(t=>verified.includes(t)))throw new Error('Não foi possível confirmar todas as tabelas da Academia.');
  return {version:'0002_academy',tables:ACADEMY_TABLES.length,alreadyApplied:false};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){try{
  const [schema,config]=await Promise.all([readFile(new URL('../../migrations/0002_academy.sql',import.meta.url),'utf8'),readFile(new URL('../../wrangler.jsonc',import.meta.url),'utf8')]);
  const id=JSON.parse(config).d1_databases.find(b=>b.binding==='DB').database_id;
  const result=await migrateAcademy(process.env.CLOUDFLARE_API_TOKEN,schema,id);
  const message='Academia SGI: '+result.version+', '+result.tables+' tabelas confirmadas. Contas existentes preservadas; pagamentos e emissão comercial não ativados.\n';console.log(message);
  if(process.env.GITHUB_STEP_SUMMARY)await appendFile(process.env.GITHUB_STEP_SUMMARY,message);
}catch(error){console.error(error.message);process.exitCode=1;}}
