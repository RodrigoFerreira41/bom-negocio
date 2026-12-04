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
R=Path(__file__).resolve().parents[3];O=R/'public/academia/cursos/qsms-011/previa/leitor';A=O/'assets';A.mkdir(parents=True,exist_ok=True);E=html.escape
ID='qsms-011';ED='checksheet-2026-01';TITLE='Folha de Verificação (Check Sheet)'
STAGES=['Definir evento e unidade','Construir a folha de coleta','Conferir frequências e estratos','Calcular proporção e taxa','Interpretar limites e acompanhar']
TASKS=[
'Defina o evento, a unidade examinada e a regra para múltiplas marcações. Explicite período, fonte e dados ausentes. Não confunda uma tarefa concluída com uma frequência observada.',
'Organize as três categorias por dois turnos. Reconcilie células, totais de linha e total geral. Defina o identificador necessário para não contar uma mesma unidade como várias unidades distintas.',
'Compare as frequências por categoria e turno. Identifique o que a contagem descreve e quais denominadores seriam necessários para comparar desempenho entre os grupos.',
'Calcule a porcentagem de unidades afetadas e as ocorrências por cem unidades. Escreva numerador e denominador de cada medida e explique por que os resultados podem ser diferentes.',
'Apresente conclusão limitada ao ciclo fictício, uma pergunta de investigação e um plano de acompanhamento. Preserve fonte, critério e exposição em comparações futuras.'
]
SOURCES=[{'institution':'ASQ - Estados Unidos','title':'Check Sheet','url':'https://asq.org/quality-resources/check-sheet','consulted':'2026-12-04','read':'Consulta à finalidade da folha de coleta e à necessidade de definir observação, período e categorias. Modelos e casos autorais.','scope':'Referência técnica, sem reprodução de formulário protegido ou criação de obrigação legal.'},{'institution':'ASQ - Estados Unidos','title':'Stratification','url':'https://asq.org/quality-resources/stratification','consulted':'2026-12-04','read':'Consulta à separação de grupos e ao planejamento de informações de origem. Exemplos e cálculos próprios.','scope':'Referência metodológica; diferença entre grupos não comprova causalidade.'}]

PAGES=[]
for c in CASES:
 for st in range(5):
  n=len(PAGES)+1;m=c['module'];concept=MODULES[m-1][2][st]
  pct=lambda x:format(x,'.1f').replace('.',',')
  if st==0:blocks=[('Conceito para aplicar',concept),('Dossiê inteiramente fictício',c['context']),('Objeto de registro',c['unit']+' - '+c['event']+'. A regra permite mais de uma categoria por unidade.'),('Fonte e período',c['record']+' Dois turnos do mesmo ciclo didático.'),('Sua atividade',TASKS[st])]
  elif st==1:blocks=[('Conceito para aplicar',concept),('Categorias e totais',c['record']),('Regra de estratificação','No exemplo, cada total de categoria foi dividido entre os turnos A e B. Essa distribuição é fictícia; não é medição de uma equipe real.'),('Reconciliação','Somar os três totais de categoria produz '+str(c['total'])+' ocorrências. A quantidade de unidades distintas afetadas é '+str(c['affected'])+', fornecida separadamente no dossiê.'),('Sua atividade',TASKS[st])]
  elif st==2:blocks=[('Conceito para aplicar',concept),('Distribuição observada',c['record']),('Interpretação possível','As barras mostram número de ocorrências por categoria no mesmo ciclo. A maior barra indica maior contagem nessa classificação, sem demonstrar gravidade ou causa.'),('Limite da comparação','Não foram fornecidos denominadores separados por turno. Portanto, não calcular taxas por turno nem concluir que um turno teve pior desempenho.'),('Sua atividade',TASKS[st])]
  elif st==3:blocks=[('Conceito para aplicar',concept),('Dados para cálculo',str(c['n'])+' unidades examinadas; '+str(c['affected'])+' unidades distintas afetadas; '+str(c['total'])+' ocorrências somadas.'),('Proporção de unidades afetadas',str(c['affected'])+'/'+str(c['n'])+' x 100 = '+pct(100*c['affected']/c['n'])+'% das unidades observadas.'),('Taxa de ocorrências',str(c['total'])+'/'+str(c['n'])+' x 100 = '+pct(100*c['total']/c['n'])+' ocorrências por cem unidades. Não é porcentagem de unidades afetadas.'),('Sua atividade',TASKS[st])]
  else:blocks=[('Conceito para aplicar',concept),('Conclusão de alcance limitado',c['effect']+' Dados referentes apenas ao ciclo e à regra fictícios, sem prova de causa ou de eficácia.'),('Próxima pergunta','Que condições e diferenças de exposição poderiam explicar a distribuição? Identificar fonte e diligência antes de escolher uma explicação.'),('Acompanhamento',c['efficacy']),('Sua atividade',TASKS[st])]
  PAGES.append(dict(number=n,module=m,case=c['id'],stage=st,title=c['title']+' - '+STAGES[st],blocks=blocks,effect=c['effect'],diagram='assets/estudo-%03d.svg'%n))
