export function inspectTree(nodes){
 if(!Array.isArray(nodes)||nodes.length<2||nodes.length>50)throw Error('Use entre 2 e 50 itens.');
 const map=new Map();for(const n of nodes){if(typeof n.id!=='string'||!n.id||map.has(n.id)||typeof n.label!=='string'||!n.label.trim())throw Error('IDs únicos e descrições são obrigatórios.');map.set(n.id,n);}
 const roots=nodes.filter(n=>n.parent===null);if(roots.length!==1)throw Error('A árvore precisa de exatamente uma raiz.');
 const children=new Map(nodes.map(n=>[n.id,[]]));
 for(const n of nodes){if(n.parent!==null){if(!map.has(n.parent)||n.parent===n.id)throw Error('Pai inexistente ou autorrelação.');children.get(n.parent).push(n.id);}}
 const depth=new Map();
 function visit(id,trail=new Set()){
  if(trail.has(id))throw Error('Ciclo detectado na hierarquia.');if(depth.has(id))return depth.get(id);
  trail.add(id);const n=map.get(id),d=n.parent===null?0:visit(n.parent,trail)+1;trail.delete(id);depth.set(id,d);return d;
 }
 nodes.forEach(n=>visit(n.id));
 const leaves=nodes.filter(n=>children.get(n.id).length===0).map(n=>n.id);
 return {root:roots[0].id,edges:nodes.length-1,levels:Math.max(...depth.values())+1,leaves,depth:Object.fromEntries(depth),missingLeafPlans:leaves.filter(id=>{const n=map.get(id);return !n.criterion?.trim()||!n.owner?.trim();}),operationalApproval:false};
}
