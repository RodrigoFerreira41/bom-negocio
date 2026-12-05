from pathlib import Path
from io import BytesIO
import json,html,fitz
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor,white
from reportlab.platypus import Paragraph,Table,TableStyle
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_JUSTIFY
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import ImageReader
R=Path(__file__).resolve().parents[2];D=R/'public/academia/sgi-2026';data=json.loads((D/'course.json').read_text());F=Path('/usr/share/fonts/truetype/dejavu')
for name,file in [('Body','DejaVuSans.ttf'),('Bold','DejaVuSans-Bold.ttf'),('Display','DejaVuSerif.ttf')]:pdfmetrics.registerFont(TTFont(name,str(F/file)))
navy=HexColor('#113744');teal=HexColor('#176b72');gold=HexColor('#b48b4b');ink=HexColor('#213d47');muted=HexColor('#54717b');paper=HexColor('#fbfcfa')
styles={'body':ParagraphStyle('b',fontName='Body',fontSize=11.3,leading=16.8,alignment=TA_JUSTIFY,textColor=ink),'head':ParagraphStyle('h',fontName='Display',fontSize=22,leading=27,textColor=navy),'small':ParagraphStyle('s',fontName='Body',fontSize=8.4,leading=11,textColor=muted),'tip':ParagraphStyle('tip',fontName='Body',fontSize=10.3,leading=15,textColor=ink),'cover':ParagraphStyle('cover',fontName='Body',fontSize=11.5,leading=17.5,textColor=white,alignment=TA_JUSTIFY),'table':ParagraphStyle('t',fontName='Body',fontSize=9,leading=12,textColor=ink)}
logo=fitz.open(R/'public/assets/logo.svg');logoPic=ImageReader(BytesIO(logo.get_page_pixmap(0,matrix=fitz.Matrix(2,2)).tobytes('png')))
raw=D/'_premium-base.pdf';c=canvas.Canvas(str(raw),pagesize=(595.28,841.89));c.setTitle('Auditor Interno de SGI - Edição Premium para revisão');c.setAuthor('Bomnegocioia');vectors=[];bounds=[]
def para(value,x,y,w,style='body'):
 p=Paragraph(html.escape(str(value)).replace('\n','<br/>'),styles[style]);_,h=p.wrap(w,800);p.drawOn(c,x,y-h);return y-h
