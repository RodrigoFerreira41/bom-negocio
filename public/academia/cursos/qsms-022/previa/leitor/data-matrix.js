import {analyzeDataMatrix} from '/academia/data-matrix-core.js';
const $=id=>document.getElementById(id),key='qsms-022:data-matrix-2026-01:lab',fmt=v=>Number(v.toFixed(6)).toLocaleString('pt-BR',{maximumFractionDigits:6});
function input(){const labels=['var1','var2','var3'].map(id=>$(id).value.trim());if(labels.some(v=>!v))throw Error('Identifique as três variáveis e unidades.');const numeric=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;const raw=$('data-values').value.trim();const values=raw.split(/\r?\n/).map(line=>{const cells=line.split(';').map(v=>v.trim());if(cells.length!==3||cells.some(v=>!numeric.test(v)))throw Error('Cada linha deve conter três números completos separados por ponto e vírgula.');return cells.map(Number);});return {labels,raw,values};}
function calculate(){
 $('data-tables').replaceChildren();$('data-chart').replaceChildren();const original=input(),r=analyzeDataMatrix(original.values);
 function table(title,headers,rows){const section=document.createElement('section'),h=document.createElement('h3'),t=document.createElement('table'),head=document.createElement('tr');h.textContent=title;for(const name of headers){const th=document.createElement('th');th.scope='col';th.textContent=name;head.append(th);}t.append(head);for(const row of rows){const tr=document.createElement('tr');for(const value of row){const td=document.createElement('td');td.textContent=typeof value==='number'?fmt(value):value;tr.append(td);}t.append(tr);}section.append(h,t);$('data-tables').append(section);}
 table('Parâmetros por coluna',['Variável','Média','Desvio amostral'],original.labels.map((v,i)=>[v,r.means[i],r.sd[i]]));
 table('Dados originais por observação',['ID',...original.labels],original.values.map((row,i)=>[String(i+1),...row]));
 table('Matriz padronizada',['ID','z1','z2','z3'],r.z.map((row,i)=>[String(i+1),...row]));
 table('Correlação',['Variável','X1','X2','X3'],r.corr.map((row,i)=>[original.labels[i],...row]));
 table('Componentes',['Componente','Autovalor','Variância explicada (%)'],r.eigenvalues.map((v,i)=>['CP'+(i+1),v,r.explained[i]]));
 table('Coeficientes dos autovetores',['Variável','CP1','CP2','CP3'],r.loadings.map((row,i)=>[original.labels[i],...row]));
 table('Escores por observação',['ID','CP1','CP2','CP3'],r.scores.map((row,i)=>[String(i+1),...row]));
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 600 230');svg.setAttribute('role','img');svg.setAttribute('aria-label','Variância explicada por componente, em porcentagem. Tabela equivalente disponível abaixo.');
 function el(tag,attrs,text){const e=document.createElementNS(ns,tag);for(const[k,v]of Object.entries(attrs))e.setAttribute(k,v);if(text!==undefined)e.textContent=text;svg.append(e);}
 r.explained.forEach((v,i)=>{const y=25+i*60;el('text',{x:5,y:y+20,'font-size':14},'CP'+(i+1));el('rect',{x:60,y,width:4*v,height:30,fill:'#145f6a'});el('text',{x:65+4*v,y:y+20,'font-size':13},fmt(v)+'%');});$('data-chart').append(svg);
 $('data-status').textContent=`${r.n} observações, três variáveis. Maior erro de reconstrução com todos os componentes: ${r.maxReconstructionError.toExponential(2)}. ${r.nearlyTied?'Autovalores próximos: Direções individuais podem ser ambíguas. ':''}Exploração sem aprovação operacional.`;
 return {course:'qsms-022',edition:'data-matrix-2026-01',officialGrade:false,...original,analysis:r};
}
try{const d=JSON.parse(localStorage.getItem(key)||'null');if(d?.course==='qsms-022'&&d?.edition==='data-matrix-2026-01'&&typeof d.raw==='string'&&d.raw.length<100000&&Array.isArray(d.labels)&&d.labels.length===3){$('data-values').value=d.raw;d.labels.forEach((v,i)=>{if(typeof v==='string')$('var'+(i+1)).value=v.slice(0,80);});}}catch{}
function run(action){try{const d=calculate();action?.(d);}catch(e){$('data-status').textContent=e.message;}}
$('data-calculate').onclick=()=>run();
$('data-save').onclick=()=>run(d=>{try{localStorage.setItem(key,JSON.stringify({course:d.course,edition:d.edition,labels:d.labels,raw:d.raw}));$('data-status').textContent='Rascunho salvo neste dispositivo, sem validação oficial.';}catch{$('data-status').textContent='Não foi possível salvar. Exporte sua análise.';}});
$('data-export').onclick=()=>run(d=>{const url=URL.createObjectURL(new Blob([JSON.stringify(d,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='Minha_Analise_Matricial.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
