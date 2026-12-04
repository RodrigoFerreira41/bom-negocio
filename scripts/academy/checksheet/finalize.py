from pathlib import Path
import json,re
R=Path(__file__).resolve().parents[3];O=R/'public/academia/cursos/qsms-011/previa/leitor'
for name in ['index.html','apostila-editavel.html']:
 s=(O/name).read_text()
 s=re.sub(r'<title>.*?</title>','<title>Folha de Verificação (Check Sheet) | Academia QSMS</title>',s,count=1)
 s=re.sub(r'<h1>.*?</h1>','<h1>Folha de Verificação (Check Sheet)</h1>',s,count=1)
 s=s.replace('href="../"','href="/academia/"')
 s=s.replace('D0-D8, contenção, causas de ocorrência e escape, ações e prevenção de recorrência.','Fatos, antecedentes, relações lógicas, evidências e prevenção.')
 s=s.replace('D0-','').replace('D8.','encerramento.').replace('entre disciplinas','entre etapas')
 if name=='index.html':
  a=s.index('<section id="study"');b=s.index('<article ',a)
  # Keep the proven page navigation between inherited academic panels and lessons.
  nav=re.search(r'<form id="navigation".*?</form>',s[a:b],re.S).group()
  progress=re.search(r'<[^>]*id="position".*?</[^>]+>',s[a:b],re.S).group()
  s=s[:a]+'<section class="callout"><p>Prévia de leitura. Matrícula, provas oficiais e certificado ainda não habilitados. Atividades e autoavaliação são formativas.</p>'+nav+progress+'<progress id="progress" max="150" value="0"></progress><p id="local-status"></p></section>'+s[b:]
 (O/name).write_text(s)
s=(O/'leitor.js').read_text();a=s.index('async function call(')
s=s[:a]+"""$('finish').onclick=()=>{if(keepDraft())notice('Prévia de leitura: não há conclusão acadêmica habilitada. Revise os estudos e a prática formativa.');};
show(Number(location.hash.slice(2))||Number(local.page)||1,false);
"""
s=s.replace("if(state?.enrolled){$('mark').disabled=busy||state.pages.includes(page);$('mark').textContent=state.pages.includes(page)?'Leitura registrada no servidor':'Registrar leitura no servidor';}","")
s=s.replace("$('cancel').onclick=()=>{if(keepDraft())location.href='../';};","$('cancel').onclick=()=>{if(keepDraft())location.href='/academia/';};")
(O/'leitor.js').write_text(s)
videos=[{'id':'pD7MVIXugnQ','title':'The 7 QC Tools Overview','author':'Gemba Academy','year':'Não confirmado','language':'Inglês','modules':[1,2,3,4,5,6,7,8,9,10],'purpose':'Visão introdutória das ferramentas da qualidade, incluindo a folha de verificação. Apoia a contextualização geral; não representa cobertura aprofundada de cada módulo nem substitui os exercícios específicos.'}]
for v in videos:v.update(url='https://www.youtube.com/watch?v='+v['id'],limit='Título e vínculo temático consultados em 04/12/2026. Ano, legendas, reprodução integral e incorporação não confirmados. Conteúdo de terceiros; não exige contratar a ferramenta apresentada.')
(O/'youtube.json').write_text(json.dumps({'items':videos,'coverageReview':'Proposta de cobertura temática; revisão audiovisual integral pendente.'},ensure_ascii=False,indent=2))
fields=[('event','Evento, unidade e critério'),('facts','Desenho da folha e dados'),('links','Origem, estratos e rastreabilidade'),('human','Cálculos e denominadores'),('actions','Interpretação e acompanhamento')]
html='''<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Oficina - Folha de Verificação (Check Sheet)</title><link rel="stylesheet" href="curso.css"><header><a href="index.html">Voltar ao leitor</a></header><main><h1>Folha de Verificação (Check Sheet) - Oficina integrada</h1><p>Use o caso 28, Oficina Costa Sul. Todos os dados são fictícios. Não use dados pessoais nem documentos confidenciais. A atividade é formativa, sem envio ao servidor ou emissão de nota.</p><h2>Entrega</h2><p>Defina evento, unidade, período e categorias. Reconcilie a folha por turno e calcule unidades afetadas e ocorrências por cem unidades, com interpretação e limites.</p>'''
for id,label in fields:html+=f'<section><label for="{id}">{label}</label><textarea id="{id}"></textarea></section>'
html+='''<button id="save">Salvar rascunho local</button><button id="export">Exportar minha atividade</button><p id="status" role="status"></p><h2>Rubrica formativa</h2><table><thead><tr><th>Dimensão</th><th>Critério para revisar</th></tr></thead><tbody>'''
for _,label in fields:html+=f'<tr><td>{label}</td><td>0: Ausente, 1: Parcial, 2: Preciso, coerente e rastreável. Não há nota oficial nesta atividade.</td></tr>'
html+='''</tbody></table><p>Revisão crítica: O evento está definido? Ocorrências e unidades foram distinguidas? Os totais fecham? Os denominadores são compatíveis? Há limites e fontes? Corrija antes de entregar.</p><p>Modelo de matriz: ID da etapa | atividade | papel | entrada | saída | cliente | critério | fonte | tempo | exceção.</p><p>Modelo de ação: ID da etapa | oportunidade | proposta | dono do processo | aprovador | versão | prazo | teste | indicador | resultado.</p></main><script src="pratica.js" defer></script></html>'''
(O/'pratica.html').write_text(html)
(O/'pratica.js').write_text("""'use strict';
const ids=['event','facts','links','human','actions'],key='qsms-011:checksheet-2026-01:practice';
try{const d=JSON.parse(localStorage.getItem(key)||'{}');for(const id of ids)document.getElementById(id).value=typeof d[id]==='string'?d[id]:'';}catch{}
function data(){return Object.fromEntries(ids.map(id=>[id,document.getElementById(id).value]));}
document.getElementById('save').onclick=()=>{try{localStorage.setItem(key,JSON.stringify(data()));document.getElementById('status').textContent='Rascunho salvo neste dispositivo, sem nota oficial.';}catch{document.getElementById('status').textContent='Não foi possível salvar. Exporte sua atividade.';}};
document.getElementById('export').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify({course:'qsms-011',edition:'checksheet-2026-01',officialGrade:false,...data()},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='Minha_Atividade_Folha_de_Verificacao.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
""")
# Update only this course; preserve prior editions and enrollment flags.
p=R/'public/academia/catalog-data.js';s=p.read_text();a=s.index('"id": "qsms-011"');b=s.index('\n  }',a);block=s[a:b]
if '"readerURL"' not in block:block=block.replace('"id": "qsms-011",','"id": "qsms-011",\n    "readerURL": "/academia/cursos/qsms-011/previa/leitor/",\n    "readerUrl": "/academia/cursos/qsms-011/previa/leitor/",\n    "academicStatus": "reading-preview",')
s=s[:a]+block+s[b:];p.write_text(s)
# Build all third-party players only on the student's explicit click.
s=(O/'index.html').read_text();a=re.search(r'<section class="callout"><h2>Vídeos? complementar(?:es)?',s).start();b=s.index('</section>',a)+10
section='<section class="callout"><h2>Vídeos complementares do YouTube</h2><p>Conteúdo de terceiros, opcional. Reprodução, anúncios e legendas dependem do YouTube. Não é necessário contratar as ferramentas apresentadas. Revisão audiovisual integral e incorporação ainda pendentes.</p>'
for i,v in enumerate(videos):
 section+='<div><h3>'+v['title']+'</h3><p>'+v['author']+' - '+v['language']+' - Módulos '+', '.join(map(str,v['modules']))+'. '+v['purpose']+'</p><button id="'+('load-video' if i==0 else 'load-video-'+str(i))+'" type="button">Carregar player do YouTube</button><div id="'+('video' if i==0 else 'video-'+str(i))+'"></div><p><a target="_blank" rel="noopener" href="'+v['url']+'">Assistir no YouTube</a></p></div>'
