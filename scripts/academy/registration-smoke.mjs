import {randomUUID} from 'node:crypto';
import {appendFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
const ACCOUNT='674ea8423e96cfd337cf4c242263789c',DATABASE='6db37485-7144-4e5a-98a0-b99b4b659b5b';
const ORIGIN='https://www.bomnegocioia.com.br';
// Conta fictícia temporária; não paga, não faz prova e não emite certificado.
export async function registrationSmoke(token,fetcher=fetch){
 if(!token)throw Error('Credencial de teste operacional ausente.');
 const email='qa-registration-'+randomUUID()+'@example.invalid',password=randomUUID()+randomUUID();
 let accountId=null,username=null,cookie=null;
 const site=async(path,body)=>{
  const response=await fetcher(ORIGIN+'/api'+path,{method:body?'POST':'GET',headers:{Origin:ORIGIN,'Content-Type':'application/json',...(cookie?{Cookie:cookie}:{})},...(body?{body:JSON.stringify(body)}:{}),redirect:'error',signal:AbortSignal.timeout(15000)});
  let data;try{data=await response.json();}catch{throw Error('Resposta pública inválida: '+path+' HTTP '+response.status+'.');}return {status:response.status,data,cookie:response.headers.get('set-cookie')};
 };
 const cf=async(path,body)=>{
  const response=await fetcher('https://api.cloudflare.com/client/v4/accounts/'+ACCOUNT+'/'+path,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),redirect:'error',signal:AbortSignal.timeout(15000)});
  if(!response.ok)throw Error('Não foi possível confirmar a infraestrutura do teste.');const result=await response.json();if(!result.success)throw Error('Infraestrutura não confirmou o teste.');return result.result;
 };
 const settings=await cf('workers/scripts/bom-negocio/settings');
 if(!settings.bindings?.some(b=>b.type==='d1'&&b.name==='DB'&&b.id===DATABASE))throw Error('Banco do teste não confirmado.');
 try{
  const status=await site('/status');
  if(status.status!==200||!status.data.registrationEnabled)throw Error('Cadastro público não está habilitado.');
  if(status.data.paymentsEnabled!==false)throw Error('A liberação gratuita alterou o estado comercial esperado.');
  const signup=await site('/auth/signup',{fullName:'Conta Técnica Temporária',cpf:'11144477735',email,password,acceptTerms:true,acceptPrivacy:true,termsVersion:status.data.academyTermsVersion,privacyVersion:status.data.academyPrivacyVersion});
  if(signup.status===409)return {registrationAvailable:true,signupTested:false,reason:'CPF fictício de teste já existe. Nenhum registro existente foi alterado.'};
  if(signup.status!==201||!signup.data.accountId)throw Error('Cadastro temporário não confirmou a criação: HTTP '+signup.status+'.');
  accountId=signup.data.accountId;username='aluno-'+accountId;
  const login=await site('/auth/login',{username:email,password});
  if(login.status!==200||login.data.user?.id!==accountId||login.data.user?.admin!==false||!login.cookie?.includes('HttpOnly'))throw Error('Autenticação da conta temporária não foi validada.');
  cookie=login.cookie.split(';')[0];
  const me=await site('/me');if(me.status!==200||me.data.user?.id!==accountId||me.data.user?.admin!==false)throw Error('Sessão da conta temporária não foi validada.');
  const certificates=await site('/academy/certificates');if(certificates.status!==200||certificates.data.certificates?.length!==0)throw Error('Histórico da conta temporária não está isolado.');
  await site('/auth/logout',{});cookie=null;
  return {registrationAvailable:true,signupTested:true,emailLoginTested:true,studentRoleTested:true,certificateIsolationTested:true,paymentsPerformed:false,certificatesIssued:false};
 }finally{
  if(accountId){
   const cleaned=await cf('d1/database/'+DATABASE+'/query',{sql:'DELETE FROM users WHERE id=? AND username=? RETURNING id',params:[accountId,username]});
   if(!cleaned?.[0]?.success||cleaned[0].results?.length!==1||cleaned[0].results?.[0]?.id!==accountId)throw Error('A limpeza da conta temporária precisa de conferência. Nenhuma outra conta foi alvo do teste.');
  }
 }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{const result=await registrationSmoke(process.env.CLOUDFLARE_API_TOKEN);const report='## Cadastro público - Teste operacional\n'+JSON.stringify(result,null,2)+'\n';console.log(report);if(process.env.GITHUB_STEP_SUMMARY)await appendFile(process.env.GITHUB_STEP_SUMMARY,report);}catch(error){console.error(error.name==='Error'?error.message:'O teste operacional não foi concluído. Confira a implantação e a limpeza da conta temporária.');process.exitCode=1;}
}
