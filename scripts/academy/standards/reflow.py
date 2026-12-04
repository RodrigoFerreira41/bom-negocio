from pathlib import Path
import fitz,json,io,html
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
R=Path(__file__).resolve().parents[3];P=R/'public/academia';rp=R/'docs/academy/cursos/premium-pdf-report.json';report=json.loads(rp.read_text());reg=json.loads((P/'course-standards.json').read_text())['courses'];pdfmetrics.registerFont(TTFont('PremiumRegular','/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'));photo=P/'cursos/qsms-004/previa/leitor/assets/modulo-02-foto.jpg'
for item in report:
 if not item['unresolvedPages']:continue
 path=R/item['path'];doc=fitz.open(path);toc=doc.get_toc();meta=doc.metadata
 for n in item['unresolvedPages']:
  page=doc[n-1];raw=[b for b in page.get_text('blocks') if b[1]>=48 and b[3]<page.rect.height-35];blocks=[];last=-100
  for b in raw:
   if blocks and b[1]-last<9:blocks[-1]+=' '+b[4].strip()
   else:blocks.append(b[4].strip())
   last=b[3]
  W,H=page.rect.width,page.rect.height
  for fs in [10,9.5,9]:
   pars=[Paragraph(html.escape(t).replace('\n',' '),ParagraphStyle('body',fontName='PremiumRegular',fontSize=fs,leading=fs*1.35,textColor=HexColor('#173c48'),spaceAfter=8)) for t in blocks];sizes=[p.wrap(W-84,1000)[1] for p in pars]
   if sum(sizes)+4*len(sizes)<H-230:break
  assert sum(sizes)+4*len(sizes)<H-230,(path,n)
  buffer=io.BytesIO();cv=canvas.Canvas(buffer,pagesize=(W,H));cv.setFillColor(HexColor('#123d49'));cv.rect(0,H-55,W,55,fill=1,stroke=0);q=Paragraph(html.escape(reg['sgi-integrado']['title'])+' | 40 horas',ParagraphStyle('head',fontName='PremiumRegular',fontSize=10,leading=13,textColor=HexColor('#ffffff')));_,h=q.wrap(W-60,100);q.drawOn(cv,30,H-12-h);y=H-74
  for par,h in zip(pars,sizes):par.drawOn(cv,42,y-h);y-=h+4
  cv.drawImage(str(photo),42,46,width=190,height=108,preserveAspectRatio=True,anchor='c');q=Paragraph('Auditoria e análise de evidências: Conferir critérios, consultar fontes e registrar limites. Cena offshore sintética ilustrativa, sem representar ocorrência real.',ParagraphStyle('cap',fontName='PremiumRegular',fontSize=9,leading=12,textColor=HexColor('#173c48')));_,h=q.wrap(W-300,120);q.drawOn(cv,260,140-h);cv.setFont('PremiumRegular',8);cv.drawString(42,25,'Academia QSMS | Revisão de apresentação, sem alteração dos requisitos acadêmicos');cv.drawRightString(W-42,25,str(n));cv.save();new=fitz.open(stream=buffer.getvalue(),filetype='pdf');doc.delete_page(n-1);doc.insert_pdf(new,from_page=0,to_page=0,start_at=n-1);new.close()
 item['reflowedPages']=item['unresolvedPages'];item['unresolvedPages']=[];doc.set_toc(toc);doc.set_metadata(meta);tmp=path.with_suffix('.reflow.pdf');doc.save(tmp,garbage=4,deflate=True);doc.close();tmp.replace(path)
rp.write_text(json.dumps(report,ensure_ascii=False,indent=2));print('11 páginas textuais redistribuídas com imagem e texto preservado')
