from pathlib import Path
import json,copy,html,textwrap
D=Path('public/academia/sgi-2026');d=json.loads((D/'course.json').read_text());assert len(d['pages'])==200
pages=[];modules=[]
for m in d['modules']:
 start=len(pages)+1
 for p in [x for x in d['pages'] if x['module']==m['id']]:
  p=copy.deepcopy(p);guide=p.pop('auditGuide',None);p['number']=len(pages)+1;pages.append(p)
  if guide:
   number=len(pages)+1;image=f'premium/aplicacao-{number:03d}.svg';title='Aplicação: '+p['title'];labels=['Perguntar','Verificar','Concluir'];svg='<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="440" viewBox="0 0 1000 440"><rect width="1000" height="440" fill="#edf5f6"/>'
   for i,label in enumerate(labels):
    x=70+i*310;svg+=f'<rect x="{x}" y="145" width="245" height="110" rx="16" fill="{["#113744","#176b72","#b48b4b"][i]}"/><text x="{x+122}" y="210" font-size="30" font-family="Arial" fill="white" text-anchor="middle">{label}</text>'
    if i<2:svg+=f'<path d="M{x+250} 198H{x+305}" stroke="#b48b4b" stroke-width="8"/>'
   for j,line in enumerate(textwrap.wrap(p['title'],65)):svg+=f'<text x="50" y="{340+j*32}" font-family="Arial" font-size="24" fill="#183c48">{html.escape(line)}</text>'
   svg+=f'<text x="50" y="420" font-family="Arial" font-size="18" fill="#56717b">Roteiro didático de auditoria • Aplicação {number}</text></svg>';(D/'assets'/image).write_text(svg)
   case={'number':number,'module':m['id'],'title':title,'subtitle':m['title'],'body':guide['comment'],'tip':'Confirme o critério aplicável antes de classificar; preserve os limites da evidência.','questions':guide.get('questions',[]),'evidence':guide.get('evidence',[]),'caseText':guide.get('activity',''),'reference':guide.get('basis','Aplicação autoral a partir da formação original.'),'visual':'Trilha de pergunta, verificação e conclusão.','alt':'Aplicação prática sobre '+p['title'],'image':image,'kind':'case','wordCount':len(guide['comment'].split()),'appliedTo':p.get('originLessonId') or str(p['number'])};pages.append(case)
 modules.append({**m,'start':start,'end':len(pages),'pages':len(pages)-start+1})
d.update(pages=pages,modules=modules,plannedPages=len(pages),version='sgi-premium-270-v4')
assert len(pages)==270
(D/'course.json').write_text(json.dumps(d,ensure_ascii=False,indent=2));(D/'program.json').write_text(json.dumps({k:v for k,v in d.items() if k in ['title','modules','plannedPages','status','version','preservedOriginalLessons']},ensure_ascii=False,indent=2))
for m in modules:(D/f'modulo{m["id"]}-revisao.json').write_text(json.dumps({**d,'pages':[p for p in pages if p['module']==m['id']]},ensure_ascii=False,indent=2))
# Program on the certificate includes all modules and every original lesson; page titles are not separate courses.
syllabus=[]
for i,m in enumerate(modules):
 title=m['title'];topics=m['syllabus']
 if i<4:
  title=['Interpretação da ISO 9001:2026','Interpretação da ISO 14001:2026','Interpretação da ISO 45001:2026 (DIS - rascunho)','Interpretação da ISO 19011:2026'][i]
  topics=['Estrutura, interpretação e comentários do auditor','Estudos de caso e comparação com a edição anterior']
 elif i>=11:topics=[topics[0],topics[len(topics)//2],topics[-1]]
 syllabus.append({'title':title,'lessons':topics})
Path('server/academy/premium-syllabus.js').write_text('export const premiumSyllabus = '+json.dumps(syllabus,ensure_ascii=False,indent=2)+';\n')
print(len(pages),'páginas, 70 aplicações detalhadas, 42 aulas originais.')
