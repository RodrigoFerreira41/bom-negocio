"""Ampliação editorial reproduzível; não concede notas nem libera certificados."""
from pathlib import Path
import copy, html, json, textwrap

ROOT = Path(__file__).resolve().parents[3]
DEST = ROOT / 'public/academia/sgi-2026'
HERE = Path(__file__).resolve().parent
data = json.loads((HERE / 'base-270.json').read_text())
base = copy.deepcopy(data)
pages = data['pages']
assert len(pages) == 270

# O texto de cada uma das 42 aulas históricas continua íntegro. As correções
# abaixo atingem o roteiro adicional, sem alterar notas ou a edição acadêmica.
sst = 'ABNT NBR ISO 45001:2024 + Emenda 1:2025'
for p in pages:
    if p.get('questionIds'):
        p['body'] = 'Exercício de fixação sem nota oficial. Leia cada situação, escolha a alternativa sustentada pelo critério e explique por que as demais não se aplicam. Compare sua justificativa com o comentário e retome a leitura se houver dúvida.'
    p['legacyModule'] = p['module']
    p['learningPageId'] = 'sgi-reading-' + str(p['number']).zfill(3)
    if p['module'] == 3:
        p['legacyDraftReference'] = p['reference']
        p['title'] = p['title'].replace('ISO/DIS 45001:2026', sst)
        p['subtitle'] = sst + ' - Saúde e segurança do trabalho'
        p['body'] = p['body'].replace('[RASCUNHO DIS – pode mudar]. ', '').replace('[RASCUNHO DIS – pode mudar].', '')
        p['body'] = p['body'].replace('ISO/DIS 45001:2026', sst)
        if p['number'] == 39:
            p['body'] = ('No Brasil, a referência publicada é a ABNT NBR ISO 45001:2024, complementada pela Emenda 1:2025. '
                         'Sua base técnica internacional é a ISO 45001:2018 e a emenda climática internacional de 2024. '
                         'Estude contexto, liderança, participação, planejamento, apoio, operação, avaliação e melhoria. '
                         'A diferença de ano entre tradução nacional e edição internacional não representa, sozinha, mudança dos requisitos. '
                         'O roteiro é autoral: Não reproduz a norma integral nem trata uma revisão em elaboração como critério publicado.')
        if 'Comparação:' in p['title']:
            p['title'] = 'Edição internacional e adoção brasileira de SST'
            p['body'] = ('ISO 45001:2018 e ABNT NBR ISO 45001:2024 identificam a referência internacional e sua adoção brasileira. '
                         'A Emenda 1:2025 complementa a edição nacional com o tema climático. '
                         'Não descreva essa correspondência como substituição por uma ISO 45001:2026 final. '
                         'Na auditoria, confirme o critério adotado, sua edição e as emendas aplicáveis. '
                         'Para cotejar redação ou traduzir uma subseção, consulte os exemplares licenciados correspondentes.')
        p['reference'] = sst + '. Base internacional: ISO 45001:2018/Amd 1:2024. [CONFIRMAR NA NORMA COMPLETA] a redação por subseção.'
    if p.get('cover'):
        del p['cover']
        p['caseText'] = ('Atividade de abertura: Identifique a edição adotada pela organização e registre um processo do escopo. '
                         'Escolha uma entrada, uma saída e um critério que precise ser confirmado. Explique como obter duas fontes de evidência '
                         'sem transformar o título da norma em prova de atendimento. Registre a justificativa de cada fonte escolhida para a trilha.')
        p['auditQuestion'] = 'Qual resultado do processo será examinado e que documento confirma o critério aplicável?'

# 27 blocos organizam as 270 páginas existentes, preservando a sequência.
segments = [
    (1,12,'Qualidade - Referência, interpretação e casos',1),
    (13,19,'Qualidade - Aplicações e evidências',1),
    (20,31,'Meio ambiente - Referência, interpretação e casos',2),
    (32,38,'Meio ambiente - Aplicações e evidências',2),
    (39,50,'SST - ABNT NBR ISO 45001:2024 e Emenda 1:2025',3),
    (51,57,'SST - Aplicações e evidências',3),
    (58,69,'Auditoria - Diretrizes e planejamento',4),
    (70,76,'Auditoria - Aplicações das diretrizes',4),
    (77,86,'Fundamentos, estrutura harmonizada e integração',5),
    (87,98,'Qualidade - Interpretação aplicada',6),
    (99,110,'Meio ambiente - Interpretação aplicada',7),
    (111,122,'Saúde e segurança do trabalho - Interpretação aplicada',8),
    (123,132,'Técnicas de auditoria - Planejamento',9),
    (133,142,'Técnicas de auditoria - Execução',9),
    (143,152,'Constatações, causas e relatório',10),
    (153,160,'Laboratório integrado e avaliação formativa',11),
    (161,168,'Contexto e referências do SGI',12),
    (169,178,'Integração - Contexto, liderança e planejamento',13),
    (179,188,'Integração - Apoio, competência e informação',13),
    (189,198,'Integração - Operação e controles',13),
    (199,206,'Integração - Avaliação de desempenho e melhoria',13),
    (207,215,'Comparação de edições - Método e limites',14),
    (216,224,'Comparação de edições - Aplicações e cautelas',14),
    (225,235,'Auditoria na prática - Preparação e coleta',15),
    (236,246,'Auditoria na prática - Julgamento e comunicação',15),
    (247,258,'Estudos de caso integrados',16),
    (259,270,'Fixação e consulta técnica',17),
]
modules = []
for number, (start,end,title,oldid) in enumerate(segments,1):
    old = base['modules'][oldid-1]
    m = {**old,'id':number,'title':title,'start':start,'end':end,'pages':end-start+1,
         'legacyModule':oldid,'status':'Conteúdo autoral; conferência normativa por subseção permanece necessária'}
    m['syllabus'] = list(dict.fromkeys(p['title'] for p in pages[start-1:end]))
    modules.append(m)
    for p in pages[start-1:end]:
        p['module'] = number
        p['moduleTitle'] = title