# Draw primitives share data between SVG and vector PDF. Hypotheses are never labelled confirmed without evidence.
def wrap(s,width=41):return textwrap.wrap(s,width,break_long_words=False) or ['']
def primitives(p):
 c=CASES[p['case']-1];st=p['stage'];d=[]
 def line(x,y,x2,y2):d.append(('line',x,y,x2,y2))
 def text(x,y,s,bold=False):d.append(('text',x,y,s,bold))
 def box(x,y,w,h):d.append(('rect',x,y,w,h))
 def label(x,y,s,width=76,maxlines=2):
  for j,t in enumerate(wrap(s,width)[:maxlines]):text(x,y+j*11,t)
 text(7,13,'FV-'+str(c['id']).zfill(2)+' | '+c['title'],True)
 if st==0:
  for i,(k,v) in enumerate([('Unidade',c['unit']),('Evento',c['event']),('Contexto',c['where'])]):
   y=26+i*41;box(6,y,499,39);text(12,y+13,k,True);label(102,y+13,v,76,2)
  text(7,163,'Dados fictícios. Ocorrências e unidades afetadas são contagens diferentes.')
 elif st==1:
  text(10,34,'Categoria',True);text(300,34,'Turno A',True);text(370,34,'Turno B',True);text(451,34,'Total',True)
  for i,(cat,v) in enumerate(zip(c['categories'],c['counts'])):
   y=42+i*31;box(6,y,499,29);label(12,y+12,cat,50,2);text(316,y+16,str((v+1)//2));text(386,y+16,str(v//2));text(465,y+16,str(v))
  text(10,150,'Total de ocorrências: '+str(c['total'])+' | Unidades distintas afetadas: '+str(c['affected']),True)
  text(10,165,'Fonte fictícia FV-'+str(c['id']).zfill(2)+'; denominadores por turno não fornecidos.')
 elif st==2:
  text(7,34,'Ocorrências por categoria | n | Um ciclo fictício',True)
  scale=max(c['counts'])
  for i,(cat,v) in enumerate(zip(c['categories'],c['counts'])):
   y=45+i*33;label(8,y+13,cat,29,2);box(177,y,270*v/scale,22);text(462,y+14,str(v))
  text(7,161,'Fonte FV-'+str(c['id']).zfill(2)+'. Escala comum a este gráfico; sem inferência de causa.')
 elif st==3:
  rows=[('Unidades afetadas',str(c['affected'])+'/'+str(c['n'])+' x 100',format(100*c['affected']/c['n'],'.1f').replace('.',',')+'%'),('Ocorrências por 100',str(c['total'])+'/'+str(c['n'])+' x 100',format(100*c['total']/c['n'],'.1f').replace('.',',')+' por 100')]
  for i,(k,formula,value) in enumerate(rows):
   y=35+i*54;box(6,y,499,50);text(12,y+16,k,True);text(190,y+16,formula);text(360,y+16,value,True)
  text(7,159,'Numeradores diferentes. Fonte fictícia FV-'+str(c['id']).zfill(2)+'. Sem denominador zero.')
 elif st==4:
  for i,(k,v) in enumerate([('Registro',c['record']),('Limite',c['counter']),('Próximo passo',c['action'])]):
   y=25+i*45;box(6,y,499,43);text(12,y+12,k,True);label(102,y+12,v,78,3)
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
for a,b in [('HAZID offshore','Folha de Verificação (Check Sheet)'),('HAZID','Folha de Verificação (Check Sheet)'),('qsms-004','qsms-011'),('QSMS-004','QSMS-011'),('duas páginas de referências','uma página de referências'),('hazid-2026-01',ED),('154 páginas','153 páginas'),('154_paginas','153_paginas'),('hazid-visual-02-154','checksheet-01-153')]:prefix=prefix.replace(a,b);suffix=suffix.replace(a,b)
prefix=prefix.replace('prática de identificação de perigos.','prática de mapeamento de processos e interfaces.').replace('Registre escopo e fontes, cenários, barreiras, prioridades e recomendações com responsável e prazo.','Registre evento, fatos, relações, fontes, lacunas e ações com responsáveis e critérios de eficácia.').replace('Identificação estruturada de perigos, interfaces e decisões.','Definições, coleta, frequências, estratos e interpretação.').replace('Revisão visual 02 · Uma imagem distinta em cada estudo · Fotografias offshore e diagramas específicos.','Edição de estudo · 150 estudos com diagramas próprios · Casos inteiramente fictícios.')
a=prefix.index('<nav aria-label="Sumário">');b=prefix.index('</nav>',a)+6
nav='<nav aria-label="Sumário"><ol>'+''.join(f'<li><a href="#a{m*15+1}">{E(t)}</a></li>' for m,(t,_,_) in enumerate(MODULES))+'</ol></nav>';prefix=prefix[:a]+nav+prefix[b:]
prefix=re.sub(r'Público:.*?</p>','Público: Profissionais de QSMS, operação, manutenção e logística. Objetivo: Construir e interpretar uma folha de verificação, distinguindo ocorrências, unidades afetadas e exposição.</p>',prefix,count=1)
# Remove the inherited references: the new course has its own technical sources.
a=suffix.index('<section id="referencias">');b=suffix.index('</section>',a)+10
refs='<section id="referencias"><h2>Referências e limites</h2><p>Texto, casos e diagramas autorais. Todos os dados são fictícios. Modelos didáticos não autorizam mudanças em operação; mapas propostos dependem de validação. Carga horária padronizada: 8 horas. Vídeos e aprofundamentos são complementares.</p><ol>'+''.join('<li><a href="'+s['url']+'">'+E(s['institution']+' - '+s['title'])+'</a>. Consulta: '+s['consulted']+'. '+E(s['read'])+'</li>' for s in SOURCES)+'</ol><p><a href="assets/creditos.json">Origem das imagens e diagramas</a></p></section>';suffix=suffix[:a]+refs+suffix[b:]
photos=[1,2,5,6,7,3,9,4,8,10];articles=[]
CAPTIONS=[m[0]+': Contexto offshore para aplicação didática.' for m in MODULES]
for p in PAGES:
 n=p['number'];m=p['module'];photo=''
 if (n-1)%15==0:photo=f'<figure><img src="/academia/cursos/qsms-004/previa/leitor/assets/modulo-{photos[m-1]:02d}-foto.jpg" alt="{E(CAPTIONS[m-1])}"><figcaption>{E(CAPTIONS[m-1])} Ilustração sintética do acervo aprovado, sem relação com ocorrência real.</figcaption></figure>'
 articles.append(f'<article id="a{n}" tabindex="-1"'+(' hidden' if n>1 else '')+f'><p class="tag">Módulo {m} · Caso {p["case"]:02d} · Estudo {n}/150</p><h2>{E(p["title"])}</h2>'+photo+f'<figure><img src="{p["diagram"]}" alt="{E(p["title"])}"><figcaption>Diagrama autoral deste estudo. Contagens fictícias. Coleta e critérios precisam de validação.</figcaption></figure>'+''.join('<section><h3>'+E(h)+'</h3><p>'+E(t)+'</p></section>' for h,t in p['blocks'])+'</article>')
suffix=re.sub(r'<section class="callout"><h2>Vídeo complementar</h2>.*?</section>',lambda m:'<section class="callout"><h2>Vídeo complementar</h2><p>The 7 QC Tools Overview, inglês, ano não confirmado. Visão introdutória das ferramentas da qualidade e da folha de verificação. Metadados e vínculo institucional consultados; reprodução integral, legendas e incorporação ainda não validadas. Vídeo externo complementar, sem substituir a apostila ou a verificação por evidências. Reprodução e legendas dependem do YouTube.</p><button id="load-video" type="button">Carregar player do YouTube</button><div id="video"></div><p><a href="https://www.youtube.com/watch?v=pD7MVIXugnQ" target="_blank" rel="noopener">Assistir no YouTube</a> · <a href="https://www.gembaacademy.com/school-of-lean/the-seven-quality-control-tools-course/7qc-overview">Instituição de referência</a></p></section>',suffix,count=1,flags=re.S)
(O/'index.html').write_text(prefix+''.join(articles)+suffix)
# Editable version exposes every study for writing/printing, without suggesting local notes are official grades.
editable=prefix+''.join(a.replace(' hidden','') for a in articles)+refs+'<p>Versão editável de estudo. Anotações não geram nota ou certificado. Use Salvar como ou imprimir para preservar sua cópia.</p></main></body></html>'
editable=re.sub(r'<footer>.*?</footer>','',editable,flags=re.S);editable=re.sub(r'<script.*?</script>','',editable,flags=re.S);editable=editable.replace('<main>','<main contenteditable="true">',1);(O/'apostila-editavel.html').write_text(editable)
js=(old/'leitor.js').read_text().replace('qsms-004','qsms-011').replace('hazid-2026-01',ED).replace('HAZID','Folha de Verificação (Check Sheet)').replace('xyANahuhGs0','pD7MVIXugnQ').replace('HSE: Health and safety risk assessment and management','Folha de Verificação - Gemba Academy');js=js.replace("import('/academia/thematic-study.js')","Promise.reject(new Error('Edição somente de leitura'))"); (O/'leitor.js').write_text(js)
# New references and module activity data are recoverable independently of the builder.
source={'id':ID,'edition':ED,'title':TITLE,'modules':[{'id':i+1,'title':t,'objective':o} for i,(t,o,_) in enumerate(MODULES)],'pages':PAGES,'cases':CASES,'sources':SOURCES};(O/'conteudo-fonte.json').write_text(json.dumps(source,ensure_ascii=False,indent=2))
(O/'edicao.json').write_text(json.dumps({'id':ID,'edition':ED,'status':'reading-preview','originalScheduledDate':'2026-12-12','referenceDate':'2026-12-04','modules':10,'studyPages':150,'pdfPhysicalPages':153,'cases':30,'hoursValidated':False,'hours':8,'hoursProposed':8,'hoursDistributionProposed':{'reading':3,'activities':2,'workshop':2,'assessment':1},'academicConfiguration':'not configured; reading only','enrollmentEnabled':False,'assessmentEnabled':False,'practiceOfficialEnabled':False,'paymentsEnabled':False,'certificateEnabled':False,'certificateOptionalFeeCents':3000,'generatedVideosRequired':False,'youtubeCatalog':'youtube.json','substantiveEditorialReview':'pending independent review; repeated context and instructions are not new content'},ensure_ascii=False,indent=2))
# PDF vector diagrams, stable bookmarks and physical page numbering.
for name,file in [('Regular','DejaVuSans.ttf'),('Bold','DejaVuSans-Bold.ttf')]:pdfmetrics.registerFont(TTFont(name,'/usr/share/fonts/truetype/dejavu/'+file))
styles={k:ParagraphStyle(k,fontName=f,fontSize=s,leading=l,textColor=HexColor('#173c48'),alignment=4 if k=='body' else 0) for k,f,s,l in [('body','Regular',9.5,13.2),('title','Bold',18,23),('h','Bold',10,14),('small','Regular',8,11)]}
cv=canvas.Canvas(str(O/'apostila.pdf'),pagesize=(595.28,841.89));cv.setTitle(TITLE+' - '+ID);cv.setAuthor('Academia QSMS - Bom Negócio IA')
def para(t,y,k='body',x=42,w=511):
 q=Paragraph(t,styles[k]);_,h=q.wrap(w,900);q.drawOn(cv,x,y-h);return y-h-7

def frame(label,num):
 cv.setFillColor(HexColor('#123d49'));cv.rect(0,790,596,52,fill=1,stroke=0);cv.setFillColor(HexColor('#ffffff'));cv.setFont('Bold',13);cv.drawString(42,810,'bomnegócioia | Academia QSMS');cv.setFillColor(HexColor('#9b7739'));cv.setFont('Regular',8);cv.drawString(42,773,label);cv.drawString(42,28,ID+' | '+ED+' | Casos fictícios');cv.drawRightString(553,28,str(num));cv.linkRect('', 'toc',(42,790,553,842),relative=0,thickness=0)
frame('COLETA, CONTAGEM E INTERPRETAÇÃO',1);y=para('Folha de Verificação (Check Sheet)',735,'title');y=para('Coleta estruturada e interpretação de dados',y,'title');img=R/'public/academia/cursos/qsms-004/previa/leitor/assets/capa-offshore.jpg';cv.drawImage(picture(img),42,380,width=511,height=260,preserveAspectRatio=True,anchor='c',mask='auto');y=para('Do registro à conclusão fundamentada',350,'h');y=para('Dez módulos, trinta casos fictícios e cento e cinquenta estudos. Texto e diagramas autorais, atividades e modelos editáveis. Modalidade on-line. Carga horária: 8 horas.',y);y=para('Prévia de estudo. Conteúdo gratuito. Certificado opcional futuro de R$ 30,00 após requisitos e pagamento confirmado. Esta apostila não representa aprovação ou emissão de certificado.',y);para('Imagem sintética ilustrativa do acervo aprovado. Data de referência: 04/12/2026. Data original prevista: 12/12/2026.',y,'small');cv.showPage()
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
y=para('As situações são fictícias e não representam pessoas, empresas, unidades ou ocorrências reais. As explicações foram redigidas para exercícios de raciocínio e não são instruções operacionais. Fontes técnicas não foram reproduzidas integralmente; diagramas e modelos são autorais.',y);y=para('Vídeos complementares pertencem aos seus autores e são acessados pelo player oficial do YouTube. Não integram a autoria da apostila e não substituem avaliações. Disponibilidade e legendas podem variar.',y);para('A edição ainda depende de revisão substantiva independente, validação da distribuição de 8 horas e testes completos de produção antes de qualquer declaração de conclusão comercial.',y);para('Vídeo complementar: Gemba Academy, inglês, ano não confirmado. Apoio à construção de mapas de processo. <link href="https://www.youtube.com/watch?v=pD7MVIXugnQ">Assistir no YouTube</link>. Legendas e incorporação pendentes de validação.',y-65,'small');cv.save()
credits={'imageOccurrences':10,'imageModuleCaptions':CAPTIONS,'diagrams':'150 diagramas vetoriais autorais gerados a partir dos dados de cada estudo. Contagens e fórmulas autorais, com dados fictícios e critérios declarados.','photographs':[{'path':f'/academia/cursos/qsms-004/previa/leitor/assets/modulo-{i:02d}-foto.jpg','origin':'Acervo sintético aprovado da Academia; reuso entre cursos.'} for i in photos],'synthetic':True};(A/'creditos.json').write_text(json.dumps(credits,ensure_ascii=False,indent=2))
print(json.dumps({'studies':len(PAGES),'cases':len(CASES),'pdfPages':153,'minimumBodyY':minimum,'sourceWords':sum(len(t.split()) for p in PAGES for _,t in p['blocks']),'substantiveReview':'pending'},ensure_ascii=False))
