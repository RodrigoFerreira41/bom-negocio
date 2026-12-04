from pathlib import Path
import json,html,csv,hashlib,shutil,io,textwrap,re
from content import MODULES,CASES
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import ImageReader
from PIL import Image
def picture(path):
 im=Image.open(path).convert("RGB");im.thumbnail((1200,800));buffer=io.BytesIO();im.save(buffer,format="JPEG",quality=78,optimize=True);buffer.seek(0);return ImageReader(buffer)
R=Path(__file__).resolve().parents[3];O=R/'public/academia/cursos/qsms-014/previa/leitor';A=O/'assets';A.mkdir(parents=True,exist_ok=True);E=html.escape
ID='qsms-014';ED='pareto-2026-01';TITLE='Diagrama de Pareto'
STAGES=['Delimitar medida e categorias','Ordenar e reconciliar','Calcular participação e acumulado','Representar e ler o Pareto','Definir investigação e acompanhamento']
TASKS=['Defina pergunta, unidade, período, categorias e regra. Distingua ocorrência e unidade afetada.','Ordene os valores, preserve o vínculo com os rótulos e declare como resolveu empates.','Calcule participação e acumulado com precisão interna. Identifique a primeira categoria que atinge 80%.','Leia barras e linha com escalas declaradas. Compare com a tabela e apresente o alcance real.','Justifique o foco de investigação, uma ressalva de gravidade e um critério de acompanhamento.']
SOURCES=[{'institution':'ASQ','title':'Pareto Chart','url':'https://asq.org/quality-resources/pareto','consulted':'2026-12-04','read':'Consulta ao procedimento de categorias, medida, ordenação, participação e acumulado. Exemplos, tabelas e cálculos próprios.','scope':'Referência metodológica; frequência não comprova causalidade, risco ou eficácia.'}]
PAGES=[]
for c in CASES:
 ordered=[x[1] for x in c['sorted']];total=c['total'];acc=0;rows=[];cut=None
 for i,(cat,v) in enumerate(ordered):
  acc+=v;rows.append(f'{cat}: {v} | {100*v/total:.1f}% | Acumulado {100*acc/total:.1f}%')
  if cut is None and acc/total>=.8:cut=i+1
 for st in range(5):
  n=len(PAGES)+1;m=c['module'];concept=MODULES[m-1][2][st]
  if st==0:blocks=[('Conceito para aplicar',concept),('Dossiê fictício e origem',c['context']),('Valores de entrada',c['record']),('Base do total',c['effect']),('Sua atividade',TASKS[st])]
  elif st==1:blocks=[('Conceito para aplicar',concept),('Valores ordenados','; '.join(f'{cat}: {v}' for cat,v in ordered)+'.'),('Reconciliação',f'A soma dos cinco subtotais é {total}. A ordem preserva o vínculo com as categorias. Empates mantêm a ordem original.'),('Limite da medida','São ocorrências classificadas, sem denominadores por grupo, custo ou gravidade. Não calcular taxas por equipe com estes dados.'),('Sua atividade',TASKS[st])]
  elif st==2:blocks=[('Conceito para aplicar',concept),('Participação e acumulado','; '.join(rows)+'.'),('Fórmula e precisão','Participação = subtotal / total x 100. Acumulado = soma dos subtotais até a categoria / total x 100. Arredondamento somente para exibição.'),('Limiar de exercício',f'As primeiras {cut} categorias atingem ou ultrapassam 80% das ocorrências. O corte não elimina a análise das demais.'),('Sua atividade',TASKS[st])]
  elif st==3:blocks=[('Conceito para aplicar',concept),('Leitura do gráfico',f'Escala esquerda: Ocorrências, de zero a {total}. Direita: Percentual acumulado, de zero a 100. Último ponto em 100%.'),('Concentração observada',f'A primeira categoria, {ordered[0][0]}, tem {ordered[0][1]} ocorrências, equivalentes a {100*ordered[0][1]/total:.1f}% do total.'),('Limite de inferência','A ordem não comprova mecanismo, culpa, risco ou estabilidade. As barras e a linha respondem a perguntas diferentes; preserve a tabela equivalente.'),('Sua atividade',TASKS[st])]
  else:blocks=[('Conceito para aplicar',concept),('Foco de investigação',f'Examinar registros de {ordered[0][0]} para delimitar efeitos e condições. Maior contagem não confirma uma causa nem autoriza mudança operacional.'),('Gravidade e lacunas','Não há avaliação de gravidade, custo, exposição por grupo ou causalidade no dossiê. Condições críticas precisam de avaliação competente independentemente da posição.'),('Acompanhamento','Definir condição-alvo, responsável, prazo e fonte. Comparar resultado com critério e exposição compatíveis; ausência de atividade não demonstra eficácia.'),('Sua atividade',TASKS[st])]
  PAGES.append(dict(number=n,module=m,case=c['id'],stage=st,title=c['title']+' - '+STAGES[st],blocks=blocks,effect=c['effect'],diagram='assets/estudo-%03d.svg'%n))
