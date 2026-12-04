import {calculateIndividuals} from '/academia/control-math.js';
const $=id=>document.getElementById(id),ns='http://www.w3.org/2000/svg',fmt=v=>Number(v.toFixed(6)).toLocaleString('pt-BR',{maximumFractionDigits:6});
$('calculate').onclick=()=>{
 $('chart').replaceChildren();$('table').replaceChildren();
 try{
  const unit=$('unit').value.trim();if(!unit)throw Error('Informe variável e unidade.');
  const re=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
  const values=$('values').value.trim().split(/\r?\n/).map(v=>{if(!re.test(v.trim()))throw Error('Use um número completo por linha, sem linhas vazias.');return Number(v);});
  const r=calculateIndividuals(values);
  $('result').textContent=`n = ${r.n}. Média: ${fmt(r.mean)}. MR médio: ${fmt(r.mrMean)}. LIC: ${fmt(r.lcl)}. LSC: ${fmt(r.ucl)}. Índices além dos limites: ${r.signals.join(', ')||'Nenhum nesta regra'}. Base inicial didática.`;
  const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 640 330');svg.setAttribute('role','img');svg.setAttribute('aria-label','Carta de individuais. Valores em ordem de coleta e três linhas estatísticas. Tabela equivalente abaixo.');
  function el(tag,attrs,text){const e=document.createElementNS(ns,tag);for(const[k,v]of Object.entries(attrs))e.setAttribute(k,v);if(text!==undefined)e.textContent=text;svg.append(e);}
  let low=Math.min(...values,r.lcl),high=Math.max(...values,r.ucl);const pad=(high-low)*.05;low-=pad;high+=pad;
  const y=v=>260-220*(v-low)/(high-low),x=i=>80+490*i/(values.length-1);
  el('path',{d:'M80 25V260H580',fill:'none',stroke:'#173c48'});
  for(const[label,v]of [['LSC',r.ucl],['LC',r.mean],['LIC',r.lcl]]){el('line',{x1:80,y1:y(v),x2:580,y2:y(v),stroke:'#7b858a','stroke-dasharray':label==='LC'?'1':'5'});el('text',{x:5,y:y(v),'font-size':12},label+' '+fmt(v));}
  el('polyline',{points:values.map((v,i)=>x(i)+','+y(v)).join(' '),fill:'none',stroke:'#145f6a','stroke-width':1.5});
  values.forEach((v,i)=>{const signal=r.signals.includes(i+1);el('circle',{cx:x(i),cy:y(v),r:signal?5:3,fill:signal?'#b53525':'#145f6a'});if(signal)el('text',{x:x(i)+4,y:y(v)-8,'font-size':12},String(i+1));});
  el('text',{x:80,y:280,'font-size':12},'1');el('text',{x:550,y:280,'font-size':12},String(r.n));el('text',{x:80,y:305,'font-size':13},unit+' | Ordem de coleta');$('chart').append(svg);
  const table=document.createElement('table'),head=document.createElement('tr');for(const t of ['Ocasião','Valor ('+unit+')','Amplitude móvel','Regra aplicada']){const th=document.createElement('th');th.textContent=t;head.append(th);}table.append(head);
  values.forEach((v,i)=>{const tr=document.createElement('tr');for(const t of [i+1,fmt(v),i?fmt(r.movingRanges[i-1]):'Não aplicável',r.signals.includes(i+1)?'Além dos limites':'Sem sinal nesta regra']){const td=document.createElement('td');td.textContent=t;tr.append(td);}table.append(tr);});$('table').append(table);
 }catch(e){$('result').textContent=e.message;}
};
