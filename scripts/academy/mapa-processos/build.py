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
R=Path(__file__).resolve().parents[3];O=R/'public/academia/cursos/qsms-009/previa/leitor';A=O/'assets';A.mkdir(parents=True,exist_ok=True);E=html.escape
ID='qsms-009';ED='mapa-processos-2026-01';TITLE='Mapa de Processos'
STAGES=['Definir fronteiras e SIPOC','Desenhar papéis e sequência','Explicitar critérios e decisões','Medir execução e espera','Planejar melhoria e governança']
TASKS=[
'Complete o SIPOC do cenário: Origem, entrada, transformação, saída e destinatário. Defina início, término e um requisito de aceite. Indique o que ainda precisa de confirmação.',
'Distribua as quatro atividades entre os três papéis do dossiê. Descreva cada transferência com entrega, destinatário e confirmação. Não atribua aprovação real ao modelo didático.',
'Formule o critério de aceite da entrada e os caminhos Sim e Não. Registre devolução, exceção e responsável funcional. Aponte a fonte que deve validar a regra proposta.',
'Calcule o tempo total e a parcela de espera a partir dos dados fictícios. Defina unidade, fronteira, fonte e um indicador de equilíbrio. Explique por que uma observação não representa toda a população.',
'Proponha uma melhoria ligada ao problema do caso. Registre versão, responsável funcional, condição de teste, critério de implantação e resultado esperado. Separe estado atual e futuro ainda não medido.'
]
SOURCES=[{'institution':'ISO/TC 176 - Suíça','title':'The process approach in ISO 9001:2015 - guia histórico N1289','url':'https://www.iso.org/files/live/sites/isoorg/files/archive/pdf/en/iso9001-2015-process-appr.pdf','consulted':'2026-12-04','read':'Consulta metodológica sobre entradas, resultados e interfaces. Não comprova vigência normativa em 2026. Textos do curso autorais.','scope':'Referência histórica, sem reprodução da norma ou nova obrigação legal.'},{'institution':'ASQ - Estados Unidos','title':'SIPOC+CM Diagram','url':'https://asq.org/quality-resources/sipoc','consulted':'2026-12-04','read':'Consulta à finalidade e aos elementos do SIPOC. Exemplos, modelos e casos próprios.','scope':'Referência técnica; não implica contratação ou licença de reprodução.'},{'institution':'Lean Enterprise Institute - Estados Unidos','title':'Value Stream Mapping','url':'https://www.lean.org/lexicon-terms/value-stream-mapping/','consulted':'2026-12-04','read':'Consulta introdutória à distinção entre mapas atuais e futuros e fluxos de informação e materiais.','scope':'Aprofundamento metodológico, sem equivalência entre todo fluxograma e mapa de fluxo de valor.'}]

PAGES=[]
for c in CASES:
 for st in range(5):
  n=len(PAGES)+1;m=c['module'];concept=MODULES[m-1][2][st]
  if st==0:blocks=[('Conceito para aplicar',concept),('Dossiê fictício',c['context']),('Fronteira a definir','Início proposto: Recebimento de '+c['input'].lower()+'. Término proposto: Aceitação de '+c['output'].lower()+'. Validar ambos com os envolvidos.'),('Questão de interface',c['comparison']),('Sua atividade',TASKS[st])]
  elif st==1:blocks=[('Conceito para aplicar',concept),('Papéis do cenário','Origem: '+c['supplier']+'. Coordenação: Responsável pelo processo. Destinatário: '+c['customer']+'. Alçadas ainda precisam de validação.'),('Sequência proposta','Receber e identificar, conferir critérios, preparar entrega, confirmar recebimento. As transferências precisam de evidência de aceite.'),('Ponto observado',c['effect']),('Sua atividade',TASKS[st])]
  elif st==2:blocks=[('Conceito para aplicar',concept),('Restrição a considerar',c['constraint']),('Decisão proposta','A entrada atende aos critérios acordados? Se Sim, prosseguir conforme autoridade definida. Se Não, devolver com motivo e destino. Não aceitar por silêncio.'),('Limite',c['counter']),('Sua atividade',TASKS[st])]
  elif st==3:blocks=[('Conceito para aplicar',concept),('Dados fictícios',c['record']),('Exemplo calculado',str(c['active'])+' + '+str(c['wait'])+' = '+str(c['active']+c['wait'])+' min totais. Espera: '+str(c['wait'])+'/'+str(c['active']+c['wait'])+' x 100 = '+format(100*c['wait']/(c['active']+c['wait']),'.1f')+'%. Fonte: Registro MP-'+str(c['id']).zfill(2)+'.'),('Limite da medição','Uma demanda isolada não comprova tendência, estabilidade nem ganho após intervenção. Não confundir min com horas ou porcentagem com quantidade de pedidos.'),('Sua atividade',TASKS[st])]
  else:blocks=[('Conceito para aplicar',concept),('Melhoria proposta',c['action']+'. Proposta documental, não intervenção operacional aprovada.'),('Condição de acompanhamento',c['efficacy']),('Registro de governança','Identificar dono do processo, edição do mapa, aprovador autorizado, critério de implantação e resultado. Manter pendentes dados ausentes e riscos de mudança.'),('Sua atividade',TASKS[st])]
  PAGES.append(dict(number=n,module=m,case=c['id'],stage=st,title=c['title']+' - '+STAGES[st],blocks=blocks,effect=c['effect'],diagram='assets/estudo-%03d.svg'%n))