# Draw primitives share data between SVG and vector PDF. Hypotheses are never labelled confirmed without evidence.
def wrap(s,width=41):return textwrap.wrap(s,width,break_long_words=False) or ['']
def primitives(p):
 c=CASES[p['case']-1];st=p['stage'];d=[]
 def line(x,y,x2,y2):d.append(('line',x,y,x2,y2))
 def text(x,y,s,bold=False):d.append(('text',x,y,s,bold))
 def box(x,y,w,h):d.append(('rect',x,y,w,h))
 text(7,12,'PA-'+str(c['id']).zfill(2)+' | Etapa '+str(st+1)+' | Dados fictícios',True)
 ordered=[x[1] for x in c['sorted']];total=c['total']
 if st in [0,1,2]:
  rows=list(zip(c['categories'],c['counts'])) if st==0 else ordered;acc=0
  text(8,29,'Categoria',True);text(295,29,'n',True);text(350,29,'Parcela %',True);text(437,29,'Acum. %',True)
  for i,(cat,v) in enumerate(rows):
   y=45+i*20;acc+=v;text(8,y,cat);text(295,y,str(v));text(350,y,f'{100*v/total:.1f}');text(437,y,f'{100*acc/total:.1f}')
  text(8,158,'Total: '+str(total)+' ocorrências | '+('Entrada original' if st==0 else 'Ordem decrescente; empates: Ordem original'))
 elif st==3:
  left=35;right=466;top=29;bottom=133;h=bottom-top;line(left,top,left,bottom);line(left,bottom,right,bottom);line(right,top,right,bottom)
  text(7,27,'n',True);text(470,27,'100%',True);text(7,137,'0');text(470,137,'0%');text(6,42,str(total));acc=0;prev=None
  for i,(cat,v) in enumerate(ordered):
   x=58+i*80;bh=h*v/total;box(x,bottom-bh,38,bh);text(x,bottom-bh-4,str(v));text(x,146,'C'+str(i+1));acc+=v;point=(x+19,bottom-h*acc/total)
   if prev:line(*prev,*point)
   text(point[0]-8,point[1]-5,f'{100*acc/total:.0f}%');prev=point
  text(8,165,'Barras: Ocorrências | Linha: % acumulado | C1-C5: Ordem da tabela')
 else:
  rows=[('Triagem',ordered[0][0]+' | '+str(ordered[0][1])+' ocorrências'),('Investigar','Fonte, mecanismo, contraprova e limites'),('Acompanhar','Critério, exposição e resultado; sem nota oficial')]
  for i,(label,value) in enumerate(rows):
   y=30+i*40;box(6,y,499,36);text(12,y+14,label,True);text(120,y+14,value)
 return d
