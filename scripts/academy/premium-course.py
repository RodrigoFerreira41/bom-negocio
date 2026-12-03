from pathlib import Path
import json,copy,html,textwrap,math
R=Path(__file__).resolve().parents[2];D=R/'public/academia/sgi-2026';data=json.loads((D/'course.json').read_text());assert len(data['pages'])==158
original=json.loads(Path('/tmp/original-course.json').read_text());old=copy.deepcopy(data['pages']);pages=[];modules=[]
def emit(p,module):p=copy.deepcopy(p);p['number']=len(pages)+1;p['module']=module;pages.append(p)
for m in data['modules'][:4]:
 for p in old:
  if p['module']==m['id']:emit(p,m['id'])
 modules.append({**m,'syllabus':[p['title'] for p in old if p['module']==m['id']]})
for i,m in enumerate(original['modules'],5):
 start=len(pages)+1
 for lesson in m['lessons']:
  p={'title':lesson['title'],'subtitle':m['title'],'body':lesson['text'],'caseText':lesson['example'],'auditQuestion':lesson['question'],'tip':'Diferencie o critério aplicável, a evidência verificada e os limites da conclusão.','reference':'Aula autoral original '+lesson['id']+' preservada integralmente.','visual':'Esquema didático de investigação e decisão.','alt':lesson['title']+' - esquema didático técnico','image':'premium/original-'+lesson['id']+'.svg','kind':'case','originLessonId':lesson['id'],'wordCount':len(lesson['text'].split()),'originalTextPreserved':True}
  emit(p,i)
 modules.append({'id':i,'title':m['title'],'start':start,'end':len(pages),'pages':len(m['lessons']),'status':'Módulo original preservado na íntegra','originModuleId':m['id'],'syllabus':[l['title'] for l in m['lessons']],'activity':m['activity']})
for m in data['modules'][4:]:
 newId=m['id']+7;start=len(pages)+1
 for p in old:
  if p['module']==m['id']:emit(p,newId)
 modules.append({**m,'id':newId,'start':start,'end':len(pages),'syllabus':[p['title'] for p in old if p['module']==m['id']]})
assert len(pages)==200
photos=['quality','environment','sst','audit']
for i,name in enumerate(photos):
 p=pages[i*12];p['image']='premium/'+name+'.jpg';p['visual']='Fotografia técnica ilustrativa gerada para o treinamento. Profissionais com EPIs e macacões vermelhos ou laranjas.';p['alt']='Cena técnica ilustrativa de '+['inspeção da qualidade','controle ambiental','participação e SST','análise de evidências'][i];p['cover']=True
# Guia de leitura de esquemas. Todos são didáticos, sem representar instrução operacional real.
C=['#113744','#176b72','#b48b4b'];A=D/'assets'
def text(x,y,value,size=22,color='#173d49',anchor='middle',width=24):
 lines=textwrap.wrap(value,width=width,break_long_words=False);return ''.join(f'<text x="{x}" y="{y+(j-(len(lines)-1)/2)*(size+5):.1f}" text-anchor="{anchor}" font-family="Arial" font-size="{size}" fill="{color}">{html.escape(line)}</text>' for j,line in enumerate(lines))
