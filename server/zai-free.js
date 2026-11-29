import {fail} from './security.js';
export const FREE_ZAI_MODELS=Object.freeze(['glm-4.7-flash','glm-4.5-flash','glm-4.6v-flash']);
export const ZAI_PRICING_URL='https://docs.z.ai/guides/overview/pricing.md';
let priceCache=null;
export function listedAsFree(markdown,model){
  if(!FREE_ZAI_MODELS.includes(model))return false;
  const rows=markdown.split('\n').map(line=>line.trim().replace(/^>\s*/,''));
  const matching=rows.map(line=>line.split('|').slice(1,-1).map(cell=>cell.trim().replace(/[*`]/g,''))).filter(cells=>cells[0]?.toLowerCase()===model);
  return matching.length===1&&matching[0].length===5&&matching[0].slice(1).every(cell=>cell.toLowerCase()==='free');
}
export async function assertFreeZaiPrice(model,fetcher=fetch){
  if(!FREE_ZAI_MODELS.includes(model))fail(403,'Modelo fora da lista gratuita autorizada.');
  if(fetcher===fetch&&priceCache?.until>Date.now()){
    if(!listedAsFree(priceCache.text,model))fail(503,'A tabela oficial não confirma a gratuidade deste modelo.');
    return;
  }
  let response;
  try{response=await fetcher(ZAI_PRICING_URL,{headers:{Accept:'text/markdown, text/plain'},redirect:'error',signal:AbortSignal.timeout(12000)});}catch{fail(503,'Não foi possível verificar a gratuidade. A chamada à IA foi bloqueada.');}
  if(!response.ok){await response.body?.cancel();fail(503,'A tabela de preços está indisponível. A chamada à IA foi bloqueada.');}
  const reader=response.body?.getReader();if(!reader)fail(503,'Tabela de preços inválida.');
  let length=0;const chunks=[];
  while(true){const {done,value}=await reader.read();if(done)break;length+=value.byteLength;if(length>256000){await reader.cancel();fail(503,'Tabela de preços acima do limite de verificação.');}chunks.push(value);}
  const bytes=new Uint8Array(length);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}
  const text=new TextDecoder().decode(bytes);
  if(fetcher===fetch)priceCache={text,until:Date.now()+300000};
  if(!listedAsFree(text,model))fail(503,'A tabela oficial não confirma a gratuidade deste modelo. A chamada foi bloqueada.');
}