def svg(p):
 out=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 170" role="img" aria-label="'+E(p['title'])+'"><rect width="512" height="170" fill="#f0f6f6"/>']
 for item in primitives(p):
  kind,*v=item
  if kind=='line':x,y,x2,y2=v;out.append(f'<line x1="{x}" y1="{y}" x2="{x2}" y2="{y2}" stroke="#145f6a" stroke-width="1.4"/>')
  elif kind=='rect':x,y,w,h=v;out.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="white" stroke="#97b1b7"/>')
  else:x,y,t,b=v;out.append(f'<text x="{x}" y="{y}" font-family="sans-serif" font-size="7.5" font-weight="{700 if b else 400}" fill="#173c48">{E(t)}</text>')
 return ''.join(out)+'</svg>'
for p in PAGES:(O/p['diagram']).write_text(svg(p))
# HTML takes the proven reader UI, keeping IDs; only actual lesson content and topic-specific copy change.
old=R/'public/academia/cursos/qsms-004/previa/leitor';(O/'curso.css').write_text((old/'curso.css').read_text()+'\nselect{max-width:100%}pre{white-space:pre-wrap;overflow-wrap:anywhere}\n')
htmlold=(old/'index.html').read_text();cut=htmlold.index('<article ');last=htmlold.rindex('</article>')+len('</article>');prefix=htmlold[:cut];suffix=htmlold[last:]
for a,b in [('HAZID offshore','Diagrama de Pareto'),('HAZID','Diagrama de Pareto'),('qsms-004','qsms-014'),('QSMS-004','QSMS-014'),('duas páginas de referências','uma página de referências'),('hazid-2026-01',ED),('154 páginas','153 páginas'),('154_paginas','153_paginas'),('hazid-visual-02-154','pareto-01-153')]:prefix=prefix.replace(a,b);suffix=suffix.replace(a,b)
prefix=prefix.replace('prática de identificação de perigos.','prática de ordenação de categorias, cálculo acumulado e interpretação de Pareto.').replace('Registre escopo e fontes, cenários, barreiras, prioridades e recomendações com responsável e prazo.','Registre evento, fatos, relações, fontes, lacunas e ações com responsáveis e critérios de eficácia.').replace('Identificação estruturada de perigos, interfaces e decisões.','Definições, coleta, frequências, estratos e interpretação.').replace('Revisão visual 02 · Uma imagem distinta em cada estudo · Fotografias offshore e diagramas específicos.','Edição de estudo · 150 estudos com diagramas próprios · Casos inteiramente fictícios.')
a=prefix.index('<nav aria-label="Sumário">');b=prefix.index('</nav>',a)+6
nav='<nav aria-label="Sumário"><ol>'+''.join(f'<li><a href="#a{m*15+1}">{E(t)}</a></li>' for m,(t,_,_) in enumerate(MODULES))+'</ol></nav>';prefix=prefix[:a]+nav+prefix[b:]
prefix=re.sub(r'Público:.*?</p>','Público: Profissionais de QSMS, operação, manutenção e logística. Objetivo: Construir e interpretar um Pareto, com categorias, total, participação, acumulado e limites.</p>',prefix,count=1)
# Remove the inherited references: the new course has its own technical sources.
a=suffix.index('<section id="referencias">');b=suffix.index('</section>',a)+10
refs='<section id="referencias"><h2>Referências e limites</h2><p>Texto, casos e diagramas autorais. Todos os dados são fictícios. Modelos didáticos não autorizam mudanças em operação; mapas propostos dependem de validação. Carga horária padronizada: 8 horas. Vídeos e aprofundamentos são complementares.</p><ol>'+''.join('<li><a href="'+s['url']+'">'+E(s['institution']+' - '+s['title'])+'</a>. Consulta: '+s['consulted']+'. '+E(s['read'])+'</li>' for s in SOURCES)+'</ol><p><a href="assets/creditos.json">Origem das imagens e diagramas</a></p></section>';suffix=suffix[:a]+refs+suffix[b:]
photos=[1,2,5,6,7,3,9,4,8,10];articles=[]
CAPTIONS=[m[0]+': Contexto offshore para aplicação didática.' for m in MODULES]
for p in PAGES:
 n=p['number'];m=p['module'];photo=''
 if (n-1)%15==0:photo=f'<figure><img src="/academia/cursos/qsms-004/previa/leitor/assets/modulo-{photos[m-1]:02d}-foto.jpg" alt="{E(CAPTIONS[m-1])}"><figcaption>{E(CAPTIONS[m-1])} Ilustração sintética do acervo aprovado, sem relação com ocorrência real.</figcaption></figure>'
 articles.append(f'<article id="a{n}" tabindex="-1"'+(' hidden' if n>1 else '')+f'><p class="tag">Módulo {m} · Caso {p["case"]:02d} · Estudo {n}/150</p><h2>{E(p["title"])}</h2>'+photo+f'<figure><img src="{p["diagram"]}" alt="{E(p["title"])}"><figcaption>Diagrama autoral deste estudo. Contagens fictícias. Coleta e critérios precisam de validação.</figcaption></figure>'+''.join('<section><h3>'+E(h)+'</h3><p>'+E(t)+'</p></section>' for h,t in p['blocks'])+'</article>')
