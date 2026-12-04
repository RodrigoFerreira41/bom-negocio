from pathlib import Path
import fitz,json,re
R=Path(__file__).resolve().parents[3];P=R/'public/academia';config=json.loads((P/'course-standards.json').read_text())['courses'];report=[]
flows={'qsms-001':['Definir objetivo','Organizar 5W2H','Verificar entrega e efeito'],'qsms-002':['Delimitar tarefa','Examinar perigos','Verificar controles'],'qsms-003':['Definir no e intencao','Examinar desvios','Avaliar causas e barreiras'],'qsms-004':['Definir escopo','Identificar cenarios','Verificar barreiras'],'qsms-005':['Definir efeito','Organizar hipoteses','Verificar evidencias'],'qsms-006':['Descrever evento','Encadear perguntas','Verificar cada ligacao'],'qsms-007':['Conter o problema','Verificar causas','Validar e prevenir'],'sgi-integrado':['Definir criterio','Confrontar evidencias','Registrar conclusao']}
for path in P.rglob('*.pdf'):
 # Only material sources, never issued certificates.
 if '/certificados/' in str(path):continue
 id=next((x for x in config if x in str(path)),'sgi-integrado');c=config[id];doc=fitz.open(path);changed=False;added=[];blocked=[]
 for n,page in enumerate(doc):
  if n==0:
   # Source files have a decorative top band. Preserve all lesson text beneath it.
   text=page.get_text('text');head=c['title']+' | '+str(c['hours'])+' horas'
   if head not in text:
    rect=fitz.Rect(0,0,page.rect.width,48);page.draw_rect(rect,color=None,fill=(.07,.24,.29));box=fitz.Rect(28,6,page.rect.width-28,44);fs=11
    while fs>7:
     shape=page.new_shape();result=shape.insert_textbox(box,head,fontname='helv',fontsize=fs,color=(1,1,1),align=0)
     if result>=0:shape.commit();break
     fs-=.5
    changed=True
  # Replace former proposed workload on thematic sources, retaining all other text.
  if id!='sgi-integrado':
   for old in ['20 horas','18 horas','16 horas','20h','18h','16h']:
    for hit in page.search_for(old):
     page.add_redact_annot(hit,fill=(1,1,1));page.apply_redactions(images=0,graphics=0);page.insert_text((hit.x0,hit.y1-2),'8 horas',fontsize=min(10,hit.height*.75),fontname='helv',color=(.09,.24,.28));changed=True
  # A picture or a nontrivial set of vector objects is a visual, not merely a heading band.
  if page.get_images() or len(page.get_drawings())>=3:continue
  blocks=[fitz.Rect(b[:4]) for b in page.get_text('blocks') if b[1]>48 and b[3]<page.rect.height-35]
  chosen=None
  for y in range(int(page.rect.height)-115,100,-5):
   box=fitz.Rect(38,y,page.rect.width-38,y+64)
   if not any(box.intersects(b) for b in blocks):chosen=box;break
  if chosen is None:blocked.append(n+1);continue
  x=chosen.x0;y=chosen.y0;w=(chosen.width-30)/3
  for i,label in enumerate(flows.get(id,flows['sgi-integrado'])):
   rect=fitz.Rect(x+i*(w+15),y+13,x+i*(w+15)+w,y+53);page.draw_rect(rect,color=(.55,.67,.69),fill=(.93,.96,.96));page.insert_textbox(rect+(5,5,-5,-2),label,fontname='helv',fontsize=8,color=(.08,.24,.28),align=1)
   if i<2:
    xx=rect.x1+2;yy=y+33;page.draw_line((xx,yy),(xx+10,yy),color=(.68,.5,.25),width=1.1);page.draw_line((xx+7,yy-3),(xx+10,yy),color=(.68,.5,.25));page.draw_line((xx+7,yy+3),(xx+10,yy),color=(.68,.5,.25))
  page.insert_text((chosen.x0,y+8),'Sequencia de apoio ao estudo - nao substitui a analise do caso',fontsize=7,color=(.12,.3,.34));added.append(n+1);changed=True
 if changed:
  meta=doc.metadata;meta['title']=c['title'];doc.set_metadata(meta);tmp=path.with_suffix('.premium.pdf');doc.save(tmp,garbage=4,deflate=True);doc.close();tmp.replace(path)
 else:doc.close()
 report.append({'path':str(path.relative_to(R)),'changed':changed,'visualAdded':added,'unresolvedPages':blocked})
(R/'docs/academy/cursos/premium-pdf-report.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
print(json.dumps({'pdfs':len(report),'changed':sum(x['changed'] for x in report),'visualsAdded':sum(len(x['visualAdded']) for x in report),'unresolved':sum(len(x['unresolvedPages']) for x in report)}))
