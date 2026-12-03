// Provisionamento restrito: Não altera MX, não troca servidores de e-mail e não expõe credenciais.
import {appendFile} from 'node:fs/promises';
const ACCOUNT='674ea8423e96cfd337cf4c242263789c',DOMAIN='bomnegocioia.com.br',ALIAS='atendimento@bomnegocioia.com.br';
const DESTINATION=process.env.SUPPORT_EMAIL_DESTINATION||'';
export async function prepareSupportEmail(token,fetcher=fetch){
 if(!token) return {address:ALIAS,active:false,reason:'Credencial de administração do domínio ausente.'};
 async function cf(path,method='GET',body){const r=await fetcher('https://api.cloudflare.com/client/v4/'+path,{method,headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body),redirect:'error',signal:AbortSignal.timeout(15000)});if(!r.ok){await r.body?.cancel();return {ok:false,status:r.status};}const d=await r.json();return d.success?{ok:true,result:d.result}:{ok:false,status:r.status};}
 const zones=await cf('zones?name='+DOMAIN);if(!zones.ok)return {address:ALIAS,active:false,reason:'Permissão de domínio/Email Routing não disponível na conexão atual.'};
 const zone=zones.result.find(z=>z.name===DOMAIN&&z.account?.id===ACCOUNT);if(!zone)return {address:ALIAS,active:false,reason:'Domínio não localizado na conta de hospedagem. Nenhum DNS alterado.'};
 const routing=await cf('zones/'+zone.id+'/email/routing');if(!routing.ok||routing.result.enabled!==true)return {address:ALIAS,active:false,reason:'Encaminhamento de e-mail do domínio ainda não habilitado. MX e DNS existentes preservados.'};
 const addresses=await cf('accounts/'+ACCOUNT+'/email/routing/addresses');if(!addresses.ok)return {address:ALIAS,active:false,reason:'Falta permissão para verificar destino de recebimento.'};
 if(!DESTINATION)return {address:ALIAS,active:false,reason:'Destino privado de atendimento ainda não configurado.'};
 const target=addresses.result.find(a=>a.email?.toLowerCase()===DESTINATION);
 if(!target?.verified)return {address:ALIAS,active:false,reason:'O destino precisa ser confirmado no painel de e-mail antes de criar o endereço.'};
 const rules=await cf('zones/'+zone.id+'/email/routing/rules');if(!rules.ok)return {address:ALIAS,active:false,reason:'Falta permissão para consultar regras do endereço.'};
 const existing=rules.result.find(r=>r.matchers?.some(m=>m.field==='to'&&m.value?.toLowerCase()===ALIAS));
 if(existing)return {address:ALIAS,active:existing.enabled===true&&existing.actions?.some(a=>a.type==='forward'&&a.value?.includes(DESTINATION)),reason:'Regra existente preservada; nenhuma alteração de destino.'};
 const made=await cf('zones/'+zone.id+'/email/routing/rules','POST',{name:'Atendimento Bomnegocioia',enabled:true,matchers:[{type:'literal',field:'to',value:ALIAS}],actions:[{type:'forward',value:[DESTINATION]}]});
 return {address:ALIAS,active:made.ok&&made.result.enabled===true,reason:made.ok?'Endereço de encaminhamento criado. Envio SMTP e teste de recebimento ainda não verificados.':'A conta não autorizou criar o endereço.'};
}
if(process.argv[1]?.endsWith('/support-email.mjs')){try{const result=await prepareSupportEmail(process.env.CLOUDFLARE_API_TOKEN);const text=['## E-mail de atendimento',result.address,result.active?'Encaminhamento ativo.':'Ainda não ativado.',result.reason].join('\n');console.log(text);if(process.env.GITHUB_STEP_SUMMARY)await appendFile(process.env.GITHUB_STEP_SUMMARY,text+'\n');}catch{console.log('Não foi possível confirmar a criação do e-mail. Nenhum DNS ou senha foi alterado.');process.exitCode=1;}}