suffix=re.sub(r'<section class="callout"><h2>Vídeo complementar</h2>.*?</section>',lambda m:'<section class="callout"><h2>Vídeo complementar</h2><p>The 7 QC Tools Overview, inglês, ano não confirmado. Visão introdutória das ferramentas da qualidade, incluindo Pareto. Metadados e vínculo institucional consultados; reprodução integral, legendas e incorporação ainda não validadas. Vídeo externo complementar, sem substituir a apostila ou a verificação por evidências. Reprodução e legendas dependem do YouTube.</p><button id="load-video" type="button">Carregar player do YouTube</button><div id="video"></div><p><a href="https://www.youtube.com/watch?v=pD7MVIXugnQ" target="_blank" rel="noopener">Assistir no YouTube</a> · <a href="https://www.gembaacademy.com/school-of-lean/the-seven-quality-control-tools-course/7qc-overview">Instituição de referência</a></p></section>',suffix,count=1,flags=re.S)
(O/'index.html').write_text(prefix+''.join(articles)+suffix)
# Editable version exposes every study for writing/printing, without suggesting local notes are official grades.
editable=prefix+''.join(a.replace(' hidden','') for a in articles)+refs+'<p>Versão editável de estudo. Anotações não geram nota ou certificado. Use Salvar como ou imprimir para preservar sua cópia.</p></main></body></html>'
editable=re.sub(r'<footer>.*?</footer>','',editable,flags=re.S);editable=re.sub(r'<script.*?</script>','',editable,flags=re.S);editable=editable.replace('<main>','<main contenteditable="true">',1);(O/'apostila-editavel.html').write_text(editable)
js=(old/'leitor.js').read_text().replace('qsms-004','qsms-014').replace('hazid-2026-01',ED).replace('HAZID','Diagrama de Pareto').replace('xyANahuhGs0','pD7MVIXugnQ').replace('HSE: Health and safety risk assessment and management','Folha de Verificação - Gemba Academy');js=js.replace("import('/academia/thematic-study.js')","Promise.reject(new Error('Edição somente de leitura'))"); (O/'leitor.js').write_text(js)
# New references and module activity data are recoverable independently of the builder.
source={'id':ID,'edition':ED,'title':TITLE,'modules':[{'id':i+1,'title':t,'objective':o} for i,(t,o,_) in enumerate(MODULES)],'pages':PAGES,'cases':CASES,'sources':SOURCES};(O/'conteudo-fonte.json').write_text(json.dumps(source,ensure_ascii=False,indent=2))
(O/'edicao.json').write_text(json.dumps({'id':ID,'edition':ED,'status':'reading-preview','originalScheduledDate':'2026-12-15','referenceDate':'2026-12-04','modules':10,'studyPages':150,'pdfPhysicalPages':153,'cases':30,'hoursValidated':False,'hours':8,'hoursProposed':8,'hoursDistributionProposed':{'reading':3,'activities':2,'workshop':2,'assessment':1},'academicConfiguration':'not configured; reading only','enrollmentEnabled':False,'assessmentEnabled':False,'practiceOfficialEnabled':False,'paymentsEnabled':False,'certificateEnabled':False,'certificateOptionalFeeCents':3000,'generatedVideosRequired':False,'youtubeCatalog':'youtube.json','substantiveEditorialReview':'pending independent review; repeated context and instructions are not new content'},ensure_ascii=False,indent=2))
# PDF vector diagrams, stable bookmarks and physical page numbering.
for name,file in [('Regular','DejaVuSans.ttf'),('Bold','DejaVuSans-Bold.ttf')]:pdfmetrics.registerFont(TTFont(name,'/usr/share/fonts/truetype/dejavu/'+file))
styles={k:ParagraphStyle(k,fontName=f,fontSize=s,leading=l,textColor=HexColor('#173c48'),alignment=4 if k=='body' else 0) for k,f,s,l in [('body','Regular',9.5,13.2),('title','Bold',18,23),('h','Bold',10,14),('small','Regular',8,11)]}
cv=canvas.Canvas(str(O/'apostila.pdf'),pagesize=(595.28,841.89));cv.setTitle(TITLE+' - '+ID);cv.setAuthor('Academia QSMS - Bom Negócio IA')
def para(t,y,k='body',x=42,w=511):
 q=Paragraph(t,styles[k]);_,h=q.wrap(w,900);q.drawOn(cv,x,y-h);return y-h-7

