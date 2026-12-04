from pathlib import Path
import json,re
R=Path(__file__).resolve().parents[3];O=R/'public/academia/cursos/qsms-008/previa/leitor'
for name in ['index.html','apostila-editavel.html']:
 s=(O/name).read_text()
 s=re.sub(r'<title>.*?</title>','<title>Árvore de Causas | Academia QSMS</title>',s,count=1)
 s=re.sub(r'<h1>.*?</h1>','<h1>Árvore de Causas</h1>',s,count=1)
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
video={'id':'uJ7pfhFtYsM','title':'Arbre des causes: Identifier les causes et orienter les décisions en prévention','author':'INRSFrance - Nicolas Mihoubi','year':2025,'language':'Francês','modules':[4,5,8,9],'purpose':'Relacionar construção factual, conexões e decisões preventivas. Apoio específico; não representa cobertura audiovisual já aprovada de todos os módulos.','limit':'Metadados e vínculo institucional consultados em 04/12/2026. Reprodução integral, legendas e permissão de incorporação não confirmadas.','url':'https://www.youtube.com/watch?v=uJ7pfhFtYsM'}
(O/'youtube.json').write_text(json.dumps({'items':[video],'coverageReview':'pending'},ensure_ascii=False,indent=2))
fields=[('event','Evento e sequência'),('facts','Fatos, fontes e limites'),('links','Relações e hipóteses alternativas'),('human','Condições de trabalho e fatores humanos'),('actions','Ações, responsáveis e eficácia')]
html='''<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Oficina - Árvore de Causas</title><link rel="stylesheet" href="curso.css"><header><a href="index.html">Voltar ao leitor</a></header><main><h1>Árvore de Causas - Oficina integrada</h1><p>Use o caso 28, Costa Clara. Todos os dados são fictícios. Não use dados pessoais nem documentos confidenciais. A atividade é formativa, sem envio ao servidor ou emissão de nota.</p><h2>Entrega</h2><p>Descreva o evento sem inserir a causa na frase inicial. Represente os fatos por IDs e as ligações por mecanismo, fonte e estado. Mantenha hipóteses sem suporte fora da árvore factual. Registre lacunas e próximos passos.</p>'''
for id,label in fields:html+=f'<section><label for="{id}">{label}</label><textarea id="{id}"></textarea></section>'
html+='''<button id="save">Salvar rascunho local</button><button id="export">Exportar minha atividade</button><p id="status" role="status"></p><h2>Rubrica formativa</h2><table><thead><tr><th>Dimensão</th><th>Critério para revisar</th></tr></thead><tbody>'''
for _,label in fields:html+=f'<tr><td>{label}</td><td>0: Ausente, 1: Parcial, 2: Preciso, coerente e rastreável. Não há nota oficial nesta atividade.</td></tr>'
html+='''</tbody></table><p>Revisão crítica: Uma hipótese foi apresentada como fato? Alguma fonte contrária foi omitida? Erro humano encerrou um ramo? Há relação sem mecanismo? A eficácia considera exposição? Corrija antes de entregar.</p><p>Modelo de matriz: ID do fato | descrição | fonte | data | estado | antecedente | relação | justificativa | lacuna | diligência.</p><p>Modelo de ação: ID do nó | condição-alvo | medida | responsável funcional | prazo proposto | implantação | eficácia | exposição | efeito adverso.</p></main><script src="pratica.js" defer></script></html>'''
(O/'pratica.html').write_text(html)
(O/'pratica.js').write_text("""'use strict';
const ids=['event','facts','links','human','actions'],key='qsms-008:arvore-causas-2026-01:practice';
try{const d=JSON.parse(localStorage.getItem(key)||'{}');for(const id of ids)document.getElementById(id).value=typeof d[id]==='string'?d[id]:'';}catch{}
function data(){return Object.fromEntries(ids.map(id=>[id,document.getElementById(id).value]));}
document.getElementById('save').onclick=()=>{try{localStorage.setItem(key,JSON.stringify(data()));document.getElementById('status').textContent='Rascunho salvo neste dispositivo, sem nota oficial.';}catch{document.getElementById('status').textContent='Não foi possível salvar. Exporte sua atividade.';}};
document.getElementById('export').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify({course:'qsms-008',edition:'arvore-causas-2026-01',officialGrade:false,...data()},null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='Minha_Atividade_Arvore_de_Causas.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
""")
p=R/'public/academia/catalog-data.js';s=p.read_text();s=s if '"academicStatus": "reading-preview"' in s else s.replace('"id": "qsms-008",','"id": "qsms-008",\n    "readerURL": "/academia/cursos/qsms-008/previa/leitor/",\n    "readerUrl": "/academia/cursos/qsms-008/previa/leitor/",\n    "academicStatus": "reading-preview",',1);p.write_text(s)
print('Leitor e prática formativa preparados; controles oficiais indisponíveis.')
