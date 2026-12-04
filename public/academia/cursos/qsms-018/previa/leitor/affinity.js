const $=id=>document.getElementById(id),key='qsms-018:affinity-2026-01:board';
const groups=[['','Isolado / por esclarecer'],['a','Grupo A'],['b','Grupo B'],['c','Grupo C']];
let cards=[];const controls=new Map();
function state(){return {course:'qsms-018',edition:'affinity-2026-01',officialGrade:false,groupNames:Object.fromEntries(['a','b','c'].map(g=>[g,$('name-'+g).value.trim()])),cards:cards.map(c=>({...c,group:controls.get(c.id).select.value,reason:controls.get(c.id).reason.value}))};}
function summarize(){
 const d=state(),root=$('board-summary');root.replaceChildren();
 for(const [id,label]of groups){const section=document.createElement('section'),title=document.createElement('h4');const selected=d.cards.filter(c=>c.group===id);title.textContent=(d.groupNames[id]||label)+' ('+selected.length+' IDs únicos)';section.append(title);
  const ul=document.createElement('ul');for(const c of selected){const li=document.createElement('li');li.textContent=c.id+': '+c.text+' | Justificativa: '+(c.reason||'Ainda não registrada');ul.append(li);}section.append(ul);root.append(section);}
}
try{
 const response=await fetch('oficina-cartoes.json');if(!response.ok)throw Error('Não foi possível carregar os cartões. Use o modelo CSV.');cards=await response.json();
 if(!Array.isArray(cards)||cards.length!==7||new Set(cards.map(c=>c.id)).size!==7)throw Error('Conjunto de cartões incompatível. Use o modelo CSV.');
 let saved=null;try{saved=JSON.parse(localStorage.getItem(key)||'null');}catch{}
 if(saved?.course!=='qsms-018'||saved?.edition!=='affinity-2026-01')saved=null;
 for(const g of ['a','b','c']){const value=saved?.groupNames?.[g];if(typeof value==='string')$('name-'+g).value=value.slice(0,60);$('name-'+g).oninput=summarize;}
 for(const card of cards){
  const section=document.createElement('section'),h=document.createElement('h3'),p=document.createElement('p'),source=document.createElement('p');h.textContent=card.id;p.textContent=card.text;source.textContent=card.source+' | '+card.type;section.append(h,p,source);
  const select=document.createElement('select');select.id='group-'+card.id;for(const [id,title]of groups){const option=document.createElement('option');option.value=id;option.textContent=title;select.append(option);}
  const label=document.createElement('label');label.htmlFor=select.id;label.textContent='Grupo principal de '+card.id;
  const reason=document.createElement('textarea');reason.id='reason-'+card.id;reason.maxLength=2000;const rl=document.createElement('label');rl.htmlFor=reason.id;rl.textContent='Justificativa ou divergência de '+card.id;
  const prev=saved?.cards?.find?.(c=>c.id===card.id);if(prev&&groups.some(([g])=>g===prev.group))select.value=prev.group;if(typeof prev?.reason==='string')reason.value=prev.reason.slice(0,2000);
  controls.set(card.id,{select,reason});select.onchange=summarize;reason.oninput=summarize;section.append(label,select,rl,reason);$('cards').append(section);
 }
 summarize();
 $('board-save').onclick=()=>{try{localStorage.setItem(key,JSON.stringify(state()));$('board-status').textContent='Quadro salvo neste dispositivo, sem nota oficial.';}catch{$('board-status').textContent='Não foi possível salvar. Exporte o quadro.';}};
 $('board-export').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(state(),null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='Meu_Diagrama_de_Afinidade.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
}catch(e){$('board-status').textContent=e.message;$('board-save').disabled=true;$('board-export').disabled=true;}
