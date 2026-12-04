"""Reutiliza o leitor acadêmico existente para os pilotos 009/010, mantendo rascunhos locais."""
from pathlib import Path
import json,re
R=Path(__file__).resolve().parents[2]
for cid,ed,title,keys in [('013','sixm-2026-01','Seis Categorias de Análise de Causas: Método, Máquina, Mão de Obra, Material, Meio Ambiente e Medição (6M)',['effect', 'classification', 'interfaces', 'evidence', 'actions']),('012','ishikawa-qsms-2026-01','Diagrama de Ishikawa: Aplicação integrada em Qualidade, Segurança, Meio Ambiente e Saúde (QSMS)',['effect','integration','hypotheses','evidence','actions']),('011','checksheet-2026-01','Folha de Verificação (Check Sheet)',['definition','design','data','calculation','interpretation']),('009','mapa-processos-2026-01','Mapa de Processos',['scope','interfaces','flow','measures','improvement']),('010','fluxograma-2026-01','Fluxograma',['scope','notation','decisions','exceptions','tests'])]:
 O=R/f'public/academia/cursos/qsms-{cid}/previa/leitor';source=json.loads((O/'conteudo-fonte.json').read_text());s=(O/'index.html').read_text()
 old=(R/'public/academia/cursos/qsms-007/previa/leitor/index.html').read_text();a=old.index('<section id="study"');b=old.index('<article ',a);panels=old[a:b]
 panels=panels.replace('8D',title).replace('Oito Disciplinas (Eight Disciplines Problem Solving) - '+title,title)
 panels=re.sub(r'<select id="exam-module">.*?</select>',lambda m:'<select id="exam-module">'+''.join('<option value="'+str(i['id'])+'">'+str(i['id'])+' - '+i['title']+'</option>' for i in source['modules'])+'</select>',panels,flags=re.S)
 panels=panels.replace('Registre problema e equipe, contenção, causas de ocorrência e escape, ações verificadas, validação e prevenção sistêmica com responsáveis e prazos.','Entregue a oficina do curso. Critérios oficiais: '+('Efeito, classificação, interfaces, evidências e ações' if cid=='013' else 'Efeito, integração QSMS, hipóteses, evidências e ações' if cid=='012' else 'Definição, desenho, rastreabilidade, cálculo e interpretação' if cid=='011' else 'Escopo, interfaces, fluxo, indicadores e melhoria' if cid=='009' else 'Escopo, símbolos, decisões, exceções e testes')+'. Cada critério exige fundamentação no dossiê fictício, com fontes e limites.')
 a=s.index('<section id="study"') if '<section id="study"' in s else s.index('<section class="callout"><p>Prévia de leitura.');b=s.index('<article ',a);s=s[:a]+panels+s[b:]
 s=s.replace('Matrícula, avaliação oficial e certificado dependem de habilitação e testes.','Matrícula e avaliações do piloto aparecem conforme disponibilidade no servidor. Certificado depende de validação final e integração financeira.')
 (O/'index.html').write_text(s)
 js=(R/'public/academia/cursos/qsms-007/previa/leitor/leitor.js').read_text().replace('qsms-007','qsms-'+cid).replace('8d-2026-01',ed).replace('8D',title)
 videos=json.loads((O/'youtube.json').read_text())['items'];js=js.replace('vgPLsKqAZQc',videos[0]['id']).replace('What Is '+title+' Problem Solving?',videos[0]['title']).replace(title+' - Gemba Academy',title+' - '+videos[0]['author'])
 js=js.replace("location.href='../'","location.href='/academia/'")
 (O/'leitor.js').write_text(js)
 meta=json.loads((O/'edicao.json').read_text());meta.update(academicConfiguration='server-side pilot configured; live verification required',enrollmentEnabled=True,assessmentEnabled=True,practiceOfficialEnabled=True,paymentsEnabled=False,certificateEnabled=False);(O/'edicao.json').write_text(json.dumps(meta,ensure_ascii=False,indent=2))
 # A printable certificate specification, not a certificate issued to a fictitious person.
 spec={'documentType':'certificate-layout-specification','notIssued':True,'id':'qsms-'+cid,'edition':ed,'title':title,'hours':8,'modality':'On-line','issuer':'Rodrigo Santos Ferreira','signatory':'Rodrigo Santos Ferreira','fields':['studentName','cpf-private-only','completionDate','verificationCode','qrCode'],'syllabus':source['modules'],'maximumPages':2,'publicVerificationExcludes':['cpf','email'],'issuanceEnabled':False,'pending':['editorial-final-acceptance','academic-official-completion','mercadopago-integration','financial-validation']}
 (O/'especificacao-certificado.json').write_text(json.dumps(spec,ensure_ascii=False,indent=2))
p=R/'public/academia/catalog-data.js';s=p.read_text()
for cid in ['009','010','011','012','013']:
 a=s.index('"id": "qsms-'+cid+'"');b=s.index('\n  }',a);block=s[a:b].replace('"academicStatus": "reading-preview"','"academicStatus": "pilot-configured"');s=s[:a]+block+s[b:]
p.write_text(s)
print('Dois leitores ligados ao servidor; certificado e checkout permanecem bloqueados.')
