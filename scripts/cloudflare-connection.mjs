// Somente leitura. Não imprime token, bindings, secrets ou conteúdo de bancos.
import {appendFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
export const ACCOUNT_ID='674ea8423e96cfd337cf4c242263789c';
const WORKER='bom-negocio';
export async function checkCloudflare(apiToken,fetcher=fetch){
  const token=typeof apiToken==='string'?apiToken.trim():'';
  if(!token)throw new Error('Cadastre CLOUDFLARE_API_TOKEN em Settings > Secrets and variables > Actions > New repository secret. Depois execute novamente este workflow.');
  if(/[\r\n]/.test(token))throw new Error('O secret deve conter somente o valor do token, sem comandos ou quebras de linha.');
  async function get(path,label){
    let response;
    try{response=await fetcher(`https://api.cloudflare.com/client/v4/accounts/${ACCOUNT_ID}/${path}`,{method:'GET',headers:{Authorization:`Bearer ${token}`,Accept:'application/json'},signal:AbortSignal.timeout(20000),redirect:'error'});}
    catch{throw new Error(`Não foi possível acessar ${label}. Nenhuma alteração foi enviada.`);}
    if(!response.ok){await response.body?.cancel();throw new Error(`${label}: HTTP ${response.status}. Verifique a validade do token, as permissões e o acesso à conta do Bom Negócio IA.`);}
    let data;try{data=await response.json();}catch{throw new Error(`${label}: resposta inválida da Cloudflare.`);}
    if(data.success!==true)throw new Error(`${label}: a Cloudflare não confirmou a autorização.`);
    return data.result;
  }
  const settings=await get(`workers/scripts/${WORKER}/settings`,'Acesso ao Worker');
  const databases=await get('d1/database?per_page=10','Acesso ao D1');
  if(!settings||!Array.isArray(settings.bindings)||!Array.isArray(databases))throw new Error('A Cloudflare retornou um formato inesperado. Nenhuma alteração foi enviada.');
  return {workerAccessible:true,d1Accessible:true,databaseBound:settings.bindings.some(b=>b.name==='DB'&&b.type==='d1'),authenticationSecretConfigured:settings.bindings.some(b=>b.name==='AUTH_PEPPER'&&b.type==='secret_text')};
}
async function main(){
  try{
    const result=await checkCloudflare(process.env.CLOUDFLARE_API_TOKEN);
    const lines=['## Conexão Cloudflare validada','', '- Worker bom-negocio: acesso confirmado.','- D1: acesso de leitura confirmado.',`- Binding DB: ${result.databaseBound?'presente':'ainda não configurado'}.`,`- Secret AUTH_PEPPER: ${result.authenticationSecretConfigured?'presente':'ainda não configurado'}.`,'','Nenhum banco, domínio, secret, código ou plano foi alterado. A verificação de leitura não comprova permissão de edição nem o funcionamento do login.'];
    console.log(lines.join('\n'));
    if(process.env.GITHUB_STEP_SUMMARY)await appendFile(process.env.GITHUB_STEP_SUMMARY,lines.join('\n')+'\n');
  }catch(error){
    // Mensagens são próprias: nunca publicar o corpo de erros remotos ou credenciais.
    console.error(error.message);process.exitCode=1;
  }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await main();
