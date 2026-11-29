// Usa a senha exclusivamente dos Secrets do GitHub; não imprime credenciais.
import {randomBytes} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {appendFile} from 'node:fs/promises';
import {ACCOUNT_ID} from './cloudflare-connection.mjs';
const SITE='https://bomnegocioia.com.br',WORKER='bom-negocio',OWNER='rodrigo';
const UUID=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
export async function bootstrapOwner(cfToken,password,fetcher=fetch,sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms))){
 if(typeof password!=='string'||password.length<16||password.length>256||/[\r\n]/.test(password))throw new Error('Crie o secret BOM_NEGOCIO_ADMIN_PASSWORD com uma senha exclusiva do site, de 16 a 256 caracteres, sem quebra de linha.');
 if(typeof cfToken!=='string'||!cfToken.trim()||/[\r\n]/.test(cfToken))throw new Error('CLOUDFLARE_API_TOKEN ausente ou inválido.');
 async function send(url,options,label,allow404=false){
  let response;try{response=await fetcher(url,{...options,redirect:'error',signal:AbortSignal.timeout(30000)});}catch{throw new Error(label+': falha de conexão. Não houve repetição automática da operação.');}
  if(allow404&&response.status===404){await response.body?.cancel();return {response,data:null};}
  if(!response.ok){await response.body?.cancel();throw new Error(label+': HTTP '+response.status+'. Nenhuma senha existente será substituída.');}
  let data;try{data=await response.json();}catch{throw new Error(label+': resposta inválida.');}
  return {response,data};
 }
 async function cloudflare(path,method='GET',body,allow404=false){
  const result=await send('https://api.cloudflare.com/client/v4/accounts/'+ACCOUNT_ID+'/workers/scripts/'+WORKER+'/'+path,{method,headers:{Authorization:'Bearer '+cfToken.trim(),'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body)},'Configuração Cloudflare',allow404);
  if(result.data&&result.data.success!==true)throw new Error('A Cloudflare não confirmou a configuração.');
  return result.data?.result;
 }
 const site=(path,method='GET',body,headers={})=>send(SITE+'/api'+path,{method,headers:{Origin:SITE,Accept:'application/json','Content-Type':'application/json',...headers},body:body===undefined?undefined:JSON.stringify(body)},'Acesso ao site');
 const initial=(await site('/setup/status')).data;
 if(initial.supported!==true)throw new Error('A versão com inicialização privada ainda não foi publicada.');
 let ownsKey=false;
 try{
  if(!initial.initialized){
   const settings=await cloudflare('settings');
   if(!Array.isArray(settings?.bindings)||settings.bindings.some(b=>b.name==='OWNER_SETUP_KEY'))throw new Error('Já existe uma inicialização temporária. Configuração preservada; aguarde revisão.');
   const key=Math.floor(Date.now()/1000)+'.'+randomBytes(32).toString('hex');
   ownsKey=true;
   await cloudflare('secrets','PUT',{name:'OWNER_SETUP_KEY',type:'secret_text',text:key});
   let ready=false;
   for(let attempt=0;attempt<10;attempt++){
    const status=(await site('/setup/status')).data;
    if(status.initialized)throw new Error('Uma conta já foi criada durante a inicialização.');
    if(status.available){ready=true;break;}
    await sleep(2000);
   }
   if(!ready)throw new Error('A configuração temporária ainda não está disponível.');
   await site('/setup/owner','POST',{username:OWNER,password},{'X-Bnia-Owner-Setup':key});
  }
  const login=await site('/auth/login','POST',{username:OWNER,password});
  const cookies=login.response.headers.getSetCookie?.()||[login.response.headers.get('set-cookie')||''];
  const cookie=cookies.find(value=>value.startsWith('__Host-bnia-session='))?.split(';')[0];
  if(!cookie)throw new Error('O site não confirmou o cookie de sessão seguro.');
  let info,state,logoutVerified=false;
  try{
   info=(await site('/me','GET',undefined,{Cookie:cookie})).data.user;
   if(info?.username!==OWNER||!UUID.test(info.id||''))throw new Error('O usuário autenticado não corresponde à conta inicial.');
   state=(await site('/state','GET',undefined,{Cookie:cookie})).data;
   if(state.state?.version!==2||!Number.isSafeInteger(state.revision))throw new Error('Não foi possível validar o espaço privado no banco.');
   if(info.admin===true){
    const administration=(await site('/admin/users','GET',undefined,{Cookie:cookie})).data;
    if(!administration.users?.some(user=>user.id===info.id))throw new Error('O perfil administrativo não foi confirmado.');
   }
  }finally{
   await site('/auth/logout','POST',{}, {Cookie:cookie});
   const after=(await site('/me','GET',undefined,{Cookie:cookie})).data;
   if(after.user!==null)throw new Error('A sessão de teste não foi encerrada.');
   logoutVerified=true;
  }
  return {userId:info.id,username:OWNER,sessionVerified:true,stateAccessible:true,logoutVerified,adminConfigured:info.admin===true};
 }finally{
  if(ownsKey){
   await cloudflare('secrets/OWNER_SETUP_KEY','DELETE',undefined,true);
   const settings=await cloudflare('settings');
   if(settings.bindings?.some(b=>b.name==='OWNER_SETUP_KEY'))throw new Error('A configuração temporária precisa ser removida antes de continuar.');
  }
 }
}
async function main(){
 try{
  const result=await bootstrapOwner(process.env.CLOUDFLARE_API_TOKEN,process.env.BOM_NEGOCIO_ADMIN_PASSWORD);
  const lines=['## Conta inicial e login real verificados','','User ID: '+result.userId,'Usuário: '+result.username,'Login com senha: confirmado.','Espaço privado no D1: confirmado.','Logout da sessão de teste: confirmado.','Perfil administrativo: '+(result.adminConfigured?'confirmado.':'aguardando definir ADMIN_USER_ID com o ID acima.'),'','A senha não foi exibida. Nenhuma API paga ou cadastro público foi ativado. Após entrar, gere seu código de recuperação em Dados e privacidade.'];
  console.log(lines.join('\n'));if(process.env.GITHUB_STEP_SUMMARY)await appendFile(process.env.GITHUB_STEP_SUMMARY,lines.join('\n')+'\n');
 }catch(error){console.error(error.message);process.exitCode=1;}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await main();
