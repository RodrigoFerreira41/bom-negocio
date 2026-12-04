import {calculateScatter} from '/academia/scatter-math.js';
const $=id=>document.getElementById(id),ns='http://www.w3.org/2000/svg';
$('calculate').onclick=()=>{
 $('chart').replaceChildren();$('table').replaceChildren();
 try {
  const xl=$('x-label').value.trim(),yl=$('y-label').value.trim();
  if(!xl||!yl)throw Error('Identifique as duas variáveis e unidades.');
  const number=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
  const pairs=$('pairs').value.trim().split(/\r?\n/).map(line=>{
   const cells=line.split(';').map(x=>x.trim());
   if(cells.length!==2||cells.some(v=>!number.test(v)))throw Error('Cada linha deve conter dois números separados por ponto e vírgula.');
   return cells.map(Number);
  });
  const r=calculateScatter(pairs);
  $('result').textContent=`n = ${r.n}. Pearson: ${r.r===null?'Indefinido (coordenada constante)':r.r.toFixed(6)}. Resumo linear descritivo, sem conclusão causal.`;
  const xs=pairs.map(p=>p[0]),ys=pairs.map(p=>p[1]);let minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
  if(minX===maxX){minX-=1;maxX+=1;}if(minY===maxY){minY-=1;maxY+=1;}
  const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 620 320');svg.setAttribute('role','img');svg.setAttribute('aria-label',`Dispersão. X: ${xl}. Y: ${yl}. Tabela equivalente abaixo.`);
  function el(tag,attrs,text){const e=document.createElementNS(ns,tag);for(const [k,v]of Object.entries(attrs))e.setAttribute(k,v);if(text!==undefined)e.textContent=text;svg.append(e);return e;}
  el('path',{d:'M70 25V250H580',fill:'none',stroke:'#173c48'});
  for(const [x,y]of pairs){const cx=70+510*(x-minX)/(maxX-minX),cy=250-210*(y-minY)/(maxY-minY);el('circle',{cx,cy,r:4,fill:'#145f6a',opacity:.65});}
  for(const [x,y,t]of [[70,275,minX],[535,275,maxX],[8,250,minY],[8,40,maxY],[130,305,xl],[75,16,yl]])el('text',{x,y,'font-size':13,fill:'#173c48'},String(t));
  $('chart').append(svg);
  const table=document.createElement('table'),head=document.createElement('tr');for(const t of ['ID',xl,yl]){const th=document.createElement('th');th.textContent=t;head.append(th);}table.append(head);
  pairs.forEach((p,i)=>{const tr=document.createElement('tr');for(const v of [i+1,...p]){const td=document.createElement('td');td.textContent=v;tr.append(td);}table.append(tr);});$('table').append(table);
 }catch(e){$('result').textContent=e.message;}
};
