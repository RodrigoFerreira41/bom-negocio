import {inspectMatrix} from '/academia/matrix-core.js';
const $=id=>document.getElementById(id),key='qsms-021:matrix-2026-01:workshop',controls=[];let model;
function cells(){return model.cells.map((c,i)=>({...c,state:controls[i].state.value,reason:controls[i].reason.value.trim(),source:controls[i].source.value.trim()}));}
function data(){const c=cells();inspectMatrix(model.rows,model.cols,c);return {course:'qsms-021',edition:'matrix-2026-01',officialGrade:false,priorityCalculated:false,rows:model.rows,cols:model.cols,cells:c};}
function review(){const c=cells(),r=inspectMatrix(model.rows,model.cols,c);$('matrix-view').replaceChildren();
 const table=document.createElement('table'),head=document.createElement('tr'),corner=document.createElement('th');corner.textContent='Linhas / colunas';head.append(corner);
 for(const col of model.cols){const th=document.createElement('th');th.scope='col';th.textContent=col.id+': '+col.label;head.append(th);}table.append(head);
 for(const row of model.rows){const tr=document.createElement('tr'),th=document.createElement('th');th.scope='row';th.textContent=row.id+': '+row.label;tr.append(th);for(const col of model.cols){const cell=c.find(v=>v.row===row.id&&v.col===col.id),td=document.createElement('td');td.textContent=cell.state+' | '+(cell.reason||'Sem exame registrado')+' | '+(cell.source||'Fonte pendente');tr.append(td);}table.append(tr);}$('matrix-view').append(table);
 $('matrix-status').textContent=`${r.total} cruzamentos: ${r.counts.P} P, ${r.counts.A} A, ${r.counts['?']} ?. Células examinadas sem justificativa ou fonte: ${r.missing.length}. Sem pontuação ou prioridade.`;return r;
}
try{
 const response=await fetch('oficina-matriz.json');if(!response.ok)throw Error('Não foi possível carregar a matriz. Use o CSV.');model=await response.json();inspectMatrix(model.rows,model.cols,model.cells);
 let saved;try{saved=JSON.parse(localStorage.getItem(key)||'null');if(saved?.course!=='qsms-021'||saved?.edition!=='matrix-2026-01')saved=null;if(saved)inspectMatrix(model.rows,model.cols,saved.cells);}catch{saved=null;}
 for(const [i,c]of model.cells.entries()){const section=document.createElement('section'),h=document.createElement('h3');h.textContent=c.row+' × '+c.col;section.append(h);const previous=saved?.cells.find(v=>v.row===c.row&&v.col===c.col)||c,control={};
  const select=document.createElement('select'),label=document.createElement('label');select.id='state-'+i;label.htmlFor=select.id;label.textContent='Estado de '+c.row+' × '+c.col;for(const[state,title]of [['?','Não examinada'],['P','Relação proposta'],['A','Ausência declarada no cenário']]){const o=document.createElement('option');o.value=state;o.textContent=state+' - '+title;select.append(o);}select.value=previous.state;control.state=select;section.append(label,select);
  for(const[field,title]of [['reason','Justificativa'],['source','Fonte necessária e diligência']]){const text=document.createElement('textarea'),l=document.createElement('label');text.id=field+'-'+i;text.maxLength=2000;text.value=typeof previous[field]==='string'?previous[field].slice(0,2000):'';l.htmlFor=text.id;l.textContent=title+' de '+c.row+' × '+c.col;section.append(l,text);control[field]=text;}controls.push(control);$('matrix-editor').append(section);
 }
 review();$('matrix-review').onclick=review;
 $('matrix-save').onclick=()=>{const r=review();if(r.missing.length){$('matrix-status').textContent='Complete justificativa e fonte das células examinadas antes de salvar. Mantenha ? para lacunas.';return;}try{localStorage.setItem(key,JSON.stringify(data()));$('matrix-status').textContent='Matriz salva neste dispositivo, sem validação oficial.';}catch{$('matrix-status').textContent='Não foi possível salvar. Exporte sua matriz.';}};
 $('matrix-export').onclick=()=>{review();const url=URL.createObjectURL(new Blob([JSON.stringify(data(),null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='Minha_Matriz_de_Relacoes.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
}catch(e){$('matrix-status').textContent=e.message;for(const id of ['matrix-review','matrix-save','matrix-export'])$(id).disabled=true;}
