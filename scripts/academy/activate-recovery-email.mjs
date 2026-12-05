import {appendFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
const ACCOUNT='674ea8423e96cfd337cf4c242263789c',DATABASE='6db37485-7144-4e5a-98a0-b99b4b659b5b';
const FROM='acesso@bomnegocioia.com.br',TO='academiadosgi@gmail.com';
// Não cria conta no provedor, não modifica DNS e nunca imprime credenciais.
export async function activateRecoveryEmail({cloudflareToken,resendKey,runId='manual'},fetcher=fetch,pause=ms=>new Promise(r=>setTimeout(r,ms))){
 if(!cloudflareToken||!resendKey)return {activated:false,reason:'Cadastre RESEND_API_KEY em Secrets após criar sua conta e verificar o domínio no Resend.'};
 const request=async(url,key,method='GET',body,extra={})=>{
  let response;try{response=await fetcher(url,{method,headers:{Authorization:'Bearer '+key,'Content-Type':'application/json',...extra},...(body?{body:JSON.stringify(body)}:{}),redirect:'error',signal:AbortSignal.timeout(15000)});}catch{throw Error('O serviço de configuração não respondeu. Nenhuma entrega foi presumida.');}
  if(!response.ok){await response.body?.cancel();throw Error('O serviço recusou a operação: HTTP '+response.status+'. Confira permissões e domínio, sem divulgar a chave.');}
  try{return await response.json();}catch{throw Error('Resposta inválida do serviço de configuração.');}
 };
 const base='https://api.cloudflare.com/client/v4/accounts/'+ACCOUNT+'/workers/scripts/bom-negocio';
 const settings=await request(base+'/settings',cloudflareToken);
 if(!settings.success||!settings.result?.bindings?.some(b=>b.type==='d1'&&b.name==='DB'&&b.id===DATABASE))throw Error('Worker e banco esperados não confirmados.');
 if(!settings.result.bindings.some(b=>b.type==='plain_text'&&b.name==='MAIL_FROM'&&b.text===FROM))throw Error('Publique primeiro a configuração do remetente prevista no site.');
 const domainList=await request('https://api.resend.com/domains',resendKey);
 const domain=domainList.data?.find(d=>d.name==='bomnegocioia.com.br'&&d.status==='verified');
 if(!domain)return {activated:false,reason:'Verifique bomnegocioia.com.br no Resend usando os registros DNS fornecidos pelo serviço. Não altere o MX principal sem necessidade.'};
 const sent=await request('https://api.resend.com/emails',resendKey,'POST',{
  from:'Academia do SGI <'+FROM+'>',to:[TO],reply_to:TO,
  subject:'Teste de entrega - Recuperação de acesso Academia do SGI',
  text:'Este é um teste técnico solicitado pelo responsável da Academia do SGI. Nenhuma senha ou dado de aluno é enviado. O sistema só ativará os links automáticos após a confirmação técnica de entrega pelo provedor.'
 },{'Idempotency-Key':'academy-email-activation-'+String(runId).replace(/[^a-zA-Z0-9_-]/g,'').slice(0,100)});
 if(typeof sent.id!=='string'||!/^[a-zA-Z0-9-]{1,100}$/.test(sent.id))throw Error('O provedor não confirmou o identificador do teste.');
 let delivered=false;
 for(let attempt=0;attempt<4;attempt++){
  if(attempt)await pause(5000);
  const email=await request('https://api.resend.com/emails/'+sent.id,resendKey);
  if(email.last_event==='delivered'){delivered=true;break;}
  if(['bounced','failed','suppressed','complained'].includes(email.last_event))break;
 }
 if(!delivered)return {activated:false,reason:'Envio solicitado, mas entrega ainda não comprovada. Verifique o teste no Resend e execute novamente; recuperação não foi ativada.'};
 for(const [name,text] of [['RESEND_API_KEY',resendKey],['EMAIL_DELIVERY_APPROVED','true']]){
  const stored=await request(base+'/secrets',cloudflareToken,'PUT',{name,text,type:'secret_text'});
  if(!stored.success)throw Error('A infraestrutura não confirmou a configuração. Confira os Secrets sem divulgar seus valores.');
 }
 return {activated:true,deliveryConfirmed:true,reason:'Remetente verificado, entrega técnica confirmada e recuperação habilitada. Confira também a caixa de entrada e a pasta de spam.'};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{
  const result=await activateRecoveryEmail({cloudflareToken:process.env.CLOUDFLARE_API_TOKEN,resendKey:process.env.RESEND_API_KEY,runId:process.env.GITHUB_RUN_ID});
  const report='## Recuperação por e-mail\n'+JSON.stringify(result,null,2)+'\n';console.log(report);
  if(process.env.GITHUB_STEP_SUMMARY)await appendFile(process.env.GITHUB_STEP_SUMMARY,report);
 }catch(error){console.error(error.message);process.exitCode=1;}
}
