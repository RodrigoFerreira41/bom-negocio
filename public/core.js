export const STORAGE_KEY = 'bom-negocio-ia:v2';
export const blankState = () => ({version:2,projects:[],assistants:[],prompts:[],conversations:[],activeConversation:null});
export const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text = (value,max) => typeof value === 'string' ? value.slice(0,max) : '';
export function normalizeState(raw) {
  if (!raw || raw.version !== 2) throw new Error('Arquivo incompatível. Utilize um backup do Bom Negócio IA versão 2.');
  const result = blankState();
  for (const kind of ['projects','assistants','prompts']) {
    if (!Array.isArray(raw[kind]) || raw[kind].length > 500) throw new Error('Quantidade ou formato de registros inválidos.');
    const ids = new Set();
    result[kind] = raw[kind].map(item => {
      if (!item || typeof item.id !== 'string' || !item.id || item.id.length>100 || ids.has(item.id)) throw new Error('Identificador inválido ou duplicado.');
      ids.add(item.id);
      return {id:text(item.id,100),name:text(item.name,100) || 'Sem título',body:text(item.body,12000)};
    });
  }
  if (!Array.isArray(raw.conversations) || raw.conversations.length > 500) throw new Error('Conversas inválidas.');
  const ids = new Set();
  result.conversations = raw.conversations.map(item => {
    if (!item || typeof item.id !== 'string' || !item.id || item.id.length>100 || ids.has(item.id) || !Array.isArray(item.messages) || item.messages.length > 1000) throw new Error('Conversa inválida.');
    ids.add(item.id);
    return {id:text(item.id,100),name:text(item.name,100) || 'Nova conversa',projectId:result.projects.some(p=>p.id===item.projectId)?item.projectId:'',assistantId:result.assistants.some(a=>a.id===item.assistantId)?item.assistantId:'',draft:text(item.draft,24000),messages:item.messages.map(m=>({role:m?.role==='assistant'?'assistant':'user',content:text(m?.content,24000),model:text(m?.model,100),time:text(m?.time,40)}))};
  });
  result.activeConversation = result.conversations.some(c=>c.id===raw.activeConversation) ? raw.activeConversation : null;
  return result;
}
export function removeRecord(state,kind,id) {
  if (!['projects','assistants','prompts','conversations'].includes(kind)) return;
  state[kind] = state[kind].filter(item=>item.id!==id);
  for (const conversation of state.conversations) {
    if (kind==='projects' && conversation.projectId===id) conversation.projectId='';
    if (kind==='assistants' && conversation.assistantId===id) conversation.assistantId='';
  }
  if(kind==='conversations' && state.activeConversation===id) state.activeConversation=null;
}
export const MODELS = [
  {id:'zai-glm-47',name:'GLM-4.7-Flash',company:'Z.AI / Zhipu',origin:'China',category:'Texto',description:'API gratuita para texto e programação, sujeita aos limites do fornecedor. Integração preparada; requer chave oficial.',url:'https://docs.z.ai/guides/overview/pricing',integrationReady:true},
  {id:'zai-glm-45',name:'GLM-4.5-Flash',company:'Z.AI / Zhipu',origin:'China',category:'Texto',description:'API gratuita para conversação e produção de textos. Integração preparada; requer chave oficial.',url:'https://docs.z.ai/guides/overview/pricing',integrationReady:true},
  {id:'zai-glm-vision',name:'GLM-4.6V-Flash',company:'Z.AI / Zhipu',origin:'China',category:'Texto',description:'Modelo multimodal com API gratuita. Nesta versão, a integração permite somente conversas por texto; envio de imagens ainda indisponível.',url:'https://docs.z.ai/guides/overview/pricing',integrationReady:true},
  {id:'sabia',name:'Sabiá',company:'Maritaca AI',origin:'Brasil',category:'Texto',description:'Família de modelos brasileira, com foco em português.',url:'https://www.maritaca.ai/'},
  {id:'gemini',name:'Gemini',company:'Google',origin:'Estados Unidos',category:'Multimodal',description:'Ferramentas para texto, análise e tarefas multimodais.',url:'https://gemini.google.com/'},
  {id:'claude',name:'Claude',company:'Anthropic',origin:'Estados Unidos',category:'Texto',description:'Texto, análise de documentos e programação.',url:'https://claude.ai/'},
  {id:'perplexity',name:'Perplexity',company:'Perplexity AI',origin:'Estados Unidos',category:'Pesquisa',description:'Pesquisa e descoberta de informações.',url:'https://www.perplexity.ai/'},
  {id:'deepseek',name:'DeepSeek',company:'DeepSeek',origin:'China',category:'Texto',description:'Modelos para texto, raciocínio e programação.',url:'https://www.deepseek.com/'},
  {id:'qwen',name:'Qwen',company:'Alibaba',origin:'China',category:'Multimodal',description:'Família de modelos para tarefas de texto e multimodais.',url:'https://qwen.ai/'},
  {id:'kimi',name:'Kimi',company:'Moonshot AI',origin:'China',category:'Texto',description:'Assistência para texto, análise e programação.',url:'https://www.kimi.com/'}
];
export const STARTER_PROMPTS = [
  {id:'writing',name:'Revisar um texto',body:'Revise o texto abaixo, preservando seu sentido. Use linguagem clara, objetiva e adequada ao público. Ao final, indique mudanças relevantes.\n\nTexto: '},
  {id:'analysis',name:'Analisar um documento',body:'Analise o documento fornecido. Identifique objetivo, fatos principais, inconsistências e pendências. Separe fatos de inferências. Não invente informações ausentes.\n\nDocumento: '},
  {id:'qsms',name:'Planejar uma ação de QSMS',body:'Organize os fatos fornecidos em um plano 5W2H. Indique ação, responsável, local, prazo, motivo, método, custo e evidência esperada. Marque dados ausentes como a definir. Não atribua causas sem evidência.\n\nContexto: '},
  {id:'research',name:'Preparar uma pesquisa',body:'Pesquise o tema abaixo usando fontes confiáveis e atuais, se houver ferramenta de pesquisa disponível. Cite as fontes consultadas. Se não houver acesso à internet, informe essa limitação.\n\nTema: '}
];
