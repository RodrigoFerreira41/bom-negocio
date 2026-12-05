import {appendFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
const ACCOUNT='674ea8423e96cfd337cf4c242263789c',DATABASE='6db37485-7144-4e5a-98a0-b99b4b659b5b';
export async function inspectAcademyReadiness(token,fetcher=fetch){
 if(!token)return {accessible:false,reason:'Credencial de infraestrutura ausente.'};
 const read=async(path,body)=>{
  const response=await fetcher('https://api.cloudflare.com/client/v4/'+path,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),redirect:'error',signal:AbortSignal.timeout(15000)});
  if(!response.ok){await response.body?.cancel();throw new Error('Acesso de infraestrutura indisponível: HTTP '+response.status+'.');}
  const data=await response.json();if(!data.success)throw new Error('Infraestrutura não confirmou a leitura.');return data.result;
 };
 try{
  const settings=await read('accounts/'+ACCOUNT+'/workers/scripts/bom-negocio/settings');
  const bindings=settings.bindings||[];
  if(!bindings.some(b=>b.type==='d1'&&b.name==='DB'&&b.id===DATABASE))return {accessible:false,reason:'Binding de banco não confirmado.'};
  const flags=Object.fromEntries(bindings.filter(b=>b.type==='plain_text').map(b=>[b.name,b.text]));
  const secrets=new Set(bindings.filter(b=>b.type==='secret_text').map(b=>b.name));
  const schema=await read('accounts/'+ACCOUNT+'/d1/database/'+DATABASE+'/query',{sql:"SELECT name FROM sqlite_master WHERE type='table'",params:[]});
  if(!schema?.[0]?.success||!Array.isArray(schema[0].results))throw new Error('Não foi possível confirmar o esquema.');
  const tables=new Set(schema[0].results.map(x=>x.name));
  return {accessible:true,registrationConfigured:flags.AUTH_REGISTRATION_ENABLED==='true',freeRegistrationReview:Boolean(flags.ACADEMY_REGISTRATION_TERMS_VERSION&&flags.ACADEMY_REGISTRATION_PRIVACY_VERSION),legalRelease:flags.LEGAL_READY==='true',operatorConfigured:Boolean(flags.OPERATOR_NAME&&flags.OPERATOR_CONTACT),identitySchema:tables.has('user_profiles')&&tables.has('password_resets'),transactionalEmailConfigured:Boolean(flags.MAIL_FROM&&secrets.has('RESEND_API_KEY')&&flags.EMAIL_DELIVERY_APPROVED==='true'),mercadoPagoTokenPresent:secrets.has('MP_ACCESS_TOKEN'),mercadoPagoWebhookPresent:secrets.has('MP_WEBHOOK_SECRET'),collectorConfigured:Boolean(flags.MP_COLLECTOR_ID),paymentEnvironment:flags.MP_ENVIRONMENT==='production'?'production':flags.MP_ENVIRONMENT==='test'?'test':'not_configured',paymentValidated:flags.ACADEMY_PAYMENT_VALIDATED==='true',paymentsEnabled:flags.ACADEMY_PAYMENTS_ENABLED==='true'};
 }catch(error){return {accessible:false,reason:/^Acesso de infraestrutura indisponível: HTTP \d+\.$/.test(error.message)?error.message:'Não foi possível confirmar as configurações. Nenhuma alteração aplicada.'};}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const report=await inspectAcademyReadiness(process.env.CLOUDFLARE_API_TOKEN);
 const text='## Pendências operacionais Academia do SGI\n```json\n'+JSON.stringify(report,null,2)+'\n```\nLeitura de metadados somente, sem dados de alunos, credenciais ou alterações.\n';
 console.log(text);if(process.env.GITHUB_STEP_SUMMARY)await appendFile(process.env.GITHUB_STEP_SUMMARY,text);
}