# Draw primitives share data between SVG and vector PDF. Hypotheses are never labelled confirmed without evidence.
def wrap(s,width=41):return textwrap.wrap(s,width,break_long_words=False) or ['']
def primitives(p):
 c=CASES[p['case']-1];st=p['stage'];d=[]
 def line(x,y,x2,y2):d.append(('line',x,y,x2,y2))
 def text(x,y,s,bold=False):d.append(('text',x,y,s,bold))
 def box(x,y,w,h):d.append(('rect',x,y,w,h))
 def arrow(x,y,x2,y2):
  line(x,y,x2,y2)
  if x2>x:line(x2-4,y2-3,x2,y2);line(x2-4,y2+3,x2,y2)
  elif y2>y:line(x2-3,y2-4,x2,y2);line(x2+3,y2-4,x2,y2)
 def label(x,y,s,width=17,maxlines=4):
  for j,t in enumerate(wrap(s,width)[:maxlines]):text(x,y+j*11,t)
 text(7,13,'Caso '+str(c['id']).zfill(2)+' | '+c['process'],True)
 if st==0:
  for i,(k,v) in enumerate([('Fornecedor',c['supplier']),('Entrada',c['input']),('Processo',c['process']),('Saída',c['output']),('Cliente',c['customer'])]):
   x=6+i*101;box(x,36,92,104);text(x+5,52,k,True);label(x+5,70,v)
   if i<4:arrow(x+92,92,x+101,92)
  text(7,158,'SIPOC didático: Critérios das interfaces precisam ser acordados, não presumidos.')
 elif st==1:
  for i,role in enumerate(c['roles']):
   y=26+i*44;box(6,y,499,44);label(11,y+13,role,18,2)
  for i,(x,y,activity) in enumerate([(127,31,c['steps'][0]),(246,75,c['steps'][1]),(365,75,c['steps'][2]),(365,119,c['steps'][3])]):
   box(x,y,111,32);label(x+5,y+12,activity,21,2)
  arrow(238,47,245,91);arrow(357,91,364,91);arrow(420,107,420,119)
  text(7,166,'Raias por papel. Sequência proposta para validação, sem atribuir alçadas reais.')
 elif st==2:
  box(7,36,130,55);label(13,53,'Receber '+c['input'].lower(),24,3)
  box(179,36,155,55);label(185,53,'Entrada atende ao critério?',28,3);arrow(137,63,179,63)
  box(376,36,128,55);label(383,53,'Preparar '+c['output'].lower(),23,3);text(342,56,'Sim');arrow(334,63,376,63)
  box(179,116,325,34);text(185,130,'Não: Devolver com motivo e destinatário definido.');text(185,142,'Critério proposto; confirmar fonte e autoridade.');arrow(256,91,256,116)
 elif st==3:
  total=c['active']+c['wait'];text(7,35,'Tempo por demanda fictícia | min | Fonte: MP-'+str(c['id']).zfill(2),True)
  for i,(k,v) in enumerate([('Execução',c['active']),('Espera',c['wait']),('Total',total)]):
   y=48+i*29;text(8,y+14,k);box(85,y,350*v/total,20);text(445,y+14,str(v)+' min')
  text(7,151,'Espera / total = '+format(100*c['wait']/total,'.1f')+'%. Uma observação; não é média ou capacidade.')
 elif st==4:
  for i,(k,v) in enumerate([('Atual observado',c['effect']),('Futuro proposto',c['action']),('Aceite a validar','Responsável, fonte, prazo, implantação e indicador de resultado.')]):
   y=25+i*45;box(6,y,499,43);text(12,y+12,k,True);label(128,y+12,v,70,3)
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
for a,b in [('HAZID offshore','Mapa de Processos'),('HAZID','Mapa de Processos'),('qsms-004','qsms-009'),('QSMS-004','QSMS-009'),('duas páginas de referências','uma página de referências'),('hazid-2026-01',ED),('154 páginas','153 páginas'),('154_paginas','153_paginas'),('hazid-visual-02-154','mapa-processos-01-153')]:prefix=prefix.replace(a,b);suffix=suffix.replace(a,b)
prefix=prefix.replace('prática de identificação de perigos.','prática de mapeamento de processos e interfaces.').replace('Registre escopo e fontes, cenários, barreiras, prioridades e recomendações com responsável e prazo.','Registre evento, fatos, relações, fontes, lacunas e ações com responsáveis e critérios de eficácia.').replace('Identificação estruturada de perigos, interfaces e decisões.','Fronteiras, SIPOC, fluxos, papéis, controles e indicadores.').replace('Revisão visual 02 · Uma imagem distinta em cada estudo · Fotografias offshore e diagramas específicos.','Edição de estudo · 150 estudos com diagramas próprios · Casos inteiramente fictícios.')
a=prefix.index('<nav aria-label="Sumário">');b=prefix.index('</nav>',a)+6
nav='<nav aria-label="Sumário"><ol>'+''.join(f'<li><a href="#a{m*15+1}">{E(t)}</a></li>' for m,(t,_,_) in enumerate(MODULES))+'</ol></nav>';prefix=prefix[:a]+nav+prefix[b:]
prefix=re.sub(r'Público:.*?</p>','Público: Profissionais de QSMS, operação, manutenção e logística. Objetivo: Elaborar um mapa de processos com interfaces, critérios de aceite, responsáveis e indicadores rastreáveis.</p>',prefix,count=1)
# Remove the inherited references: the new course has its own technical sources.
a=suffix.index('<section id="referencias">');b=suffix.index('</section>',a)+10
refs='<section id="referencias"><h2>Referências e limites</h2><p>Texto, casos e diagramas autorais. Todos os dados são fictícios. Modelos didáticos não autorizam mudanças em operação; mapas propostos dependem de validação. Carga horária padronizada: 8 horas. Vídeos e aprofundamentos são complementares.</p><ol>'+''.join('<li><a href="'+s['url']+'">'+E(s['institution']+' - '+s['title'])+'</a>. Consulta: '+s['consulted']+'. '+E(s['read'])+'</li>' for s in SOURCES)+'</ol><p><a href="assets/creditos.json">Origem das imagens e diagramas</a></p></section>';suffix=suffix[:a]+refs+suffix[b:]
photos=[1,2,5,6,7,3,9,4,8,10];articles=[]
CAPTIONS=[m[0]+': Contexto offshore para aplicação didática.' for m in MODULES]
for p in PAGES:
 n=p['number'];m=p['module'];photo=''
 if (n-1)%15==0:photo=f'<figure><img src="/academia/cursos/qsms-004/previa/leitor/assets/modulo-{photos[m-1]:02d}-foto.jpg" alt="{E(CAPTIONS[m-1])}"><figcaption>{E(CAPTIONS[m-1])} Ilustração sintética do acervo aprovado, sem relação com ocorrência real.</figcaption></figure>'
 articles.append(f'<article id="a{n}" tabindex="-1"'+(' hidden' if n>1 else '')+f'><p class="tag">Módulo {m} · Caso {p["case"]:02d} · Estudo {n}/150</p><h2>{E(p["title"])}</h2>'+photo+f'<figure><img src="{p["diagram"]}" alt="{E(p["title"])}"><figcaption>Diagrama autoral deste estudo. Fluxos propostos precisam de validação; dados e medições são fictícios.</figcaption></figure>'+''.join('<section><h3>'+E(h)+'</h3><p>'+E(t)+'</p></section>' for h,t in p['blocks'])+'</article>')
