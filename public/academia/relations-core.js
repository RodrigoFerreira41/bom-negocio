export function summarizeRelations(nodes,edges){
 if(!Array.isArray(nodes)||nodes.length<2||nodes.length>50||!Array.isArray(edges)||edges.length>500)throw Error('Conjunto de fatores ou relações incompatível.');
 const ids=new Set();for(const n of nodes){if(typeof n.id!=='string'||!n.id||ids.has(n.id))throw Error('IDs de fatores devem ser únicos.');ids.add(n.id);}
 const seen=new Set(),counts=new Map(nodes.map(n=>[n.id,{id:n.id,incoming:0,outgoing:0}]));
 for(const e of edges){if(!ids.has(e.from)||!ids.has(e.to)||e.from===e.to)throw Error('Uma relação precisa ligar dois fatores distintos existentes.');
  const key=JSON.stringify([e.from,e.to]);if(seen.has(key))throw Error('Relação duplicada: Preserve um registro por direção.');seen.add(key);
  counts.get(e.from).outgoing++;counts.get(e.to).incoming++;
 }
 return {counts:[...counts.values()],relations:edges.length,totalIn:edges.length,totalOut:edges.length,causalConfirmation:false};
}
