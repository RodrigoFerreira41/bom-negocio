import {summarizeRelations} from '/academia/relations-core.js';
const $=id=>document.getElementById(id),key='qsms-019:relations-2026-01:graph',ns='http://www.w3.org/2000/svg';let nodes=[],edges=[];
function state(){return {course:'qsms-019',edition:'relations-2026-01',officialGrade:false,causalConfirmation:false,nodes,edges};}
function render(){
 const r=summarizeRelations(nodes,edges);$('graph').replaceChildren();$('counts').replaceChildren();$('edges').replaceChildren();
 const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 640 330');svg.setAttribute('role','img');svg.setAttribute('aria-label','Relações hipotéticas. Pontas das setas indicam destinos. Tabelas equivalentes e definições abaixo.');
 const pos=new Map(nodes.map((n,i)=>[n.id,{x:320+235*Math.cos(i*Math.PI/3),y:165+120*Math.sin(i*Math.PI/3)}]));
 function el(tag,attrs,text){const e=document.createElementNS(ns,tag);for(const[k,v]of Object.entries(attrs))e.setAttribute(k,v);if(text!==undefined)e.textContent=text;svg.append(e);}
 for(const e of edges){const a=pos.get(e.from),b=pos.get(e.to),dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l;
  const x1=a.x+28*ux,y1=a.y+28*uy,x2=b.x-28*ux,y2=b.y-28*uy;
  el('line',{x1,y1,x2,y2,stroke:'#145f6a','stroke-width':1.5,'stroke-dasharray':'5 3'});
  el('polygon',{points:`${x2},${y2} ${x2-8*ux+4*uy},${y2-8*uy-4*ux} ${x2-8*ux-4*uy},${y2-8*uy+4*ux}`,fill:'#145f6a'});
 }
 for(const n of nodes){const p=pos.get(n.id);el('circle',{cx:p.x,cy:p.y,r:27,fill:'#edf5f5',stroke:'#173c48'});el('text',{x:p.x,y:p.y+4,'font-size':10,'text-anchor':'middle',fill:'#173c48'},n.id);}
 $('graph').append(svg);
 const table=document.createElement('table'),head=document.createElement('tr');for(const t of ['Fator','Entradas','Saídas']){const th=document.createElement('th');th.textContent=t;head.append(th);}table.append(head);
 for(const c of r.counts){const tr=document.createElement('tr');for(const v of [c.id,c.incoming,c.outgoing]){const td=document.createElement('td');td.textContent=v;tr.append(td);}table.append(tr);}$('counts').append(table);
 for(const [i,e]of edges.entries()){const section=document.createElement('section'),p=document.createElement('p'),button=document.createElement('button');p.textContent=`${e.from} para ${e.to} | Hipótese não verificada | Mecanismo: ${e.mechanism} | Fonte e contraprova: ${e.counter}`;button.textContent='Retirar relação '+(i+1);button.onclick=()=>{edges.splice(i,1);render();};section.append(p,button);$('edges').append(section);}
 $('graph-status').textContent=`${r.relations} relações únicas. Soma de entradas = ${r.totalIn}; soma de saídas = ${r.totalOut}. Contagens sem confirmação causal.`;
}
try{
 const response=await fetch('oficina-fatores.json');if(!response.ok)throw Error('Não foi possível carregar fatores. Use o CSV.');nodes=await response.json();summarizeRelations(nodes,[]);
 for(const n of nodes){const li=document.createElement('li');li.textContent=n.id+': '+n.text+' | '+n.source;$('factors').append(li);for(const id of ['from','to']){const o=document.createElement('option');o.value=n.id;o.textContent=n.id+': '+n.text;$(id).append(o);}}
 let previous;try{previous=JSON.parse(localStorage.getItem(key)||'null');}catch{}
 if(previous?.course==='qsms-019'&&previous?.edition==='relations-2026-01'&&Array.isArray(previous.edges)){
  try{summarizeRelations(nodes,previous.edges);if(previous.edges.every(e=>typeof e.mechanism==='string'&&typeof e.counter==='string'&&e.mechanism.length<=2000&&e.counter.length<=2000))edges=previous.edges;}catch{}
 }
 render();
 $('add').onclick=()=>{try{const e={from:$('from').value,to:$('to').value,mechanism:$('mechanism').value.trim(),counter:$('counter').value.trim(),state:'Hipótese não verificada'};if(!e.mechanism||!e.counter)throw Error('Registre mecanismo, condição, fonte necessária e contraprova.');summarizeRelations(nodes,[...edges,e]);edges.push(e);render();}catch(e){$('graph-status').textContent=e.message;}};
 $('graph-save').onclick=()=>{try{localStorage.setItem(key,JSON.stringify(state()));$('graph-status').textContent='Mapa salvo neste dispositivo, sem nota oficial.';}catch{$('graph-status').textContent='Não foi possível salvar. Exporte seu mapa.';}};
 $('graph-export').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(state(),null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='Meu_Diagrama_de_Relacoes.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
}catch(e){$('graph-status').textContent=e.message;for(const id of ['add','graph-save','graph-export'])$(id).disabled=true;}
