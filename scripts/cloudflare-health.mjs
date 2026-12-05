import {TERMS,PRIVACY} from '../public/academia/legal.js';
// Verificação pública sem cookies, tokens ou dados de usuários.
import {appendFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
const ORIGINS=['https://bomnegocioia.com.br','https://www.bomnegocioia.com.br'];
const FREE_MODELS={'zai-glm-47':'glm-4.7-flash','zai-glm-45':'glm-4.5-flash','zai-glm-vision':'glm-4.6v-flash'};
export async function checkPublicSite(origin,fetcher=fetch){
  if(!ORIGINS.includes(origin))throw new Error('Origem não autorizada.');
  let response;
  try{response=await fetcher(origin+'/api/status',{headers:{Accept:'application/json'},redirect:'follow',signal:AbortSignal.timeout(10000)});}
  catch{throw new Error(origin+': não foi possível concluir o acesso HTTPS.');}
  if(!response.ok){await response.body?.cancel();throw new Error(origin+': HTTP '+response.status+'.');}
  if(response.url&&!ORIGINS.includes(new URL(response.url).origin))throw new Error('Redirecionamento para outro domínio.');
  let data;try{data=await response.json();}catch{throw new Error(origin+': resposta de status inválida.');}
  if(data.version!=='0.3.0'||data.authEnabled!==true)throw new Error(origin+': aguardando implantação com banco e autenticação.');
  if(data.paymentsEnabled!==false||typeof data.registrationEnabled!=='boolean'||(data.registrationEnabled&&(data.academyTermsVersion!==TERMS||data.academyPrivacyVersion!==PRIVACY||!data.operator?.name||!data.operator?.contact))||!Array.isArray(data.providers)||data.providers.some(p=>p.billing!=='free'||!Object.hasOwn(FREE_MODELS,p.id)||FREE_MODELS[p.id]!==p.model))throw new Error(origin+': a situação dos recursos difere da ativação restrita prevista.');
  const privateResponse=await fetcher(origin+'/api/state',{headers:{Accept:'application/json'},redirect:'follow',signal:AbortSignal.timeout(10000)});
  await privateResponse.body?.cancel();
  if(privateResponse.status!==401)throw new Error(origin+': a proteção do espaço da conta não foi confirmada (HTTP '+privateResponse.status+').');
  return {origin,version:data.version,authEnabled:true,privateDataProtected:true,registrationEnabled:data.registrationEnabled,providers:data.providers.length,paymentsEnabled:false};
}
async function main(){
  let first;
  for(let attempt=0;attempt<12;attempt++){
    try{first=await checkPublicSite(ORIGINS[0]);break;}
    catch(error){if(attempt===11)throw error;await new Promise(resolve=>setTimeout(resolve,5000));}
  }
  const second=await checkPublicSite(ORIGINS[1]);
  const lines=['## Site e infraestrutura verificados','',
    ...[first,second].map(result=>'- '+result.origin+': HTTPS, versão '+result.version+', autenticação disponível e dados privados protegidos.'),
    '- Cadastro público: '+(first.registrationEnabled?'gratuito disponível, sem habilitar vendas.':'desligado.'),
    '- Modelos de IA gratuitos ativos: '+first.providers+'.',
    '- Pagamentos: desligados.',
    '',
    'A verificação não cria conta nem testa uma sessão autenticada de usuário.'
  ];
  console.log(lines.join('\n'));if(process.env.GITHUB_STEP_SUMMARY)await appendFile(process.env.GITHUB_STEP_SUMMARY,lines.join('\n')+'\n');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)try{await main();}catch(error){console.error(error.message);process.exitCode=1;}