def box(x,y,w,h,label,color=C[0],size=21):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="14" fill="{color}"/>'+text(x+w/2,y+h/2+7,label,size,'white',width=int(w/(size*.52)))
def diagram(p):
 title=p['title'];lower=(p['subtitle']+' '+title).lower();n=p['number'];s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 560" width="1000" height="560"><rect width="1000" height="560" fill="#f0f5f6"/>'
 s+=text(40,48,title,24,anchor='start',width=64)
 if any(k in lower for k in ['risco','perigo','sst','segurança']):
  s+=text(500,112,'Exposição e barreiras de prevenção',24)
  for j,(label,xx) in enumerate([('Fonte de perigo',55),('Barreira verificada',375),('Pessoa exposta',695)]):s+=box(xx,220,250,100,label,C[j])
  s+='<path d="M307 269H363M627 269H683" fill="none" stroke="#b48b4b" stroke-width="7"/>'
  s+=box(285,380,430,75,'Reavaliar mudanças e condições reais',C[1],23)
 elif any(k in lower for k in ['ambient','aspecto','impacto','obrigaç','emergên']):
  # Technical containment sketch, fictional dimensions not provided.
  s+='<path d="M110 350V432H460V350" stroke="#b48b4b" stroke-width="12" fill="none"/><rect x="175" y="210" width="190" height="195" rx="20" fill="#176b72"/><ellipse cx="270" cy="210" rx="95" ry="30" fill="#113744"/><ellipse cx="270" cy="400" rx="95" ry="12" fill="#176b72"/><path d="M190 260H350M190 340H350" stroke="#d8ecee" stroke-width="6"/>'
  s+=text(270,155,'Fonte / atividade',24)+text(280,475,'Barreira de contenção ilustrativa',20)
  s+=box(560,160,365,80,'Aspecto ambiental',C[0])+box(560,290,365,80,'Impacto potencial',C[1])+box(560,420,365,70,'Controle e verificação',C[2]);s+='<path d="M740 243V282M740 373V412" stroke="#b48b4b" stroke-width="7"/>'
 elif any(k in lower for k in ['liberaç','qualidade','medição','forneced','cliente']):
  s+=text(500,118,'Exemplo fictício de critério e resultado',24)
  s+='<path d="M150 180V410H895" fill="none" stroke="#688b94" stroke-width="3"/>'
  s+='<rect x="230" y="275" width="175" height="135" rx="8" fill="#176b72"/><rect x="550" y="224" width="175" height="186" rx="8" fill="#b48b4b"/><path d="M155 275H885" stroke="#b48b4b" stroke-width="3" stroke-dasharray="10 8"/>'
  s+=text(317,248,'4,5 mm/s',27)+text(637,194,'6,2 mm/s',27)+text(317,455,'Limite contratual fictício',20,width=24)+text(637,455,'Resultado do caso',20,width=24)
 elif any(k in lower for k in ['causa','corretiva','melhoria','eficácia','pdca']):
  labels=['Planejar','Executar','Verificar','Agir'];centers=[(500,165),(790,300),(500,430),(210,300)]
  s+='<path d="M500 165L790 300L500 430L210 300Z" fill="none" stroke="#b48b4b" stroke-width="10"/>'
  for j,((x,y),label) in enumerate(zip(centers,labels)):s+=box(x-115,y-40,230,80,label,C[j%3],24)
  s+=text(500,307,'Aprender com os resultados',21,width=20)
 elif any(k in lower for k in ['amostra','amostr','remota','método','entrevista']):
  s+=box(55,150,270,300,'População de registros',C[0],25)
  for j in range(12):s+=f'<rect x="{385+(j%4)*122}" y="{170+(j//4)*90}" width="82" height="58" rx="6" fill="{C[2] if j in [1,6,10] else "#bed2d7"}"/>'
  s+=text(630,470,'Amostra definida por objetivo e risco',23,width=40)+text(630,125,'Seleção e limites',24)
 else:
  for xx,yy,label,color in [(55,160,'Critério aplicável',C[0]),(370,160,'Evidência verificada',C[1]),(685,160,'Conclusão limitada',C[2])]:s+=box(xx,yy,260,105,label,color,23)
  s+='<path d="M317 211H358M633 211H673M500 272V355" stroke="#b48b4b" stroke-width="7"/>'
  s+=box(220,365,560,86,'Registro rastreável e comunicação objetiva',C[0],25)
 s+=text(40,535,f'Aplicação didática • Página {n:03d} • Não é instrução operacional',17,anchor='start',width=100)+'</svg>';return s
for p in pages:
 if p['image'].endswith('.svg'):
  if not p['image'].startswith('premium/'):
   p['image']='premium/tecnico-'+str(p['number']).zfill(3)+'.svg'
  (A/p['image']).write_text(diagram(p))
 if p.get('originLessonId'):
  m=original['modules'][int(p['originLessonId'][1])-1]
  p['auditGuide']={'comment':m['example'],'questions':[p['auditQuestion']],'evidence':m['activity']['fields'],'activity':m['activity']['instructions']}
data.update(pages=pages,modules=modules,plannedPages=200,totalModules=17,publishedModules=17,version='sgi-premium-200-v3',status='Apostila autoral em revisão. Textos normativos integrais de 2026 ainda não fornecidos.',preservedOriginalLessons=42)
(D/'course.json').write_text(json.dumps(data,ensure_ascii=False,indent=2));(D/'program.json').write_text(json.dumps({k:v for k,v in data.items() if k in ['title','modules','plannedPages','status','version','preservedOriginalLessons']},ensure_ascii=False,indent=2))
for m in modules:(D/f'modulo{m["id"]}-revisao.json').write_text(json.dumps({**data,'pages':[p for p in pages if p['module']==m['id']]},ensure_ascii=False,indent=2))
# Shared syllabus used for review model; commercial snapshots must still match completed edition.
syllabus=[{'title':m['title'],'lessons':m['syllabus']} for m in modules]
(R/'server/academy/premium-syllabus.js').write_text('export const premiumSyllabus = '+json.dumps(syllabus,ensure_ascii=False,indent=2)+';\n')
print('200 páginas; 17 módulos; 42 aulas originais preservadas.')