suffix=re.sub(r'<section class="callout"><h2>Vídeo complementar</h2>.*?</section>',lambda m:'<section class="callout"><h2>Vídeo complementar</h2><p>Process mapping tutorial: How to build better workflows with Lucidchart, inglês, ano não confirmado. Apoio à representação de processos e decisões. Metadados e vínculo institucional consultados; reprodução integral, legendas e incorporação ainda não validadas. Vídeo externo complementar, sem substituir a apostila ou a verificação por evidências. Reprodução e legendas dependem do YouTube.</p><button id="load-video" type="button">Carregar player do YouTube</button><div id="video"></div><p><a href="https://www.youtube.com/watch?v=IWzDlKSfN00" target="_blank" rel="noopener">Assistir no YouTube</a> · <a href="https://lucid.co/diagram/process-map/tutorial">Instituição de referência</a></p></section>',suffix,count=1,flags=re.S)
(O/'index.html').write_text(prefix+''.join(articles)+suffix)
# Editable version exposes every study for writing/printing, without suggesting local notes are official grades.
editable=prefix+''.join(a.replace(' hidden','') for a in articles)+refs+'<p>Versão editável de estudo. Anotações não geram nota ou certificado. Use Salvar como ou imprimir para preservar sua cópia.</p></main></body></html>'
editable=re.sub(r'<footer>.*?</footer>','',editable,flags=re.S);editable=re.sub(r'<script.*?</script>','',editable,flags=re.S);editable=editable.replace('<main>','<main contenteditable="true">',1);(O/'apostila-editavel.html').write_text(editable)
js=(old/'leitor.js').read_text().replace('qsms-004','qsms-009').replace('hazid-2026-01',ED).replace('HAZID','Mapa de Processos').replace('xyANahuhGs0','IWzDlKSfN00').replace('HSE: Health and safety risk assessment and management','Mapa de Processos - Lucidchart');js=js.replace("import('/academia/thematic-study.js')","Promise.reject(new Error('Edição somente de leitura'))"); (O/'leitor.js').write_text(js)
# New references and module activity data are recoverable independently of the builder.
source={'id':ID,'edition':ED,'title':TITLE,'modules':[{'id':i+1,'title':t,'objective':o} for i,(t,o,_) in enumerate(MODULES)],'pages':PAGES,'cases':CASES,'sources':SOURCES};(O/'conteudo-fonte.json').write_text(json.dumps(source,ensure_ascii=False,indent=2))
(O/'edicao.json').write_text(json.dumps({'id':ID,'edition':ED,'status':'reading-preview','originalScheduledDate':'2026-12-10','referenceDate':'2026-12-04','modules':10,'studyPages':150,'pdfPhysicalPages':153,'cases':30,'hoursValidated':False,'hours':8,'hoursProposed':8,'hoursDistributionProposed':{'reading':3,'activities':2,'workshop':2,'assessment':1},'academicConfiguration':'not configured; reading only','enrollmentEnabled':False,'assessmentEnabled':False,'practiceOfficialEnabled':False,'paymentsEnabled':False,'certificateEnabled':False,'certificateOptionalFeeCents':3000,'generatedVideosRequired':False,'youtubeCatalog':'youtube.json','substantiveEditorialReview':'pending independent review; repeated context and instructions are not new content'},ensure_ascii=False,indent=2))
# PDF vector diagrams, stable bookmarks and physical page numbering.
for name,file in [('Regular','DejaVuSans.ttf'),('Bold','DejaVuSans-Bold.ttf')]:pdfmetrics.registerFont(TTFont(name,'/usr/share/fonts/truetype/dejavu/'+file))
styles={k:ParagraphStyle(k,fontName=f,fontSize=s,leading=l,textColor=HexColor('#173c48'),alignment=4 if k=='body' else 0) for k,f,s,l in [('body','Regular',9.5,13.2),('title','Bold',18,23),('h','Bold',10,14),('small','Regular',8,11)]}
cv=canvas.Canvas(str(O/'apostila.pdf'),pagesize=(595.28,841.89));cv.setTitle(TITLE+' - '+ID);cv.setAuthor('Academia QSMS - Bom Negócio IA')
def para(t,y,k='body',x=42,w=511):
 q=Paragraph(t,styles[k]);_,h=q.wrap(w,900);q.drawOn(cv,x,y-h);return y-h-7

