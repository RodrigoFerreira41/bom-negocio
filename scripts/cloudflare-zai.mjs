// Ativa somente os três modelos gratuitos fixados no código. Não imprime chaves.
import {appendFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {ACCOUNT_ID} from './cloudflare-connection.mjs';
import {activeProviders,invokeProvider} from '../server/providers.js';
import {FREE_ZAI_MODELS,assertFreeZaiPrice} from '../server/zai-free.js';
const SITE='https://bomnegocioia.com.br',WORKER='bom-negocio';
export async function activateZai(cfToken,zaiKey,password,fetcher=fetch,sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms))){
  if(typeof zaiKey!=='string'||!zaiKey.trim()||/[\r\n]/.test(zaiKey))throw new Error('Cadastre o secret ZAI_API_KEY com uma Standard API Key da Z.AI. Não é necessário contratar Coding Plan ou fazer recarga.');
  if(typeof cfToken!=='string'||!cfToken.trim())throw new Error('CLOUDFLARE_API_TOKEN ausente.');
  if(typeof password!=='string'||password.length<16)throw new Error('BOM_NEGOCIO_ADMIN_PASSWORD é necessário para testar o chat da conta administradora.');
  async function call(url,options,label,allow404=false){
    let response;try{response=await fetcher(url,{...options,redirect:'error',signal:AbortSignal.timeout(65000)});}catch{throw new Error(label+': falha de conexão. Não houve nova tentativa automática.');}
    if(allow404&&response.status===404){await response.body?.cancel();return {response,data:null};}
    if(!response.ok){await response.body?.cancel();throw new Error(label+': HTTP '+response.status+'.');}
    let data;try{data=await response.json();}catch{throw new Error(label+': resposta inválida.');}return {response,data};
  }
  async function cf(path,method='GET',body,allow404=false){const result=await call('https://api.cloudflare.com/client/v4/accounts/'+ACCOUNT_ID+'/workers/scripts/'+WORKER+'/'+path,{method,headers:{Authorization:'Bearer '+cfToken.trim(),'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body)},'Configuração Cloudflare',allow404);if(result.data&&result.data.success!==true)throw new Error('A Cloudflare não confirmou a configuração.');return result.data?.result;}
  const site=(path,method='GET',body,cookie='')=>call(SITE+'/api'+path,{method,headers:{Origin:SITE,'Content-Type':'application/json',Accept:'application/json',...(cookie?{Cookie:cookie}:{})},body:body===undefined?undefined:JSON.stringify(body)},'Verificação do site');
  const local={AI_ENABLED:'true',AI_ACCESS_MODE:'free-only',MAX_AI_CALLS_PER_DAY:'20',MAX_OUTPUT_TOKENS:'128',ZAI_REVIEWED:'true',ZAI_API_KEY:zaiKey.trim()};
  for(const model of FREE_ZAI_MODELS)await assertFreeZaiPrice(model,fetcher);
  const providers=activeProviders(local),tested=[];
  if(providers.length!==3)throw new Error('A lista gratuita não corresponde aos três modelos previstos.');
  // Testar a chave antes de disponibilizá-la ao site; sem dados de usuários.
  for(const provider of providers){await invokeProvider(provider,local,[{role:'user',content:'Responda apenas OK.'}],fetcher);tested.push(provider.model);}
  const before=await cf('settings');if(!Array.isArray(before?.bindings))throw new Error('Configuração de bindings inesperada.');
  const existing=before.bindings.find(b=>b.name==='ZAI_API_KEY');if(existing&&existing.type!=='secret_text')throw new Error('ZAI_API_KEY já existe com outro tipo. Configuração preservada.');
  let created=false,success=false,cookie='';
  try{
    if(!existing){created=true;await cf('secrets','PUT',{name:'ZAI_API_KEY',type:'secret_text',text:zaiKey.trim()});}
    let ready=false;
    for(let attempt=0;attempt<12;attempt++){const status=(await site('/status')).data;if(status.providers?.length===3&&status.providers.every(p=>p.billing==='free'&&FREE_ZAI_MODELS.includes(p.model))){ready=true;break;}await sleep(3000);}
    if(!ready)throw new Error('A configuração gratuita ainda não foi confirmada no site.');
    const login=await site('/auth/login','POST',{username:'rodrigo',password});
    cookie=(login.response.headers.getSetCookie?.()||[login.response.headers.get('set-cookie')||'']).find(value=>value.startsWith('__Host-bnia-session='))?.split(';')[0]||'';
    if(!cookie)throw new Error('Cookie de sessão não confirmado.');
    const user=(await site('/me','GET',undefined,cookie)).data.user;if(!user?.admin||user.username!=='rodrigo')throw new Error('A conta administradora não foi confirmada.');
    const usage=(await site('/usage','GET',undefined,cookie)).data;
    if(usage.credits<1)await site('/admin/credits','POST',{userId:user.id,amount:1000},cookie);
    const result=(await site('/chat','POST',{requestId:crypto.randomUUID(),model:'zai-glm-47',allowedProviders:['zai-glm-47'],messages:[{role:'user',content:'Responda apenas OK.'}]},cookie)).data;
    if(result.model!=='glm-4.7-flash'||typeof result.text!=='string'||!result.text.trim())throw new Error('O chat integrado não confirmou uma resposta do modelo gratuito.');
    success=true;return {models:tested,chatVerified:true,dailyLimit:20,imagesEnabled:false};
  }finally{
    try{if(cookie)await site('/auth/logout','POST',{},cookie);}finally{if(created&&!success)await cf('secrets/ZAI_API_KEY','DELETE',undefined,true);}
  }
}
async function main(){try{const result=await activateZai(process.env.CLOUDFLARE_API_TOKEN,process.env.ZAI_API_KEY,process.env.BOM_NEGOCIO_ADMIN_PASSWORD);const lines=['## Modelos gratuitos ativados e testados','',...result.models.map(model=>'- '+model+': resposta confirmada.'),'- Chat integrado da conta rodrigo: confirmado.','- Limite global: 20 chamadas por dia de Brasília.','- Entrada disponível nesta etapa: texto. Upload de imagens não ativado.','- Modelos pagos, ferramentas pagas, cadastro público e pagamentos: desligados.','- A tabela de preços é verificada antes do uso, com cache de até cinco minutos.'];console.log(lines.join('\n'));if(process.env.GITHUB_STEP_SUMMARY)await appendFile(process.env.GITHUB_STEP_SUMMARY,lines.join('\n')+'\n');}catch(error){console.error(error.message);process.exitCode=1;}}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await main();
