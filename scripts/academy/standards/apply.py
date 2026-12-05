from pathlib import Path
import json,re,html,sys
r=Path(__file__).resolve().parents[3];P=r/'public/academia';reg={}
cat=P/'catalog-data.js';s=cat.read_text();matches=list(re.finditer(r'"id": "(qsms-\d+)".*?"title": "([^"]+)"',s,re.S))
updates={11:'Folha de Verificação (Check Sheet)',12:'Diagrama de Ishikawa: Aplicação integrada em Qualidade, Segurança, Meio Ambiente e Saúde (QSMS)',16:'Diagrama de Dispersão (Scatter Plot)',1:'Plano de Ação com Sete Perguntas: O Quê, Por Quê, Onde, Quando, Quem, Como e Quanto (5W2H)',2:'Análise Preliminar de Riscos e Análise Preliminar de Perigos (APR / APP)',3:'Estudo de Perigos e Operabilidade (Hazard and Operability Study) - HAZOP',4:'Identificação de Perigos (Hazard Identification) - HAZID',7:'Oito Disciplinas (Eight Disciplines Problem Solving) - 8D',13:'Seis Categorias de Análise de Causas: Método, Máquina, Mão de Obra, Material, Meio Ambiente e Medição (6M)',17:'Carta de Controle e Controle Estatístico de Processo (CEP)',23:'Diagrama do Processo de Decisão (Process Decision Program Chart) - PDPC',25:'Introdução ao Sistema de Gestão da Qualidade (SGQ)',32:'Método de Análise e Solução de Problemas (MASP)',34:'Matriz de Gravidade, Urgência e Tendência (GUT)',36:'Análise dos Modos de Falha e seus Efeitos e Aplicação ao Processo (FMEA / PFMEA)',37:'Matriz de Portfólio do Boston Consulting Group (BCG)',38:'Ciclo Planejar, Executar, Verificar e Agir (Plan, Do, Check, Act) - PDCA',39:'Definir, Medir, Analisar, Melhorar e Controlar (Define, Measure, Analyze, Improve, Control) - DMAIC',41:'Mapeamento de Fornecedores, Entradas, Processo, Saídas e Clientes (Suppliers, Inputs, Process, Outputs, Customers) - SIPOC',43:'Programa dos Cinco Sensos: Utilização, Organização, Limpeza, Padronização e Disciplina (Seiri, Seiton, Seiso, Seiketsu e Shitsuke) - 5S',45:'Desdobramento da Função Qualidade (Quality Function Deployment) - QFD'}
for m in reversed(matches):
 id,old=m.groups();n=int(id[-3:]);title=updates.get(n,old);reg[id]={'title':title,'previousTitle':old,'hours':8,'visualRequired':True,'youtubeRequired':True};part=m.group(0).replace('"title": "'+old+'"','"title": '+json.dumps(title,ensure_ascii=False));s=s[:m.start()]+part+s[m.end():]
# Each catalog item has hours, without changing availability or commercial gates.
s=re.sub(r'("id": "qsms-\d+",)(?!\n\s*"hours")',r'\1\n    "hours": 8,',s);s=s.replace("version: '1.13'","version: '1.14'");cat.write_text(s)
audit='Auditor Interno de Sistemas de Gestão Integrados - Qualidade, Meio Ambiente e Saúde e Segurança do Trabalho';reg['sgi-integrado']={'title':audit,'hours':40,'visualRequired':True,'youtubeRequired':True}
(P/'course-standards.json').write_text(json.dumps({'version':'2026-12-05-premium','courses':reg,'notes':'Requisitos não significam liberação comercial. Preservar históricos e certificados emitidos.'},ensure_ascii=False,indent=2))
# Stable title + workload source for new certificates.
for name,id in [('hazid','qsms-004'),('ishikawa','qsms-005'),('porques','qsms-006'),('eightd','qsms-007')]:
 p=r/f'server/academy/{name}-config.js';t=p.read_text();t=re.sub(r'"title": "[^"]+"','"title": '+json.dumps(reg[id]['title'],ensure_ascii=False),t,count=1);t=re.sub(r'"hours": \d+','"hours": 8',t,count=1);t=t.replace('"hoursProposed": true','"hoursProposed": false');p.write_text(t)