def frame(label,num):
 cv.setFillColor(HexColor('#123d49'));cv.rect(0,790,596,52,fill=1,stroke=0);cv.setFillColor(HexColor('#ffffff'));cv.setFont('Bold',13);cv.drawString(42,810,'bomnegócioia | Academia QSMS');cv.setFillColor(HexColor('#9b7739'));cv.setFont('Regular',8);cv.drawString(42,773,label);cv.drawString(42,28,ID+' | '+ED+' | Casos fictícios');cv.drawRightString(553,28,str(num));cv.linkRect('', 'toc',(42,790,553,842),relative=0,thickness=0)
frame('FREQUÊNCIA, ACUMULADO E PRIORIDADE',1);y=para('Diagrama de Pareto',735,'title');y=para('Ordenação, concentração e decisão fundamentada',y,'title');img=R/'public/academia/cursos/qsms-004/previa/leitor/assets/capa-offshore.jpg';cv.drawImage(picture(img),42,380,width=511,height=260,preserveAspectRatio=True,anchor='c',mask='auto');y=para('Da contagem à prioridade de investigação',350,'h');y=para('Dez módulos, trinta casos fictícios e cento e cinquenta estudos. Texto e diagramas autorais, atividades e modelos editáveis. Modalidade on-line. Carga horária: 8 horas.',y);y=para('Prévia de estudo. Conteúdo gratuito. Certificado opcional futuro de R$ 30,00 após requisitos e pagamento confirmado. Esta apostila não representa aprovação ou emissão de certificado.',y);para('Imagem sintética ilustrativa do acervo aprovado. Data de referência: 04/12/2026. Data original prevista: 15/12/2026.',y,'small');cv.showPage()
frame('SUMÁRIO NAVEGÁVEL',2);cv.bookmarkPage('toc');cv.addOutlineEntry('Sumário','toc',0);y=para('Percurso por competências',735,'title')
for m,(t,o,_) in enumerate(MODULES):y=para(f'<link href="#m{m+1}">{m+1}. {E(t)}</link>',y,'h');y=para(E(o)+f' Estudos {m*15+1} a {m*15+15}.',y,'small')
assert y>75,y;para('A contagem física não substitui revisão de substância. Repetições de contexto ou instruções não são contabilizadas como conteúdo novo. Os casos se desenvolvem em cinco perspectivas e podem ser retomados no leitor.',y,'small');cv.showPage()
minimum=999
for p in PAGES:
 n=p['number'];m=p['module'];frame(f'MÓDULO {m} | CASO {p["case"]:02d} | ESTUDO {n}/150',n+2);cv.bookmarkPage('p'+str(n))
 if (n-1)%15==0:cv.bookmarkPage('m'+str(m));cv.addOutlineEntry(str(m)+'. '+MODULES[m-1][0],'m'+str(m),0)
 y=para(E(p['title']),744,'title');diagram_top=y;cv.setFillColor(HexColor('#edf5f5'));cv.rect(42,y-170,511,170,fill=1,stroke=0)
 for typ,*v in primitives(p):
  cv.setStrokeColor(HexColor('#7d9ba3'));cv.setFillColor(HexColor('#173c48'))
  if typ=='line':x,y1,x2,y2=v;cv.line(42+x,diagram_top-y1,42+x2,diagram_top-y2)
  elif typ=='rect':x,y1,w,h=v;cv.rect(42+x,diagram_top-y1-h,w,h,fill=0,stroke=1)
  else:x,y1,t,b=v;cv.setFont('Bold' if b else 'Regular',7.5);cv.drawString(42+x,diagram_top-y1,t)
 y-=181
 if (n-1)%15==0:
  image=R/f'public/academia/cursos/qsms-004/previa/leitor/assets/modulo-{photos[m-1]:02d}-foto.jpg';cv.drawImage(picture(image),42,y-105,width=511,height=105,preserveAspectRatio=True,anchor='c',mask='auto');y-=113; y=para(E(CAPTIONS[m-1])+' Ilustração sintética.',y,'small')
 for h,t in p['blocks']:y=para(E(h),y,'h');y=para(E(t),y)
 minimum=min(minimum,y);assert y>52,(n,y)
 cv.showPage()
