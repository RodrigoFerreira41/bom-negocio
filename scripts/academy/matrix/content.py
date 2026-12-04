topics=[
('Pergunta e escopo','Definir os conjuntos e a finalidade.',[
'Uma matriz cruza dois conjuntos definidos. Declare que tipo de relação cada célula representa antes de preencher símbolos.',
'Preserve período, unidade de análise e fronteira. Itens de escopos diferentes podem criar vínculos sem significado operacional.',
'Esta edição utiliza matriz L qualitativa. Ela não calcula probabilidade, pontuação ponderada, prioridade ou comprovação causal.',
'Defina o produto esperado: Um mapa de relações e lacunas. Uma tabela preenchida não demonstra cobertura de requisito.',
'Mudança de pergunta exige revisão de eixos e legenda. Não preserve conclusões antigas quando o significado das células mudar.']),
('Identidade dos eixos','Preservar linhas, colunas e fontes.',[
'Use IDs estáveis para linhas e colunas. Reordenar a apresentação não deve trocar a relação de uma célula com seus itens.',
'Descreva cada item com significado suficiente. Palavras genéricas como controle ou evidência podem esconder objetos distintos.',
'Itens repetidos devem ser investigados por identidade e contexto. Texto parecido não autoriza consolidar fontes diferentes.',
'Mantenha a fonte e a versão de cada conjunto. Um vínculo pode depender de um documento que foi substituído.',
'A matriz relaciona conjuntos, sem impor hierarquia entre eles. A posição na linha não significa causa ou maior importância.']),
('Formas e finalidade','Reconhecer diferentes arranjos sem misturá-los.',[
'A forma L relaciona dois grupos. Nesta oficina há quatro linhas e três colunas, gerando doze cruzamentos possíveis.',
'Outras formas permitem organizar mais conjuntos, mas exigem explicar quais pares ou combinações estão representados.',
'Uma matriz de responsabilidades precisa de papéis e regras próprios. Não interprete os símbolos desta oficina como RACI.',
'Uma matriz de decisão ponderada é outro procedimento. Não some códigos qualitativos como se fossem medidas comparáveis.',
'Relação consigo mesmo exige convenção para diagonal e simetria. Esse caso não integra o laboratório desta edição.']),
('Legenda e estados','Distinguir desconhecimento e ausência declarada.',[
'Use legenda explícita e mantenha o significado entre células. Símbolo sem definição permite interpretações incompatíveis.',
'Nesta edição P significa relação proposta, A significa ausência declarada no cenário e ? significa não examinada.',
'Uma célula não examinada não é zero nem ausência de relação. Preserve a lacuna em vez de preenchê-la por conveniência.',
'Ausência declarada exige contexto e fundamento. Ela pode ser revista quando novas informações alterarem o escopo.',
'Cor deve ser complementar. Texto e símbolo precisam permitir leitura sem depender de distinção cromática.']),
('Justificativa e evidência','Explicar o significado de cada cruzamento.',[
'Uma marca P precisa de justificativa e fonte necessária. Relação proposta não deve ser descrita como evidência confirmada.',
'Uma fonte pode comprovar um item do eixo sem sustentar sua relação com outro item. Registre as duas perguntas separadamente.',
'Peça uma condição que contrariaria a relação proposta. Evite hipóteses que aceitam qualquer resultado como confirmação.',
'Documente a autoria por papel e a versão da proposta. Consenso ou cargo não transforma marcação em comprovação.',
'Não invente documento para preencher célula. Uma lacuna explícita é mais rastreável que uma referência inexistente.']),
('Leitura de linhas e colunas','Interpretar concentração e lacunas com limites.',[
'Leia uma linha inteira para examinar suas relações propostas. Uma linha sem P pode estar não examinada, sem conclusão de ausência.',
'Leia uma coluna para compreender onde aparece uma referência. Muitas marcações não demonstram eficácia ou suficiência.',
'Reconcilie doze células com as contagens por estado. A soma verifica estrutura, sem validar a qualidade das justificativas.',
'Comparar contagens exige mesmo escopo e legenda. Acrescentar colunas altera o universo e pode mudar totais sem mudança no processo.',
'Não escolha prioridade pelo maior número de marcas. Decisões exigem critérios de impacto, exposição e requisitos próprios.']),
('Ambiguidade e revisão','Preservar alternativas e versões.',[
'Uma divergência sobre uma célula deve registrar os argumentos e a informação necessária. Não transforme votação em evidência.',
'Separe proposta inicial e proposta revisada. Mudanças de estado precisam preservar o fundamento da alteração.',
'Quando uma célula parece misturar duas relações, delimite melhor os itens ou mantenha registros separados e vinculados.',
'Não preencha lacunas para obter um desenho equilibrado. A simetria visual não é critério de validade técnica.',
'Uma matriz pode ser estruturalmente correta e tecnicamente inadequada. A revisão substantiva continua necessária.']),
('Aplicações offshore em QSMS','Aplicar sem extrapolar os registros.',[
'Em qualidade, cruzar requisito e evidência exige conferir a pertinência do documento. Uma marca não comprova atendimento ao requisito.',
'Em segurança, matriz de relação não substitui avaliação de risco ou controle operacional. Perigos conhecidos seguem procedimentos aprovados.',
'Em meio ambiente, não invente limite, volume ou obrigação a partir da existência de um vínculo. Consulte a referência aplicável.',
'Em saúde, preserve privacidade e use dados fictícios. Relações qualitativas não permitem diagnóstico ou nexo individual.',
'Mudanças em uma interface podem afetar as demais. Encaminhe análise aos responsáveis antes de implantar ações.']),
('Diligências e decisão','Transformar lacunas em perguntas verificáveis.',[
'Para cada lacuna relevante, formule pergunta, fonte necessária e responsável por papel. O preenchimento não é o objetivo final.',
'Defina o resultado que permitiria rever um estado. Não prometa comprovação antes de realizar a diligência.',
'Uma ação executada não comprova que a relação proposta era verdadeira. Verifique fundamento, execução e resultado separadamente.',
'A matriz não autoriza modificar equipamento, procedimento ou acesso. Decisões seguem os responsáveis e controles aplicáveis.',
'Priorize investigação por critérios explícitos. Contagem de P, A ou ? não produz automaticamente um plano de risco.']),
('Oficina e comunicação','Entregar matriz e registro equivalentes.',[
'Entregue pergunta, eixos, IDs, legenda e estados. Uma pessoa deve conseguir reconstruir os doze cruzamentos.',
'Inclua justificativa e fonte necessária por célula examinada. Preserve não examinadas como lacunas visíveis.',
'Registre versões, divergências e limites. Uma ausência declarada no cenário fictício não é conclusão sobre uma operação real.',
'Compare propostas pelo ID de linha e coluna, mantendo o vínculo correto mesmo quando os eixos forem reordenados.',
'Finalize com perguntas e próximos passos. Oficina local não registra nota oficial, conclusão acadêmica ou certificado.'])]
MODULES=topics;CASES=[];PAGES=[]
for m,(_,objective,concepts) in enumerate(MODULES,1):
 for v in range(3):
  cid=len(CASES)+1
  labels=[['Identidade do método','Fonte do critério','Rastreio da revisão','Responsável pela conferência'],['Objetivo de aprendizagem','Atividade aplicada','Rubrica da prática','Registro de participação'],['Fonte da informação','Contexto do registro','Versão do arquivo','Conferência do anexo']][v]
  rows=[dict(id=f'MX{cid:02d}-L{i+1}',label=t) for i,t in enumerate(labels)]
  cols=[dict(id=f'MX{cid:02d}-C{i+1}',label=t) for i,t in enumerate(['Dossiê proposto','Registro complementar','Diligência prevista'])]
  states=['P','?','A','?','P','?','P','A','?','?','P','A']
  cells=[dict(row=rows[i]['id'],col=cols[j]['id'],state=states[i*3+j],reason='Vínculo didático a justificar e verificar.' if states[i*3+j]=='P' else 'Ausência declarada apenas no cenário fictício.' if states[i*3+j]=='A' else '',source='Exercício fictício, sem evidência real' if states[i*3+j]!='?' else '') for i in range(4) for j in range(3)]
  c=dict(id=cid,module=m,title=f'Interface {cid:02d}',rows=rows,cols=cols,cells=cells);CASES.append(c)
  axes='Linhas: '+'; '.join(x['id']+': '+x['label'] for x in rows)+'. Colunas: '+'; '.join(x['id']+': '+x['label'] for x in cols)
  table='; '.join(e['row']+' × '+e['col']+': '+e['state'] for e in cells)
  for st,label in enumerate(['Definir conjuntos e pergunta','Declarar legenda e marcações','Justificar células e fontes','Reconciliar e interpretar limites','Planejar revisão e diligências']):
   concept=concepts[(st+v)%5]
   if st==0:blocks=[('Conceito para aplicar',concept),('Dossiê inteiramente fictício',f'Oficina Interface {cid:02d}, perspectiva do módulo {m}. Matriz L com quatro linhas e três colunas. Não há medição, ocorrência ou evidência real.'),('Eixos e identidade',axes+'.'),('Fronteira e lacunas','O exercício explora a relação proposta entre itens e referências de apoio. Documentos reais, requisitos específicos e responsáveis não foram fornecidos.'),('Sua atividade','Escreva a pergunta e explique o significado de um cruzamento. Identifique uma referência necessária sem inventar documento.')]
   elif st==1:blocks=[('Conceito para aplicar',concept),('Legenda desta edição','P = Relação proposta, A = Ausência declarada no cenário, ? = Não examinada. Os estados são qualitativos e não têm pesos numéricos.'),('Tabela equivalente',table+'.'),('Limite da marcação','P não comprova atendimento. A não é inferência automática a partir de uma célula vazia. ? preserva uma lacuna e não equivale a zero.'),('Sua atividade','Escolha três células com estados diferentes e explique a distinção. Reescreva uma legenda ambígua sem transformá-la em pontuação.')]
   elif st==2:blocks=[('Conceito para aplicar',concept),('Relação a esclarecer',cells[0]['row']+' × '+cells[0]['col']+' tem estado P. O vínculo do exemplo é uma proposta didática, sem fonte de campo confirmada.'),('Justificativa e fonte','Explique por que os dois itens se relacionariam, em qual condição e qual registro poderia sustentar ou contrariar a marcação. Uma referência genérica não encerra a verificação.'),('Ausência declarada','Para células A, descreva fronteira e fundamento. Mantenha a possibilidade de revisão se a pergunta ou os documentos disponíveis mudarem.'),('Sua atividade','Registre justificativa, fonte necessária e contraprova para uma célula P e uma A. Não apresente a diligência proposta como executada.')]
   elif st==3:blocks=[('Conceito para aplicar',concept),('Reconciliação da proposta','Doze células únicas: Quatro P, três A e cinco ?. Soma dos estados = 12. Cada ID de linha e coluna identifica um único cruzamento.'),('Leitura limitada','A linha ou coluna com mais P não representa maior risco, importância ou eficácia. Muitas ? indicam lacunas, sem demonstrar falha de processo.'),('Mudança de universo','Adicionar ou retirar um eixo altera o número de cruzamentos. Compare versões preservando IDs e escopo, sem somar códigos qualitativos.'),('Sua atividade','Confira os totais e compare uma linha com uma coluna. Declare o que continua sem demonstração apesar de a soma fechar.')]
   else:blocks=[('Conceito para aplicar',concept),('Dossiê para revisão',f'Preserve os quatro IDs de linha e três de coluna da oficina {cid:02d}, doze estados, legenda, justificativas, fontes necessárias e versões.'),('Plano de diligências','Defina pergunta, fonte, responsável por papel e prazo proposto. Prioridade requer critério próprio, sem ranking automático pelo número de marcas.'),('Decisão e limites','Matriz qualitativa não comprova conformidade, causalidade ou segurança. Mudanças operacionais exigem procedimentos e responsáveis competentes.'),('Sua atividade','Entregue matriz e registro por célula, com lacunas e próximos passos. O rascunho local é formativo e não gera nota oficial ou certificado.')]
   n=len(PAGES)+1;PAGES.append(dict(number=n,module=m,case=cid,stage=st,title=c['title']+' - '+label,blocks=blocks,diagram=f'assets/estudo-{n:03d}.svg'))
SOURCES=[dict(institution='American Society for Quality (ASQ)',title='What is a Matrix Diagram?',url='https://asq.org/quality-resources/matrix-diagram',consulted='2026-12-04',read='Referência conceitual à relação entre conjuntos e ao formato L. Textos, legenda, modelos e exercícios autorais.',scope='O laboratório implementa matriz L qualitativa. Não implementa matriz de risco, priorização ponderada, RACI ou comprovação causal.')]
