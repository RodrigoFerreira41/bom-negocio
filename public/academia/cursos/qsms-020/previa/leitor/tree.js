import {inspectTree} from '/academia/tree-core.js';
const $=id=>document.getElementById(id),key='qsms-020:tree-2026-01:workshop',controls=new Map(),ns='http://www.w3.org/2000/svg';let original=[];
function nodes(){return original.map(n=>{const c=controls.get(n.id);return {...n,label:c.label.value.trim(),parent:n.parent===null?null:c.parent.value,criterion:c.criterion.value.trim(),owner:c.owner.value.trim()};});}
function state(){const list=nodes();inspectTree(list);return {course:'qsms-020',edition:'tree-2026-01',officialGrade:false,operationalApproval:false,nodes:list};}
function render(){
 $('tree-chart').replaceChildren();$('tree-table').replaceChildren();const list=nodes(),r=inspectTree(list);
 $('tree-status').textContent=`${list.length} itens, ${r.edges} vínculos, ${r.levels} níveis, ${r.leaves.length} folhas. Folhas sem critério ou responsável: ${r.missingLeafPlans.join(', ')||'Nenhuma nesta conferência'}. Estrutura sem aprovação operacional.`;
 const table=document.createElement('table'),head=document.createElement('tr');for(const t of ['ID','Pai','Descrição','Nível','Critério','Responsável']){const th=document.createElement('th');th.textContent=t;head.append(th);}table.append(head);
 for(const n of list){const tr=document.createElement('tr');for(const t of [n.id,n.parent||'Raiz',n.label,r.depth[n.id]+1,n.criterion||'Pendente',n.owner||'Pendente']){const td=document.createElement('td');td.textContent=t;tr.append(td);}table.append(tr);}$('tree-table').append(table);
 const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox',`0 0 ${r.levels*170+30} 400`);svg.setAttribute('role','img');svg.setAttribute('aria-label','Hierarquia proposta. Tabela equivalente com descrições, critérios e responsáveis abaixo.');const pos=new Map();
 for(let depth=0;depth<r.levels;depth++){const group=list.filter(n=>r.depth[n.id]===depth);group.forEach((n,i)=>pos.set(n.id,{x:20+170*depth,y:30+330*(i+.5)/group.length}));}
 function el(tag,attrs,text){const e=document.createElementNS(ns,tag);for(const[k,v]of Object.entries(attrs))e.setAttribute(k,v);if(text!==undefined)e.textContent=text;svg.append(e);}
 for(const n of list){if(n.parent){const a=pos.get(n.parent),b=pos.get(n.id);el('path',{d:`M${a.x+120} ${a.y}H${a.x+140}V${b.y}H${b.x}`,fill:'none',stroke:'#145f6a'});}}
 for(const n of list){const p=pos.get(n.id);el('rect',{x:p.x,y:p.y-15,width:120,height:30,fill:'#edf5f5',stroke:'#173c48'});el('text',{x:p.x+5,y:p.y+4,'font-size':12,fill:'#173c48'},n.id);}$('tree-chart').append(svg);
}
try{
 const response=await fetch('oficina-arvore.json');if(!response.ok)throw Error('Não foi possível carregar o modelo. Use o CSV.');original=await response.json();inspectTree(original);
 let saved;try{saved=JSON.parse(localStorage.getItem(key)||'null');}catch{}
 if(saved?.course==='qsms-020'&&saved?.edition==='tree-2026-01'&&Array.isArray(saved.nodes)){
  try{inspectTree(saved.nodes);if(saved.nodes.length!==original.length||!original.every(n=>saved.nodes.some(v=>v.id===n.id&&(n.parent!==null||v.parent===null))))saved=null;}catch{saved=null;}
 }else saved=null;
 for(const n of original){const section=document.createElement('section'),h=document.createElement('h3');h.textContent=n.id+' | Original: '+n.label;section.append(h);const previous=saved?.nodes.find(v=>v.id===n.id)||n,c={};
  for(const [field,title]of [['label','Descrição'],['criterion','Critério de aceite proposto'],['owner','Responsável por papel proposto']]){const input=document.createElement('input'),label=document.createElement('label');input.id=field+'-'+n.id;input.maxLength=500;input.value=typeof previous[field]==='string'?previous[field].slice(0,500):'';label.htmlFor=input.id;label.textContent=title+' de '+n.id;section.append(label,input);c[field]=input;}
  if(n.parent!==null){const select=document.createElement('select'),label=document.createElement('label');select.id='parent-'+n.id;label.htmlFor=select.id;label.textContent='Pai de '+n.id;for(const p of original.filter(p=>p.id!==n.id)){const o=document.createElement('option');o.value=p.id;o.textContent=p.id+': '+p.label;select.append(o);}select.value=previous.parent;c.parent=select;section.append(label,select);}controls.set(n.id,c);$('tree-editor').append(section);
 }
 function review(){try{render();return true;}catch(e){$('tree-chart').replaceChildren();$('tree-table').replaceChildren();$('tree-status').textContent=e.message;return false;}}
 review();$('tree-review').onclick=review;
 $('tree-save').onclick=()=>{if(review())try{localStorage.setItem(key,JSON.stringify(state()));$('tree-status').textContent='Proposta salva neste dispositivo, sem nota ou aceite oficial.';}catch{$('tree-status').textContent='Não foi possível salvar. Exporte sua proposta.';}};
 $('tree-export').onclick=()=>{if(!review())return;const url=URL.createObjectURL(new Blob([JSON.stringify(state(),null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='Minha_Arvore_de_Objetivos.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
}catch(e){$('tree-status').textContent=e.message;for(const id of ['tree-review','tree-save','tree-export'])$(id).disabled=true;}