extra = json.loads((HERE/'capstone.json').read_text())
assert len(extra) == 30
newtitles = ['Laboratório integrado - Da contratação ao acompanhamento',
             'Auditoria digital, evidências e proteção de dados',
             'Dossiê final, avaliação e desenvolvimento do auditor']
for offset,row in enumerate(extra):
    number = 271+offset
    module = 28+offset//10
    image = 'premium/aplicacao-final-'+str(number)+'.svg'
    labels = row['labels']
    # Esquema técnico vinculado ao caso, não fotografia nem evidência real.
    parts = ['<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="250" viewBox="0 0 1100 250">',
             '<rect width="1100" height="250" rx="16" fill="#edf5f6"/>',
             '<text x="28" y="34" font-family="sans-serif" font-size="18" fill="#274e59">CASO DIDÁTICO / '+str(number)+'</text>']
    for i,label in enumerate(labels):
        x=28+i*363
        parts.append(f'<rect x="{x}" y="64" width="318" height="132" rx="12" fill="#154b59"/>')
        parts.append(f'<text x="{x+18}" y="91" font-family="sans-serif" font-size="16" fill="#e5b76d">ETAPA {i+1}</text>')
        for line,text in enumerate(textwrap.wrap(label,24)):
            parts.append(f'<text x="{x+18}" y="{125+line*27}" font-family="sans-serif" font-size="21" fill="white">{html.escape(text)}</text>')
        if i<2:parts.append(f'<path d="M{x+326} 130h29m-9 -9 9 9-9 9" stroke="#b68a43" stroke-width="4" fill="none"/>')
    parts.append('<text x="28" y="228" font-family="sans-serif" font-size="16" fill="#274e59">'+html.escape(row['title'])+'</text></svg>')
    (DEST/'assets'/image).write_text(''.join(parts))
    pages.append({**row,'number':number,'module':module,'moduleTitle':newtitles[module-28],
                  'subtitle':newtitles[module-28],'kind':'case','image':image,
                  'visual':'Fluxo de análise do caso fictício. Os valores e registros são exclusivamente didáticos.',
                  'alt':'Sequência do caso: '+', '.join(labels),
                  'reference':'Material autoral. ISO 19011:2026, ABNT NBR ISO 9001:2026, ABNT NBR ISO 14001:2026 e '+sst+'. Critério específico: [CONFIRMAR NA NORMA COMPLETA].',
                  'learningPageId':'sgi-reading-'+str(number).zfill(3)})
for i,title in enumerate(newtitles):
    start=271+i*10; end=start+9
    modules.append({'id':28+i,'title':title,'start':start,'end':end,'pages':10,
                    'status':'Laboratório autoral e avaliação formativa, sem nota oficial automática',
                    'syllabus':[p['title'] for p in pages[start-1:end]],'source':'https://www.iso.org/standard/19011'})
for p in pages:
    p['wordCount']=len((p['body']+' '+p['tip']).split())
    p['contentWordCount']=len(' '.join([p['body'],p['tip'],p.get('caseText',''),p.get('auditQuestion',''),*p.get('questions',[]),*p.get('evidence',[])]).split())

data.update(pages=pages,modules=modules,totalModules=30,publishedModules=30,plannedPages=300,
            version='sgi-authorial-300-v5',status='300 páginas autorais e 30 módulos. Conferência normativa integral e liberação acadêmica pendentes.',
            editorialComplete=True,releaseApproved=False,hoursProposed=40,
            productionNotice='Leitura editorial completa; não equivale a validação da edição acadêmica ou emissão automática.')
(DEST/'course.json').write_text(json.dumps(data,ensure_ascii=False,indent=2))
program={k:v for k,v in data.items() if k not in ['pages','quiz']}
program['plannedModules']=30
(DEST/'program.json').write_text(json.dumps(program,ensure_ascii=False,indent=2))
for m in modules:
    (DEST/f'modulo{m["id"]}-revisao.json').write_text(json.dumps({**data,'pages':pages[m['start']-1:m['end']]},ensure_ascii=False,indent=2))
preview=json.loads((DEST/'modulo1.json').read_text());preview['plannedPages']=300;preview['totalModules']=30
(DEST/'modulo1.json').write_text(json.dumps(preview,ensure_ascii=False,indent=2))
syllabus=[{'title':m['title'],'lessons':m['syllabus']} for m in modules]
(ROOT/'server/academy/premium-syllabus.js').write_text('export const premiumSyllabus = '+json.dumps(syllabus,ensure_ascii=False,indent=2)+';\n')
print(json.dumps({'pages':len(pages),'modules':len(modules),'newLearningPages':len(extra),'legacyLessons':data['preservedOriginalLessons']}))
