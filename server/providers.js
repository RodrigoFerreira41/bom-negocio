import {fail} from './security.js';
import {FREE_ZAI_MODELS,assertFreeZaiPrice} from './zai-free.js';
const CATALOG=[
  {id:'zai-glm-47',name:'GLM-4.7-Flash',origin:'China',prefix:'ZAI',model:'glm-4.7-flash',billing:'free',type:'compatible',url:'https://api.z.ai/api/paas/v4/chat/completions'},
  {id:'zai-glm-45',name:'GLM-4.5-Flash',origin:'China',prefix:'ZAI',model:'glm-4.5-flash',billing:'free',type:'compatible',url:'https://api.z.ai/api/paas/v4/chat/completions'},
  {id:'zai-glm-vision',name:'GLM-4.6V-Flash · texto',origin:'China',prefix:'ZAI',model:'glm-4.6v-flash',billing:'free',type:'compatible',url:'https://api.z.ai/api/paas/v4/chat/completions'},
  {id:'sabia',name:'Sabiá / Maritaca',origin:'Brasil',prefix:'MARITACA',type:'compatible',url:'https://chat.maritaca.ai/api/chat/completions'},
  {id:'claude',name:'Claude / Anthropic',origin:'Estados Unidos',prefix:'ANTHROPIC',type:'anthropic',url:'https://api.anthropic.com/v1/messages'},
  {id:'gemini',name:'Gemini / Google',origin:'Estados Unidos',prefix:'GEMINI',type:'gemini',url:'https://generativelanguage.googleapis.com/v1beta/models/'},
  {id:'deepseek',name:'DeepSeek',origin:'China',prefix:'DEEPSEEK',type:'compatible',url:'https://api.deepseek.com/chat/completions'}
];
export function activeProviders(env){
  if(env.AI_ENABLED!=='true'||!Number.isSafeInteger(Number(env.MAX_AI_CALLS_PER_DAY))||Number(env.MAX_AI_CALLS_PER_DAY)<1||Number(env.MAX_AI_CALLS_PER_DAY)>100000)return [];
  return CATALOG.filter(p=>(env.AI_ACCESS_MODE!=='free-only'||p.billing==='free')&&env[p.prefix+'_REVIEWED']==='true'&&env[p.prefix+'_API_KEY']&&/^[a-zA-Z0-9._-]{1,100}$/.test(p.model||env[p.prefix+'_MODEL']||''));
}
export function resolveProviderModel(provider,env){
  if(env.AI_ACCESS_MODE==='free-only'&&provider.billing!=='free')fail(403,'Integrações pagas estão bloqueadas.');
  if(provider.prefix==='ZAI'){
    const registered=CATALOG.find(p=>p.id===provider.id&&p.prefix==='ZAI');
    if(!registered||provider.model!==registered.model||provider.url!==registered.url||!FREE_ZAI_MODELS.includes(provider.model))fail(403,'Modelo fora da lista gratuita autorizada.');
    return registered.model;
  }
  return env[provider.prefix+'_MODEL'];
}
export async function validateProviderForRequest(provider,env,fetcher=fetch){
  const model=resolveProviderModel(provider,env);
  if(provider.prefix==='ZAI')await assertFreeZaiPrice(model,fetcher);
}
export function publicProviders(env){return activeProviders(env).map(p=>({id:p.id,name:p.name,origin:p.origin,model:resolveProviderModel(p,env),billing:p.billing||'paid',inputModes:['text']}));}
export async function invokeProvider(provider,env,messages,upstream=fetch){
  const key=env[provider.prefix+'_API_KEY'],model=resolveProviderModel(provider,env);
  await validateProviderForRequest(provider,env,upstream);
  const maxTokens=Math.min(1024,Math.max(64,Number(env.MAX_OUTPUT_TOKENS)||512));
  let url=provider.url,headers={'Content-Type':'application/json'},body;
  if(provider.type==='compatible'){
    headers.Authorization=`Bearer ${key}`;body={model,messages,max_tokens:maxTokens,stream:false};
    if(provider.id==='sabia')body.reasoning_effort='low';
    if(provider.prefix==='ZAI')body.thinking={type:'disabled'};
  }else if(provider.type==='anthropic'){
    headers['x-api-key']=key;headers['anthropic-version']='2023-06-01';
    body={model,max_tokens:maxTokens,system:messages.filter(m=>m.role==='system').map(m=>m.content).join('\n\n'),messages:messages.filter(m=>m.role!=='system')};
  }else{
    url+=encodeURIComponent(model)+':generateContent';headers['x-goog-api-key']=key;
    body={systemInstruction:{parts:[{text:messages.filter(m=>m.role==='system').map(m=>m.content).join('\n\n')}]},contents:messages.filter(m=>m.role!=='system').map(m=>({role:m.role==='assistant'?'model':'user',parts:[{text:m.content}]})),generationConfig:{maxOutputTokens:maxTokens}};
  }
  const response=await upstream(url,{method:'POST',headers,body:JSON.stringify(body),signal:AbortSignal.timeout(55000)});
  if(!response.ok){await response.body?.cancel();fail(502,'O fornecedor não concluiu a solicitação. Não houve nova tentativa automática.');}
  const bytes=await response.arrayBuffer();if(bytes.byteLength>2*1024*1024)fail(502,'Resposta do fornecedor acima do limite.');
  let data;try{data=JSON.parse(new TextDecoder().decode(bytes));}catch{fail(502,'Resposta inválida do fornecedor.');}
  let text='',input=0,output=0;
  if(provider.type==='compatible'){text=data.choices?.[0]?.message?.content;input=data.usage?.prompt_tokens;output=data.usage?.completion_tokens;}
  else if(provider.type==='anthropic'){text=data.content?.filter(c=>c.type==='text').map(c=>c.text).join('\n');input=data.usage?.input_tokens;output=data.usage?.output_tokens;}
  else{text=data.candidates?.[0]?.content?.parts?.map(p=>p.text||'').join('\n');input=data.usageMetadata?.promptTokenCount;output=data.usageMetadata?.candidatesTokenCount;}
  if(typeof text!=='string'||!text.trim())fail(502,'O fornecedor retornou uma resposta sem texto.');
  return {text:text.slice(0,24000),provider:provider.id,model,inputTokens:Number.isSafeInteger(input)&&input>=0?input:0,outputTokens:Number.isSafeInteger(output)&&output>=0?output:0,usageReported:Number.isSafeInteger(input)&&Number.isSafeInteger(output)};
}
export function chooseProvider(env,selected,allowed,task){
  const providers=activeProviders(env).filter(p=>allowed.includes(p.id));
  if(!providers.length)fail(503,'Nenhuma IA autorizada está disponível para esta solicitação.');
  if(selected!=='auto'){const p=providers.find(p=>p.id===selected);if(!p)fail(400,'Modelo não autorizado ou indisponível.');return {provider:p,reason:'Modelo escolhido por você.'};}
  const order=/portugu[eê]s|brasil|qsms|legisla/i.test(task)?['sabia','zai-glm-47','zai-glm-45','gemini','deepseek','claude','zai-glm-vision']:/c[oó]digo|programa/i.test(task)?['zai-glm-47','deepseek','claude','zai-glm-45','gemini','sabia','zai-glm-vision']:['zai-glm-47','zai-glm-45','gemini','sabia','deepseek','claude','zai-glm-vision'];
  const provider=order.map(id=>providers.find(p=>p.id===id)).find(Boolean);
  return {provider,reason:'Seleção por regras de tipo de tarefa e provedores que você autorizou. Não há consulta prévia aos outros modelos.'};
}
