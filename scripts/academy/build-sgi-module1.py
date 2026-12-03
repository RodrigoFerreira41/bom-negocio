from pathlib import Path
from io import BytesIO
import json,html,fitz
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor,white
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import ImageReader
root=Path(__file__).resolve().parents[2];out=root/'public/academia/sgi-2026';data=json.loads((out/'modulo1.json').read_text())
font=Path('/usr/share/fonts/truetype/dejavu');pdfmetrics.registerFont(TTFont('SGI',str(font/'DejaVuSans.ttf')));pdfmetrics.registerFont(TTFont('SGI-Bold',str(font/'DejaVuSans-Bold.ttf')))
body=ParagraphStyle('body',fontName='SGI',fontSize=12.5,leading=18.5,alignment=4,textColor=HexColor('#1c3e4a'))
small=ParagraphStyle('small',fontName='SGI',fontSize=8.8,leading=12,textColor=HexColor('#486a76'))
title=ParagraphStyle('title',fontName='SGI-Bold',fontSize=23,leading=28,textColor=HexColor('#173e4c'))
logo=fitz.open(root/'public/assets/logo.svg').get_page_pixmap(0,matrix=fitz.Matrix(2,2));logo=ImageReader(BytesIO(logo.tobytes('png')))
c=canvas.Canvas(str(out/'modulo1.pdf'),pagesize=(595.28,841.89));c.setTitle('Auditor Interno de SGI - Módulo 1: Contexto e referências')
for page in data['pages']:
 c.setFillColor(HexColor('#123541'));c.rect(0,788,596,54,fill=1,stroke=0);c.drawImage(logo,37,801,135,28,mask='auto');c.setFillColor(white);c.setFont('SGI',9);c.drawRightString(558,812,'Módulo 1 | Contexto e referências')
 p=Paragraph(html.escape(page['title']),title);_,h=p.wrap(521,65);p.drawOn(c,37,759-h)
 c.setFont('SGI',10);c.setFillColor(HexColor('#176d76'));c.drawString(37,746-h,page['subtitle'])
 image_path=out/'assets'/page['image']
 if image_path.suffix=='.svg':pic=fitz.open(image_path).get_page_pixmap(0,matrix=fitz.Matrix(1,1));im=ImageReader(BytesIO(pic.tobytes('jpeg',jpg_quality=82)))
 else:im=ImageReader(str(image_path))
 iw,ih=im.getSize();scale=min(521/iw,255/ih);dw,dh=iw*scale,ih*scale;c.drawImage(im,37+(521-dw)/2,433+(255-dh)/2,dw,dh,mask='auto')
 p=Paragraph(html.escape(page['visual'])+(' Cena ilustrativa gerada.' if image_path.suffix=='.jpg' else ''),small);_,h=p.wrap(521,30);p.drawOn(c,37,421-h)
 p=Paragraph(html.escape(page['body']),body);_,h=p.wrap(521,200);assert h<=187,(page['number'],h);p.drawOn(c,37,383-h)
 c.setFillColor(HexColor('#edf5f6'));c.roundRect(37,92,521,92,8,fill=1,stroke=0);c.setFillColor(HexColor('#176d76'));c.setFont('SGI-Bold',11);c.drawString(51,162,'Dica do auditor')
 p=Paragraph(html.escape(page['tip']),body);_,h=p.wrap(492,62);assert h<=62;p.drawOn(c,51,149-h)
 p=Paragraph('Referência de apoio: '+html.escape(page['reference']),small);_,h=p.wrap(521,40);assert h<=40;p.drawOn(c,37,79-h)
 c.setStrokeColor(HexColor('#cadce2'));c.line(37,32,558,32);c.setFont('SGI',8);c.setFillColor(HexColor('#3c616f'));c.drawString(37,19,'Bom Negócio IA | Conteúdo autoral para avaliação');c.drawRightString(558,19,f'{page["number"]} / 8');c.showPage()
c.save();print('PDF gerado:',out/'modulo1.pdf')