section+='</section>';s=s[:a]+section+s[b:];(O/'index.html').write_text(s)
s=(O/'leitor.js').read_text()
for i,v in enumerate(videos[1:],1):
 s+="\ndocument.getElementById('load-video-"+str(i)+"').onclick=()=>{const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/"+v['id']+"';f.title='"+v['title']+"';f.allowFullscreen=true;f.allow='encrypted-media; picture-in-picture';document.getElementById('video-"+str(i)+"').replaceChildren(f);document.getElementById('load-video-"+str(i)+"').hidden=true;};\n"
(O/'leitor.js').write_text(s)
# Editable models for offline use.
import csv
with (O/'modelo-coleta.csv').open('w',newline='') as f:
 w=csv.writer(f,lineterminator="\n");w.writerow(['ID_unidade','Data','Turno','Local','Categoria','Ocorrências','Fonte','Critério_versão','Observação','Responsável']);w.writerow(['FV-01','','','','','','','','',''])
with (O/'modelo-resumo.csv').open('w',newline='') as f:
 w=csv.writer(f,lineterminator="\n");w.writerow(['Período','Unidades_examinadas','Unidades_afetadas','Ocorrências','Categoria','Turno','Fonte','Regra','Limite','Responsável']);w.writerow(['','','','','','','','','',''])
s=(O/'pratica.html').read_text().replace('<h2>Entrega</h2>','<p><a href="modelo-coleta.csv" download>Baixar folha de coleta CSV</a> | <a href="modelo-resumo.csv" download>Baixar resumo de contagens CSV</a></p><h2>Entrega</h2>');(O/'pratica.html').write_text(s)
print('Leitor, prática, vídeos e modelos preparados. Controles oficiais indisponíveis.')