def frame(label,num):
 cv.setFillColor(HexColor('#123d49'));cv.rect(0,790,596,52,fill=1,stroke=0);cv.setFillColor(HexColor('#ffffff'));cv.setFont('Bold',13);cv.drawString(42,810,'bomnegócioia | Academia QSMS');cv.setFillColor(HexColor('#9b7739'));cv.setFont('Regular',8);cv.drawString(42,773,label);cv.drawString(42,28,ID+' | '+ED+' | Casos fictícios');cv.drawRightString(553,28,str(num));cv.linkRect('', 'toc',(42,790,553,842),relative=0,thickness=0)
frame('PROCESSOS, INTERFACES E RESULTADOS',1);y=para('Mapa de Processos',735,'title');y=para('Mapeamento, interfaces e melhoria',y,'title');img=R/'public/academia/cursos/qsms-004/previa/leitor/assets/capa-offshore.jpg';cv.drawImage(picture(img),42,380,width=511,height=260,preserveAspectRatio=True,anchor='c',mask='auto');y=para('Da entrada à entrega aceita',350,'h');y=para('Dez módulos, trinta casos fictícios e cento e cinquenta estudos. Texto e diagramas autorais, atividades e modelos editáveis. Modalidade on-line. Carga horária: 8 horas.',y);y=para('Prévia de estudo. Conteúdo gratuito. Certificado opcional futuro de R$ 30,00 após requisitos e pagamento confirmado. Esta apostila não representa aprovação ou emissão de certificado.',y);para('Imagem sintética ilustrativa do acervo aprovado. Data de referência: 04/12/2026. Data original prevista: 10/12/2026.',y,'small');cv.showPage()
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
y=para('As situações são fictícias e não representam pessoas, empresas, unidades ou ocorrências reais. As explicações foram redigidas para exercícios de raciocínio e não são instruções operacionais. Fontes técnicas não foram reproduzidas integralmente; diagramas e modelos são autorais.',y);y=para('Vídeos complementares pertencem aos seus autores e são acessados pelo player oficial do YouTube. Não integram a autoria da apostila e não substituem avaliações. Disponibilidade e legendas podem variar.',y);para('A edição ainda depende de revisão substantiva independente, validação da distribuição de 8 horas e testes completos de produção antes de qualquer declaração de conclusão comercial.',y);para('Vídeo complementar: Lucidchart, inglês, ano não confirmado. Apoio à construção de mapas de processo. <link href="https://www.youtube.com/watch?v=IWzDlKSfN00">Assistir no YouTube</link>. Legendas e incorporação pendentes de validação.',y-65,'small');cv.save()
credits={'imageOccurrences':10,'imageModuleCaptions':CAPTIONS,'diagrams':'150 diagramas vetoriais autorais gerados a partir dos dados de cada estudo. Fluxos propostos e dados fictícios; critérios precisam de validação.','photographs':[{'path':f'/academia/cursos/qsms-004/previa/leitor/assets/modulo-{i:02d}-foto.jpg','origin':'Acervo sintético aprovado da Academia; reuso entre cursos.'} for i in photos],'synthetic':True};(A/'creditos.json').write_text(json.dumps(credits,ensure_ascii=False,indent=2))
print(json.dumps({'studies':len(PAGES),'cases':len(CASES),'pdfPages':153,'minimumBodyY':minimum,'sourceWords':sum(len(t.split()) for p in PAGES for _,t in p['blocks']),'substantiveReview':'pending'},ensure_ascii=False))