def label(value,x,y):c.setFillColor(teal);c.setFont('Bold',9);c.drawString(x,y,value.upper());return y-10
for i,p in enumerate(data['pages']):
 c.setFillColor(paper);c.rect(0,0,596,842,fill=1,stroke=0)
 if p.get('cover'):
  c.drawImage(str(D/'assets'/p['image']),0,418,595.28,396.85,preserveAspectRatio=True,anchor='c');c.setFillColor(navy);c.rect(0,0,596,418,fill=1,stroke=0);c.setFillColor(white);c.roundRect(28,781,190,40,5,fill=1,stroke=0);c.drawImage(logoPic,40,789,165,31,mask='auto');c.setFillColor(gold);c.setFont('Bold',10);c.drawString(34,386,f'FORMAÇÃO SGI  /  MÓDULO {p["module"]:02d}');c.setFont('Display',32);c.setFillColor(white);c.drawString(32,341,['ISO 9001:2026','ISO 14001:2026','ISO 45001:2026','ISO 19011:2026'][p['module']-1]);c.setFont('Display',20);c.drawString(34,308,'Interpretação e prática de auditoria');c.setFont('Bold',10);c.setFillColor(HexColor('#bdd0d5'));c.drawString(34,287,'AUDITOR INTERNO DE SISTEMAS DE GESTÃO INTEGRADOS')
  if p['module']==3:c.setFont('Bold',10);c.setFillColor(gold);c.drawString(34,269,'DIS - RASCUNHO. BASE PUBLICADA: ISO 45001:2018')
  para(p['body'],34,246,527,'cover');c.setFillColor(gold);c.setFont('Bold',9);c.drawString(34,110,'DICA DO AUDITOR');para(p['tip'],34,96,527,'cover');c.setFillColor(HexColor('#bdd0d5'));c.setFont('Body',7.5);c.drawString(34,31,'Fotografia ilustrativa gerada para o treinamento. Roteiro autoral em revisão.');c.drawRightString(562,16,f'{i+1:03d} / {len(data["pages"]):03d}');c.showPage();continue
 c.setFillColor(navy);c.rect(0,833,596,9,fill=1,stroke=0);c.drawImage(logoPic,32,787,157,31,mask='auto');c.setFont('Bold',8);c.setFillColor(muted);c.drawRightString(563,803,f'ACADEMIA DO SGI  |  MÓDULO {p["module"]:02d}');c.setStrokeColor(gold);c.setLineWidth(.8);c.line(32,776,563,776)
 if any(m['start']==p['number'] for m in data['modules']):
  c.bookmarkPage('module-'+str(p['module']));c.addOutlineEntry(data['modules'][p['module']-1]['title'],'module-'+str(p['module']),0,False)
 y=para(p['title'],32,755,531,'head');assert y>=680,(i,p['title'],y)
 c.setFont('Body',8.5);c.setFillColor(teal);c.drawString(33,y-15,p['subtitle'][:101])
 applied=bool(p.get('questions'));imgH=85 if p['module']>=28 else (70 if p.get('questionIds') else (125 if applied else 183));top=654;box=(32,841.89-top,563,841.89-(top-imgH));image=D/'assets'/p['image']
 if image.suffix=='.svg':vectors.append((i,image,box))
 else:c.drawImage(str(image),32,top-imgH,531,imgH,preserveAspectRatio=True,anchor='c')
 y=para(p['visual'],32,top-imgH-8,531,'small')-16
 if p.get('originLessonId'):y=label('Leitura original completa · '+p['originLessonId'],32,y)-3
 elif applied:y=label('Comentário do auditor',32,y)-3
 y=para(p['body'],32,y,531)-13
 if p.get('questionIds'):
  for qid in p['questionIds']:
   q=data['quiz'][qid];y=para(str(qid+1)+'. '+q['q'],32,y,531,'tip')-4
   for oi,option in enumerate(q['options']):y=para(chr(65+oi)+') '+option,42,y,521,'tip')-2
   y=para('Comentário: '+q['why'],42,y,521,'small')-9
 if p.get('comparison'):
  t=p['comparison'];headers=['Tema','Edição anterior','Nova edição','Classificação','Efeito na auditoria'];vals=[t['theme'],t['before'],t['after'],t['classification'],t['impact']]
  table=Table([[Paragraph(html.escape(x),styles['table']) for x in row] for row in [headers,vals]],colWidths=[66,110,116,99,140]);table.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),HexColor('#e2eef0')),('GRID',(0,0),(-1,-1),.4,HexColor('#b9cfd4')),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),6),('RIGHTPADDING',(0,0),(-1,-1),6)]));_,h=table.wrap(531,400);table.drawOn(c,32,y-h);y-=h+12
 if p.get('caseText'):y=label('Estudo de caso / Aplicação',32,y)-3;y=para(p['caseText'],32,y,531)-12
 if p.get('auditQuestion'):y=label('Pergunta ao auditor',32,y)-3;y=para(p['auditQuestion'],32,y,531)-10
 if p.get('questions'):
  y=label('Perguntas para a trilha de auditoria',32,y)-4
  for j,q in enumerate(p['questions'],1):y=para(f'{j}. {q}',32,y,531)-7
 if p.get('evidence'):y=label('Evidências a procurar',32,y)-3;y=para(' / '.join(p['evidence']),32,y,531)-10
 assert y>=145,(p['number'],p['title'],'conteúdo abaixo do limite',y)
 c.setFillColor(HexColor('#eaf2f3'));c.roundRect(32,66,531,73,8,fill=1,stroke=0);c.setFillColor(gold);c.rect(32,66,4,73,fill=1,stroke=0);c.setFont('Bold',9);c.setFillColor(teal);c.drawString(47,121,'DICA DO AUDITOR');end=para(p['tip'],47,111,500,'tip');assert end>=73
 para('Base de estudo: '+p['reference'],32,56,531,'small');c.setFont('Body',7.5);c.setFillColor(muted);c.drawString(32,16,'ACADEMIA DO SGI  /  MATERIAL AUTORAL - REVISÃO NORMATIVA PENDENTE');c.drawRightString(563,16,f'{i+1:03d} / {len(data["pages"]):03d}');bounds.append((p['number'],round(y,2)));c.showPage()
c.save();doc=fitz.open(raw)
for i,path,box in vectors:
 v=fitz.open(path);pdf=fitz.open('pdf',v.convert_to_pdf());doc[i].show_pdf_page(fitz.Rect(*box),pdf,overlay=True)
full=D/'curso-completo-revisao.pdf';doc.save(full,garbage=4,deflate=True);doc.close();raw.unlink();doc=fitz.open(full)
for m in data['modules']:
 part=fitz.open();part.insert_pdf(doc,from_page=m['start']-1,to_page=m['end']-1);part.save(D/f'modulo{m["id"]}-revisao.pdf',garbage=4,deflate=True)
print('Premium:',len(doc),'páginas,',full.stat().st_size,'bytes; menor posição de conteúdo',min(v for _,v in bounds))
