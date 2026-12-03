from pathlib import Path
from io import BytesIO
import json,html,fitz
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor,white
from reportlab.platypus import Paragraph,Table,TableStyle
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import ImageReader
R=Path(__file__).resolve().parents[2];D=R/'public/academia/sgi-2026';data=json.loads((D/'course.json').read_text());font=Path('/usr/share/fonts/truetype/dejavu');pdfmetrics.registerFont(TTFont('SGI',str(font/'DejaVuSans.ttf')));pdfmetrics.registerFont(TTFont('SGIB',str(font/'DejaVuSans-Bold.ttf')))
normal=ParagraphStyle('body',fontName='SGI',fontSize=11.5,leading=16.5,textColor=HexColor('#1b3d49'),alignment=4)
small=ParagraphStyle('small',fontName='SGI',fontSize=8.5,leading=11,textColor=HexColor('#4a6974'))
head=ParagraphStyle('head',fontName='SGIB',fontSize=21,leading=25,textColor=HexColor('#163d4b'))
logo=fitz.open(R/'public/assets/logo.svg').get_page_pixmap(0,matrix=fitz.Matrix(2,2));logo=ImageReader(BytesIO(logo.tobytes('png')))
raw=D/'_full-base.pdf';c=canvas.Canvas(str(raw),pagesize=(595.28,841.89));c.setTitle(data['title']+' - Manuscrito para revisão');svgs=[]
for i,p in enumerate(data['pages']):
 c.setFillColor(HexColor('#123541'));c.rect(0,788,596,54,fill=1,stroke=0);c.drawImage(logo,37,802,135,27,mask='auto');c.setFillColor(white);c.setFont('SGI',9);c.drawRightString(558,813,f'Módulo {p["module"]} | Manuscrito para revisão')
 title=Paragraph(html.escape(p['title']),head);_,h=title.wrap(521,70);assert h<=70;title.drawOn(c,37,759-h)
 visual=D/'assets'/p['image'];box=(37,165,558,395)
 if visual.suffix=='.svg':svgs.append((i,visual,box))
 else:
  image=ImageReader(str(visual));iw,ih=image.getSize();scale=min(521/iw,230/ih);dw,dh=iw*scale,ih*scale;c.drawImage(image,37+(521-dw)/2,447+(230-dh)/2,dw,dh,mask='auto')
 cap=Paragraph(html.escape(p['visual']),small);_,ch=cap.wrap(521,30);cap.drawOn(c,37,435-ch)
 content=p['body']
 para=Paragraph(html.escape(content).replace('\n','<br/>'),normal);_,bh=para.wrap(521,225);assert bh<=225,(p['number'],bh);para.drawOn(c,37,404-bh)
 if p.get('comparison'):
  t=p['comparison'];ts=ParagraphStyle('table',fontName='SGI',fontSize=8.5,leading=11,textColor=HexColor('#183d4b'))
  headers=['Tema','Anterior','2026','Classificação','Impacto na auditoria'];values=[t['theme'],t['before'],t['after'],t['classification'],t['impact']]
  table=Table([[Paragraph(html.escape(x),ts) for x in headers],[Paragraph(html.escape(x),ts) for x in values]],colWidths=[65,110,110,100,136])
  table.setStyle(TableStyle([('BACKGROUND',(0,0),(-1,0),HexColor('#deedf0')),('GRID',(0,0),(-1,-1),.4,HexColor('#acc6ce')),('VALIGN',(0,0),(-1,-1),'TOP'),('LEFTPADDING',(0,0),(-1,-1),5),('RIGHTPADDING',(0,0),(-1,-1),5)]));_,tableh=table.wrap(521,230)
  assert bh+tableh+8<=235,(p['number'],bh,tableh)
  table.drawOn(c,37,396-bh-tableh)
 c.setFillColor(HexColor('#edf5f6'));c.roundRect(37,77,521,88,8,fill=1,stroke=0);c.setFillColor(HexColor('#176d76'));c.setFont('SGIB',11);c.drawString(51,144,'Dica do auditor');tip=Paragraph(html.escape(p['tip']),normal);_,th=tip.wrap(491,55);assert th<=55;tip.drawOn(c,51,132-th)
 ref=Paragraph('Referência de apoio: '+html.escape(p['reference']),small);_,rh=ref.wrap(521,30);ref.drawOn(c,37,65-rh)
 c.setStrokeColor(HexColor('#ccdce2'));c.line(37,30,558,30);c.setFont('SGI',8);c.setFillColor(HexColor('#4a6974'));c.drawString(37,18,'Bomnegocioia | Edições finais 2026 pendentes de conferência');c.drawRightString(558,18,f'{i+1} / {len(data["pages"])}');c.showPage()
c.save();doc=fitz.open(raw)
for i,path,box in svgs:
 v=fitz.open(path);pdf=fitz.open('pdf',v.convert_to_pdf());doc[i].show_pdf_page(fitz.Rect(*box),pdf,overlay=False)
full=D/'curso-completo-revisao.pdf';doc.save(full,garbage=4,deflate=True);doc.close();raw.unlink()
doc=fitz.open(full)
for module in data['modules']:
 part=fitz.open();part.insert_pdf(doc,from_page=module['start']-1,to_page=module['end']-1);part.save(D/f'modulo{module["id"]}-revisao.pdf',garbage=4,deflate=True)
print('PDF de',len(doc),'páginas,',full.stat().st_size,'bytes')
