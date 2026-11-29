import {fail} from './security.js';
const CATALOG=[
  {id:'sabia',name:'Sabiá / Maritaca',origin:'Brasil',prefix:'MARITACA',type:'compatible',url:'https://chat.maritaca.ai/api/chat/completions'},
  {id:'claude',name:'Claude / Anthropic',origin:'Estados Unidos',prefix:'ANTHROPIC',type:'anthropic',url:'https://api.anthropic.com/v1/messages'},
  {id:'gemini',name:'Gemini / Google',origin:'Estados Unidos',prefix:'GEMINI',type:'gemini',url:'https://generativelanguage.googleapis.com/v1beta/models/'},
  {id:'deepseek',name:'DeepSeek',origin:'China',prefix:'DEEPSEEK',type:'compatible',url:'https://api.deepseek.com/chat/completions'}
];
export function activeProviders(env){
  if(env.AI_ENABLED!=='true'||!Number.isSafeInteger(Number(env.MAX_AI_CALLS_PER_DAY))||Number(env.MAX_AI_CALLS_PER_DAY)<1||Number(env.MAX_AI_CALLS_PER_DAY)>100000)return [];
  return CATALOG.filter(p=>env[p.prefix+'_REVIEWED']==='true'&&env[p.prefix+'_API_KEY']&&/^[a-zA-Z0-9._-]{1,100}$/.test(env[p.prefix+'_MODEL']||''));
}
export function publicProviders(env){return activeProviders(env).map(({id,name,origin,prefix})=>({id,name,origin,model:env[prefix+'_MODEL']}));}
export async function invokeProvider(provider,env,messages,upstream=fetch){
  const key=env[provider.prefix+'_API_KEY'],model=env[provider.prefix+'_MODEL'];
  const maxTokens=Math.min(1024,Math.max(64,Number(env.MAX_OUTPUT_TOKENS)||512));
  let url=provider.url,headers={'Content-Type':'application/json'},body;
  if(provider.type==='compatible'){
    headers.Authorization=`Bearer ${key}`;body={model,messages,max_tokens:maxTokens,stream:false};
    if(provider.id==='sabia')body.reasoning_effort='low';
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
  const order=/portugu[eê]s|brasil|qsms|legisla/i.test(task)?['sabia','gemini','deepseek','claude']:/c[oó]digo|programa/i.test(task)?['deepseek','claude','gemini','sabia']:['gemini','sabia','deepseek','claude'];
  const provider=order.map(id=>providers.find(p=>p.id===id)).find(Boolean);
  return {provider,reason:'Seleção por regras de tipo de tarefa e provedores que você autorizou. Não há consulta prévia aos outros modelos.'};
}