frame('REFERÊNCIAS, AUTORIA E LIMITES',153);y=para('Referências técnicas',735,'title')
for item in SOURCES:y=para(E(item['institution']+' - '+item['title']),y,'h');y=para(E(item['url']),y,'small');y=para(E(item['read']+' Consulta: '+item['consulted']+'. '+item['scope']),y)
y=para('As situações são fictícias e não representam pessoas, empresas, unidades ou ocorrências reais. As explicações foram redigidas para exercícios de raciocínio e não são instruções operacionais. Fontes técnicas não foram reproduzidas integralmente; diagramas e modelos são autorais.',y);y=para('Vídeos complementares pertencem aos seus autores e são acessados pelo player oficial do YouTube. Não integram a autoria da apostila e não substituem avaliações. Disponibilidade e legendas podem variar.',y);para('A edição ainda depende de revisão substantiva independente, validação da distribuição de 8 horas e testes completos de produção antes de qualquer declaração de conclusão comercial.',y);para('Vídeo complementar: Gemba Academy, inglês, ano não confirmado. Apoio introdutório às ferramentas da qualidade, sem cobertura aprofundada de Pareto. <link href="https://www.youtube.com/watch?v=pD7MVIXugnQ">Assistir no YouTube</link>. Legendas e incorporação pendentes de validação.',y-65,'small');cv.save()
credits={'imageOccurrences':10,'imageModuleCaptions':CAPTIONS,'diagrams':'150 diagramas vetoriais autorais gerados a partir dos dados de cada estudo. Contagens e fórmulas autorais, com dados fictícios e critérios declarados.','photographs':[{'path':f'/academia/cursos/qsms-004/previa/leitor/assets/modulo-{i:02d}-foto.jpg','origin':'Acervo sintético aprovado da Academia; reuso entre cursos.'} for i in photos],'synthetic':True};(A/'creditos.json').write_text(json.dumps(credits,ensure_ascii=False,indent=2))
print(json.dumps({'studies':len(PAGES),'cases':len(CASES),'pdfPages':153,'minimumBodyY':minimum,'sourceWords':sum(len(t.split()) for p in PAGES for _,t in p['blocks']),'substantiveReview':'pending'},ensure_ascii=False))
