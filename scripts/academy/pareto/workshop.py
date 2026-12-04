from pathlib import Path
import json,csv
R=Path(__file__).resolve().parents[3];O=R/'public/academia/cursos/qsms-014/previa/leitor';p=O/'pratica.html';s=p.read_text();panel='''<section><h2>Calculadora formativa de Pareto</h2><p>Uma categoria e contagem inteira por linha, separadas por ponto e vírgula. Use dados fictícios, até 30 categorias. Empates preservam a ordem de entrada. Percentuais referem-se ao total de ocorrências, sem inferência causal ou nota.</p><label for="pareto-input">Categorias e contagens</label><textarea id="pareto-input" rows="6">Documento;12
Identificação;8
Embalagem;4
Interface;3
Origem;1</textarea><label for="pareto-threshold">Limiar percentual</label><input id="pareto-threshold" type="number" min="0.1" max="100" value="80" step="0.1"><button id="calculate-pareto" type="button">Calcular Pareto</button><p id="pareto-status" role="status"></p><div id="pareto-chart" aria-label="Gráfico de Pareto"></div><div id="pareto-table"></div></section>'''
s=s.replace('</main>',panel+'</main>').replace('<script src="pratica.js" defer></script>','<script src="pratica.js" defer></script><script type="module" src="pareto.js"></script>');s=s.replace('ID da etapa | atividade | papel | entrada | saída | cliente | critério | fonte | tempo | exceção.','Categoria | subtotal | participação | acumulado | fonte | período | critério.').replace('ID da etapa | oportunidade | proposta | dono do processo | aprovador | versão | prazo | teste | indicador | resultado.','Foco | pergunta | fonte | lacuna | responsável | prazo | acompanhamento | limite.');p.write_text(s)
(O/'pareto.js').write_text('''import {calculatePareto} from '/academia/pareto-math.js';
const $=id=>document.getElementById(id),ns='http://www.w3.org/2000/svg';
$('calculate-pareto').onclick=()=>{const chart=$('pareto-chart'),out=$('pareto-table');chart.replaceChildren();out.replaceChildren();try{
 const rows=$('pareto-input').value.trim().split(/\\n/).map(line=>{const parts=line.split(';');if(parts.length!==2||!/^\\d+$/.test(parts[1].trim()))throw new Error('Formato: Categoria;Contagem inteira.');return {label:parts[0],value:Number(parts[1])};});
 const result=calculatePareto(rows,Number($('pareto-threshold').value));$('pareto-status').textContent='Total: '+result.total+' ocorrências. Primeiras '+result.cut+' categorias atingem '+result.threshold+'%. Empates: Ordem original. Não confirma causa, gravidade ou eficácia, nem gera nota oficial.';
 const table=document.createElement('table'),head=document.createElement('tr');for(const title of ['Categoria','Ocorrências','Participação %','Acumulado %']){const th=document.createElement('th');th.textContent=title;head.append(th);}table.append(head);
 for(const row of result.table){const tr=document.createElement('tr');for(const value of [row.label,row.value,row.percent.toFixed(1),row.cumulative.toFixed(1)]){const td=document.createElement('td');td.textContent=value;tr.append(td);}table.append(tr);}out.append(table);
 const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 620 280');svg.setAttribute('role','img');svg.setAttribute('aria-label','Barras de ocorrências e linha de percentual acumulado. Categorias C1 a C'+result.table.length+' correspondem à tabela ordenada.');
 function el(tag,attrs,text){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));if(text)e.textContent=text;svg.append(e);return e;}
 el('line',{x1:50,y1:220,x2:570,y2:220,stroke:'#173c48'});el('line',{x1:50,y1:30,x2:50,y2:220,stroke:'#173c48'});el('line',{x1:570,y1:30,x2:570,y2:220,stroke:'#173c48'});
 el('text',{x:5,y:18,'font-size':12},'n='+result.total);el('text',{x:570,y:18,'font-size':12},'100%');el('text',{x:30,y:235,'font-size':12},'0');el('text',{x:575,y:235,'font-size':12},'0%');const width=500/result.table.length,points=[];
 result.table.forEach((row,i)=>{const x=60+i*width,h=190*row.value/result.total;el('rect',{x,y:220-h,width:width*.6,height:h,fill:'#648791'});el('text',{x,y:250,'font-size':10},'C'+(i+1));points.push((x+width*.3)+','+(220-190*row.cumulative/100));});el('polyline',{points:points.join(' '),fill:'none',stroke:'#85561d','stroke-width':2});el('text',{x:60,y:275,'font-size':11},'Barras: Ocorrências | Linha: % acumulado | Categorias: Ver tabela');chart.append(svg);
 }catch(error){$('pareto-status').textContent=error.message;}};
''')
with (O/'modelo-pareto.csv').open('w',newline='') as f:
 w=csv.writer(f,lineterminator='\n');w.writerow(['Categoria','Contagem','Fonte','Periodo','Unidade','Criterio_versao']);w.writerow(['','','','','',''])
s=(O/'pratica.html').read_text().replace('<h2>Entrega</h2>','<p><a href="modelo-pareto.csv" download>Baixar tabela de coleta para Pareto</a></p><h2>Entrega</h2>');(O/'pratica.html').write_text(s)
# Clear inherited irrelevant CSVs and links.
for name in ['modelo-coleta.csv','modelo-resumo.csv']:
 (O/name).unlink(missing_ok=True)
s=(O/'pratica.html').read_text();import re;s=re.sub(r'<p><a href="modelo-coleta.csv".*?</p>','',s);(O/'pratica.html').write_text(s)
spec={'documentType':'certificate-layout-specification','notIssued':True,'id':'qsms-014','edition':'pareto-2026-01','title':'Diagrama de Pareto','hoursProposed':8,'hoursValidated':False,'issuer':'Rodrigo Santos Ferreira','signatory':'Rodrigo Santos Ferreira','issuanceEnabled':False,'syllabus':json.loads((O/'conteudo-fonte.json').read_text())['modules']};(O/'especificacao-certificado.json').write_text(json.dumps(spec,ensure_ascii=False,indent=2))