p=P/'course-data.js';t=p.read_text();t=re.sub(r'"title": "[^"]+"','"title": '+json.dumps(audit,ensure_ascii=False),t,count=1);p.write_text(t)
# Existing JSON sources are patched in place; study content, IDs and grades remain intact.
jsoncount=0
for p in list((P/'cursos').rglob('*.json'))+list((P/'sgi-2026').glob('*.json')):
 if p.name in ['youtube.json','creditos.json']:continue
 try:d=json.loads(p.read_text())
 except:continue
 id=next((x for x in reg if x in str(p)), 'sgi-integrado' if 'sgi-2026' in str(p) else None)
 if not id:continue
 if isinstance(d,dict):
  if 'title' in d and (p.name in ['course.json','conteudo-fonte.json','program.json']):d['title']=reg[id]['title']
  if id!='sgi-integrado' and p.name in ['course.json','conteudo-fonte.json','edicao.json']:
   d['hours']=8
   if 'hoursProposed' in d:d['hoursProposed']=8
   if 'hoursDistributionProposed' in d:d['hoursDistributionProposed']={'reading':3,'activities':2,'workshop':2,'assessment':1}
  if p.name=='course.json' and id=='qsms-002':
   d['pages'][1]['video']={'id':'xyANahuhGs0','title':'HSE: Health and safety risk assessment and management - Fundamentos complementares, inglês, 2020','url':'https://www.youtube.com/watch?v=xyANahuhGs0'}
  if id=='sgi-integrado' and 'pages' in d and d['pages']:
   # Introduces audit planning in the public preview; other existing videos preserved.
   d['pages'][0]['video']={'id':'a83aaXlp-cE','title':'Remote auditing for internal audits - BSI Group, inglês, 2020. Referência metodológica histórica, não revisão normativa de 2026.','url':'https://www.youtube.com/watch?v=a83aaXlp-cE'}
  new=json.dumps(d,ensure_ascii=False,indent=2)+'\n'
  if json.loads(p.read_text())!=d:p.write_text(new);jsoncount+=1
htmlcount=0
for p in (P/'cursos').rglob('*.html'):
 id=next((x for x in reg if x in str(p)),None)
 if not id:continue
 title=reg[id]['title'];t=p.read_text();old=reg[id]['previousTitle']
 t=re.sub(r'<title>.*?</title>','<title>'+html.escape(title)+' | Academia QSMS</title>',t,count=1,flags=re.S)
 if '<h1>' in t:t=re.sub(r'<h1>.*?</h1>','<h1>'+html.escape(title)+'</h1>',t,count=1,flags=re.S)
 if 'id="course-title"' in t:t=t.replace('<span id="course-title"></span>','<span id="course-title">'+html.escape(title)+'</span>')
 if '/academia/course-standards.js' not in t:t=t.replace('</body>','<script src="/academia/course-standards.js" defer></script></body>')
 if t!=p.read_text():p.write_text(t);htmlcount+=1
for p in [P/'index.html',P/'sgi-2026/index.html']:
 t=p.read_text();
 if p.parent.name=='sgi-2026':
  t=t.replace('Auditor Interno de SGI',audit)
 if '/academia/course-standards.js' not in t:t=t.replace('</body>','<script src="/academia/course-standards.js" defer></script></body>')
 p.write_text(t)
# Rebuilders must not reintroduce old workloads/titles.
for folder,id in [('ishikawa','qsms-005'),('porques','qsms-006'),('oito-d','qsms-007')]:
 p=r/f'scripts/academy/{folder}/build.py';t=p.read_text();t=re.sub(r"TITLE='[^']*'","TITLE="+repr(reg[id]['title']),t,count=1);t=re.sub(r"'hoursProposed':\d+","'hoursProposed':8",t);t=re.sub(r"'hoursDistributionProposed':\{[^}]+\}","'hoursDistributionProposed':{'reading':3,'activities':2,'workshop':2,'assessment':1}",t);p.write_text(t)
# Certificate long-title layout: full content retained on both pages, historical snapshots unchanged.
p=r/'server/academy/certificate.js';t=p.read_text();t=t.replace("const training=paragraph(258,250,snapshot.title,525,19,'F4',24);", "let titleSize=19;while(titleSize>11&&wrap(snapshot.title,Math.floor(525/(titleSize*.54))).length>3)titleSize--;const training=paragraph(258,250,snapshot.title,525,titleSize,'F4',titleSize*1.25);")
t=t.replace("current+=text(42,454,'Treinamento on-line | '+latin(snapshot.title).slice(0,90),10,'F1',color.teal);","current+=paragraph(42,454,'Treinamento on-line | '+snapshot.title,765,9,'F1',11,color.teal).out;")
p.write_text(t)
# Existing test fixtures reflect the current policy; preserving financial gates.
for name,n in [('thematic-completion.test.js',20),('ishikawa.test.js',16),('porques.test.js',18)]:
 p=r/'tests'/name
 if not p.exists():continue
 t=p.read_text().replace("HOURS_VALIDATED:'"+str(n)+"'","HOURS_VALIDATED:'8'").replace('snap.hours,'+str(n),'snap.hours,8');p.write_text(t)
print(json.dumps({'titles':len(reg),'html':htmlcount,'json':jsoncount},ensure_ascii=False))
