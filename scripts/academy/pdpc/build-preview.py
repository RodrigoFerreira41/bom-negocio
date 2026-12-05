from pathlib import Path
import json,html,io
from PIL import Image
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import ImageReader
R=Path(__file__).resolve().parents[3];O=R/'public/academia/cursos/qsms-023/previa'
TITLE='Diagrama do Processo de Decisão (Process Decision Program Chart) - PDPC'
LESSONS=[
('Definir a decisão antes de desenhar',
'O exercício começa com a preparação de um kit de inspeção, seu envio e o recebimento pela unidade fictícia Horizonte. O objetivo não deve se limitar a preencher um diagrama: Deve tornar explícito o que precisa ser combinado para que as interfaces compreendam o plano. Quantidade, prazo e critérios não fornecidos permanecem como lacunas, sem números inventados.',
'A frase “garantir toda a operação sem atrasos” mistura uma intenção ampla com uma garantia impossível de demonstrar. Uma formulação melhor para o exercício é “planejar a entrega do kit identificado, com janela e recebimento a confirmar”. A confirmação ainda não realizada precisa aparecer no plano.',
'Reescreva o objetivo em uma frase. Liste três informações necessárias antes de propor o envio. Delimite o que esta atividade didática não pode autorizar.',
['Objetivo delimitado','Critérios a confirmar','Interfaces envolvidas','Decisão pendente']),
('Separar atividade e tarefa',
'Preparar o kit, planejar a expedição e preparar o recebimento são atividades do caso. Conferir identificação e conteúdo é uma tarefa da preparação. Uma tarefa deve ser compreensível para quem vai discutir seus possíveis problemas. Termos como “resolver tudo” dificultam reconhecer dependências e responsabilidades.',
'Não transforme o exercício em uma lista de movimentos operacionais. A granularidade deve permitir discutir o planejamento sem prescrever execução em campo. Caso uma tarefa abranja duas interfaces com critérios diferentes, decomponha-a e preserve a ligação com a atividade de origem.',
'Associe cada tarefa a uma atividade. Justifique onde termina a preparação e onde começa a interface de expedição. Identifique uma dependência entre as duas.',
['Preparar o kit','Conferir identificação','Verificar conteúdo','Registrar pendências']),
('Explicitar pressupostos',
'No caso fictício, a equipe pode presumir que a janela logística ficará disponível. Essa expectativa precisa ser examinada: Quem confirma, em qual momento e por qual canal? A existência de uma data no planejamento não demonstra disponibilidade da interface. O mesmo vale para o local de recebimento e os recursos necessários.',
'Uma base de hipótese registra por que uma dificuldade merece discussão, mas não autentica um fato. “Dependência externa prevista no exercício” é uma base didática. “A logística confirmou” exigiria uma referência específica que o cenário não fornece. Preserve essa diferença.',
'Escreva dois pressupostos e indique a informação que poderia confirmá-los ou exigir revisão. Não atribua probabilidade numérica sem dados.',
['Janela prevista','Confirmação necessária','Fonte a consultar','Revisão do plano']),
('Descrever problemas específicos',
'Um problema possível precisa ajudar a elaborar uma resposta. “Pode dar errado” não distingue a condição que deve ser examinada. No kit, uma identificação ilegível é diferente de um item ausente: As perguntas, as verificações e as respostas podem ser diferentes. Crie dois cenários se a discussão exigir caminhos próprios.',
'Problema possível não é ocorrência confirmada. Ao escrever “um item pode estar sem identificação legível”, o aluno mantém o caráter prospectivo. Não converta a hipótese em acusação de falha da equipe nem presuma desatenção. Considere condições da informação e da interface.',
'Transforme a frase “erro no kit” em duas hipóteses distintas. Vincule cada hipótese a uma tarefa e descreva uma informação que falta.',
['Conferir o kit','Identificação ilegível','Item ausente','Respostas diferentes']),
('Examinar efeitos e dependências',
'A indisponibilidade de uma janela pode exigir revisar a sequência de expedição e o combinado de recebimento. Isso não permite concluir automaticamente que haverá dano, perda de produção ou exposição ocupacional. Tais efeitos precisam de contexto que não está disponível no exercício.',
'Uma resposta pode resolver uma interface e criar dificuldade em outra. Reprogramar sem combinar o recebimento apenas desloca a lacuna. Discuta quem precisa participar da revisão e como preservar a informação entre as funções envolvidas. A interface é parte do raciocínio, não um detalhe do desenho.',
'Para a hipótese de janela indisponível, identifique duas interfaces afetadas. Explique qual conclusão não pode ser obtida com os dados fornecidos.',
['Janela indisponível','Revisar expedição','Combinar recebimento','Preservar limites']),
('Distinguir prevenção e contingência',
'Uma resposta preventiva procura atuar antes do problema discutido. Uma contingência organiza a reação quando determinada condição de acionamento ocorre. No caso, conferir a identificação antes da expedição é uma proposta preventiva. Consultar as interfaces para reprogramar após a confirmação de indisponibilidade é uma proposta de contingência.',
'Um mesmo plano pode conter respostas de ambos os tipos, com vínculos claros. Não chame toda resposta de barreira já existente. Se o cenário informa apenas uma proposta, mantenha esse estado. A oficina usa finalidade declarada para orientar a revisão, sem comprovar implantação.',
'Elabore uma prevenção e uma contingência para o mesmo problema. Escreva o gatilho da contingência sem criar limite técnico ou condição operacional não fornecida.',
['Hipótese do cenário','Prevenir antes','Detectar condição','Responder ao gatilho']),
('Avaliar a viabilidade sem forçar aprovação',
'A oficina oferece três estados: Não determinada, praticável proposto e não praticável proposto. São classificações da atividade, não aprovações técnicas. Uma resposta cujo recurso, prazo ou interface ainda não foi examinado pode permanecer não determinada. Não preencher a lacuna com uma preferência.',
'Imagine a proposta de adquirir outro kit imediatamente. O cenário não informa estoque, custo, prazo de compra ou autorização. Portanto, a viabilidade não está demonstrada. Uma justificativa útil indica o que falta verificar e qual função precisa ser consultada. A falta de informação não equivale a impossibilidade.',
'Compare revisar a identificação com substituir todo o kit. Registre informações necessárias e mantenha o estado adequado para cada alternativa.',
['Resposta proposta','Tempo e recurso','Limites e interfaces','Viabilidade declarada']),
('Escrever gatilhos e funções responsáveis',
'“Quando necessário” é insuficiente para compreender uma contingência. No exercício, um gatilho pode ser o recebimento de confirmação da indisponibilidade pela interface logística fictícia. A informação é diferente de uma impressão informal. Registre quem precisa receber e avaliar a confirmação.',
'Use funções propostas, sem nomes reais ou dados pessoais. Atribuir uma função na oficina não comprova que ela aceitou a responsabilidade. O combinado depende das pessoas competentes e das regras reais aplicáveis. A proposta deve mostrar a necessidade desse alinhamento.',
'Para o cenário P02, escreva gatilho, função proposta e comunicação de retorno. Explique o que ainda precisa ser combinado.',
['Condição observável','Função a consultar','Resposta combinada','Comunicação de retorno']),
('Verificar sem confundir execução e efeito',
'Uma anotação “feito” não informa qual evidência foi examinada. Para uma proposta de revisão da identificação, um critério didático pode exigir confrontar a lista do kit e o registro de conferência. Isso continua sendo um critério proposto, porque a oficina não executa nem autentica uma inspeção.',
'A implantação da resposta e seu efeito sobre o plano são perguntas diferentes. Registrar que houve uma reunião não demonstra que as interfaces passaram a compreender a sequência revisada. Proponha como a equipe examinaria a informação resultante e quais lacunas impediriam o fechamento.',
'Escreva um critério de verificação e uma condição que exigiria reabrir a análise. Separe evidência de ação realizada de evidência de resultado.',
['Proposta registrada','Execução a verificar','Resultado a examinar','Revisão necessária']),
('Consolidar e revisar a entrega',
'A entrega do exercício deve permitir que outra pessoa compreenda o objetivo, as tarefas, os problemas possíveis, as respostas e as pendências. Preserve os IDs para relacionar as perspectivas do mesmo cenário. Dois registros com o mesmo problema e respostas diferentes são alternativas, não duas ocorrências reais.',
'A conferência automática encontra campos ausentes e vínculos declarados incompletos. Ela não julga a suficiência do estudo. Revise o conteúdo com a rubrica, exporte o cenário inicial junto do rascunho e registre os limites. A versão salva no dispositivo pode ser perdida se os dados do navegador forem apagados.',
'Complete três cenários. Exporte o JSON, compare-o com o caso inicial e indique duas decisões que continuam pendentes de revisão. Esta entrega não gera nota oficial.',
['Cenário inicial','Rascunho justificado','Conferência formativa','Entrega com pendências'])
]
SOURCES=[('ASQ - Process Decision Program Chart','https://asq.org/quality-resources/process-decision-program-chart'),('AHRQ - Process Decision Program Chart','https://digital.ahrq.gov/health-it-tools-and-resources/evaluation-resources/workflow-assessment-health-it-toolkit/all-workflow-tools/process-decision-program-chart')]
E=html.escape
intro='Prévia parcial: Dez fichas introdutórias e oficina formativa. Não substitui a apostila integral prevista de 150 páginas substantivas. Carga total planejada do curso: 8 horas, sem atribuir oito horas a esta prévia. Sem matrícula, prova oficial ou certificado nesta atividade.'
parts=['<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+TITLE+' | Guia introdutório</title><link rel="stylesheet" href="oficina/curso.css"></head><body><header><a href="./">Voltar à prévia</a> · <a href="oficina/">Abrir oficina interativa</a> · <a href="guia-introdutorio.pdf">Baixar guia PDF parcial</a></header><main><h1>'+TITLE+'</h1><p class="callout">'+intro+'</p><figure><img src="/academia/imagens/qsms-023.webp" alt="Ilustração offshore do acervo da Academia, sem representar o caso Horizonte"><figcaption>Imagem ilustrativa. O caso Horizonte é fictício.</figcaption></figure><nav aria-label="Sumário"><ol>']
for i,l in enumerate(LESSONS,1):parts.append(f'<li><a href="#f{i}">{E(l[0])}</a></li>')
parts.append('</ol></nav>')
for i,(title,concept,case,task,labels) in enumerate(LESSONS,1):
 parts.append(f'<section id="f{i}"><h2>{i}. {E(title)}</h2><p>{E(concept)}</p><p>{E(case)}</p><div class="branch" aria-label="Relações para examinar no exercício">'+''.join(f'<div class="node"><strong>{j+1}. {E(label)}</strong></div>' for j,label in enumerate(labels))+f'</div><h3>Aplicar ao caso</h3><p>{E(task)}</p></section>')
parts.append('<section><h2>Referências e limites</h2><p>Texto, caso, diagramas e atividades autorais. As referências internacionais apoiam o método, não representam obrigação legal brasileira nem certificação ASQ ou AHRQ. Páginas públicas consultadas em 05/12/2026, sem copiar exemplos ou figuras institucionais.</p><ul>'+''.join(f'<li><a href="{url}">{E(name)}</a></li>' for name,url in SOURCES)+'</ul><h2>Aprofundamento audiovisual</h2><p><a href="https://www.youtube.com/watch?v=LK8U6IEPlZQ" target="_blank" rel="noopener">Process Decision Program Chart (PDPC): MP Tools</a>. Link localizado por metadados públicos. Autoria, idioma, reprodução integral, legendas, incorporação e cobertura ainda não confirmados. Apoio externo opcional em revisão, sem player prometido ou exigência para conclusão.</p></section></main></body></html>')
(O/'estudo.html').write_text(''.join(parts))
(O/'guia-fonte.json').write_text(json.dumps({'title':TITLE,'edition':'pdpc-preview-2026-01','status':'partial-reading-preview','notice':intro,'lessons':[{'title':x[0],'concept':x[1],'case':x[2],'activity':x[3],'visual':x[4]} for x in LESSONS],'sources':[{'title':n,'url':u,'consulted':'2026-12-05'} for n,u in SOURCES]},ensure_ascii=False,indent=2)+'\n')
pdfmetrics.registerFont(TTFont('DV','/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'))
pdfmetrics.registerFont(TTFont('DVB','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'))
W,H=595.28,841.89;c=canvas.Canvas(str(O/'guia-introdutorio.pdf'),pagesize=(W,H),pageCompression=1);c.setTitle(TITLE+' - Guia introdutório parcial');c.setAuthor('Academia do SGI - Bom Negócio IA')
style=ParagraphStyle('body',fontName='DV',fontSize=10.2,leading=16,textColor=HexColor('#173c48'))
def para(text,y,size=10.2,bold=False):
 st=ParagraphStyle('p',parent=style,fontName='DVB' if bold else 'DV',fontSize=size,leading=size*1.5);p=Paragraph(E(text),st);w,h=p.wrap(W-88,700);assert y-h>48,(text[:40],y,h);p.drawOn(c,44,y-h);return y-h-14

def page(number,kicker):
 c.setFillColor(HexColor('#103945'));c.rect(0,H-62,W,62,fill=1,stroke=0);c.setFillColor(HexColor('#ffffff'));c.setFont('DVB',10);c.drawString(44,H-35,'ACADEMIA DO SGI | QSMS-023 | PDPC');c.setFillColor(HexColor('#173c48'));c.setFont('DV',8);c.drawString(44,27,'Prévia parcial | Caso fictício | Sem nota oficial');c.drawRightString(W-44,27,str(number));return H-88

def diagram(labels,y):
 for i,t in enumerate(labels):
  col=i%2;row=i//2;x=44+col*260;yy=y-row*59;c.setFillColor(HexColor('#e6f0ee'));c.roundRect(x,yy-46,246,44,6,fill=1,stroke=0);p=Paragraph(E(str(i+1)+'. '+t),ParagraphStyle('v',parent=style,fontName='DVB',fontSize=9,leading=12));_,h=p.wrap(224,40);p.drawOn(c,x+10,yy-9-h)
 return y-133

y=page(1,'Capa');y=para(TITLE,y,21,True);y=para('Guia introdutório e prática de planejamento',y,14,True);y=para(intro,y)
img=R/'public/academia/imagens/qsms-023.webp';im=Image.open(img).convert('RGB');im.thumbnail((900,600));buffer=io.BytesIO();im.save(buffer,format='JPEG',quality=78,optimize=True);buffer.seek(0);c.drawImage(ImageReader(buffer),44,y-180,width=W-88,height=180,preserveAspectRatio=True,anchor='c');y-=200;y=para('Cenário Horizonte: Preparação do kit, expedição e recebimento. Ilustração offshore sem vínculo com operação real.',y,9);diagram(['Planejar','Antecipar dificuldades','Propor respostas','Preservar pendências'],y);c.showPage()
for i,(title,concept,case,task,labels) in enumerate(LESSONS,2):
 y=page(i,title);y=para(f'Ficha {i-1:02d} | '+title,y,18,True);y=para(concept,y);y=para(case,y);y=diagram(labels,y);y=para('Aplicar ao caso',y,12,True);para(task,y);c.showPage()
y=page(12,'Referências');y=para('Referências e continuidade',y,20,True);y=para('Páginas públicas consultadas em 05/12/2026. Texto, caso e recursos visuais autorais. Não foram reproduzidos exemplos ou figuras institucionais. Este guia contém dez fichas didáticas, capa e referências; não é a apostila integral prevista de 150 páginas.',y)
for name,url in SOURCES:
 y=para(name,y,11,True);y=para(url,y,8)
y=diagram(['Leitura introdutória','Oficina interativa','Revisão formativa','Edição integral pendente'],y)
para('Continuidade: Acesse a oficina na página do curso. Prova oficial, validação das oito horas, revisão editorial integral, certificado e integração financeira permanecem pendentes. O vídeo externo indicado no guia HTML está em revisão e não substitui as atividades.',y);c.save()
print('Gerados guia HTML, fonte JSON e PDF parcial com 12 páginas físicas.')
