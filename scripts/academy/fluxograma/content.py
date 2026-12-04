"""QSMS-010. Redação própria e oficina complementar aos cenários fictícios Mar Azul."""
from pathlib import Path
import importlib.util
spec=importlib.util.spec_from_file_location('mapa_cenarios',Path(__file__).resolve().parents[1]/'mapa-processos/content.py');base=importlib.util.module_from_spec(spec);spec.loader.exec_module(base)
MODULES=[]
def module(t,o,s):MODULES.append((t,o,s.split('\n')))
module('Finalidade, escopo e nível do fluxo','Definir pergunta, início e término do desenho.', '''Um fluxograma comunica o caminho de um trabalho. Antes de escolher símbolos, defina para quem ele serve e qual decisão deve esclarecer. Uma instrução para executar tarefa e uma visão gerencial podem exigir detalhes diferentes.
Identifique um evento inicial observável e uma condição final verificável. Pedido chegou e pedido foi aceito são marcos diferentes. A fronteira escolhida precisa ser mantida nas decisões, registros e indicadores associados.
Escolha um nível consistente: Processo, atividade ou tarefa. Misturar uma macroetapa com cada clique de outro setor cria uma falsa equivalência. Quando precisar aprofundar, use uma referência a um subprocesso identificado.
Uma caixa deve descrever algo que alguém realiza ou um estado reconhecível. Termos amplos como operação normal podem esconder diversas atividades. Use verbo e objeto nas ações e explicite o resultado esperado.
O desenho deve distinguir o trabalho observado da proposta futura. Uma figura bem apresentada não comprova que a rotina ocorre como desenhada. Registre fontes, versão e pontos ainda não confirmados.''')
module('Símbolos e legenda','Usar formas com significado explícito e consistente.', '''Nesta convenção didática, caixas representam ações e losangos representam decisões. Início e término são identificados por texto, mesmo quando o formato não os diferencia. A legenda textual acompanha o desenho e deve continuar compreensível sem cor.
Uma seta indica o sentido de leitura e a passagem entre etapas. Ela não comprova transmissão, aprovação ou causalidade. Quando a passagem exige uma condição, escreva essa condição junto ao caminho.
Entrada, saída e registro não são a mesma coisa. Receber um pedido é ação, pedido é informação de entrada e protocolo é um registro dessa recepção. Separe esses elementos quando a distinção importar para o uso.
O uso de símbolos reconhecíveis ajuda a leitura, mas não autoriza declarar conformidade a uma norma de notação. Esta formação apresenta fluxogramas didáticos; não equivale à certificação em BPMN ou à validação de um modelo executável.
Uma legenda deve explicar as formas e também o estado do modelo. Proposto, observado e aprovado são condições diferentes. Não use apenas a cor verde para transmitir que uma etapa tem aprovação real.''')
module('Sequência e conectores','Representar passagens sem saltos e cruzamentos ambíguos.', '''Leia o fluxo no sentido das setas e pergunte qual informação permite iniciar cada atividade. Se uma etapa recebe uma saída que nenhuma anterior produziu, existe uma lacuna a esclarecer.
Evite cruzar linhas de modo que pareçam uma junção. Reorganize o espaço ou use um conector identificado. Um conector só funciona quando sua origem e seu destino podem ser localizados sem adivinhação.
Cada caminho iniciado deve terminar, retornar de forma justificada ou remeter a outro fluxo identificado. Uma seta solta não informa se o trabalho foi cancelado, concluído ou simplesmente esquecido no desenho.
A ordem gráfica pode diferir da sequência temporal se o diagrama estiver organizado por raias. Setas e rótulos precisam preservar a lógica. Não conclua que a atividade da esquerda sempre acontece primeiro quando a ligação mostra outro caminho.
Para validar a sequência, percorra uma demanda fictícia e registre a informação disponível em cada ponto. Não invente um documento ou uma aprovação apenas para tornar o percurso possível.''')
module('Decisões, critérios e caminhos','Definir perguntas e saídas verificáveis.', '''Uma decisão deve conter uma pergunta que possa ser respondida no contexto do fluxo. Pedido atende aos critérios é mais útil quando os critérios e a fonte estão identificados. A decisão não cria, por si, uma exigência legal.
Rotule as saídas com condições mutuamente compreensíveis. Sim e Não podem servir quando o critério é binário. Quando existirem mais categorias, explicite cada uma e trate valores fora do domínio previsto.
Dado ausente não equivale a Não nem a aprovação. Defina um caminho de esclarecimento, suspensão ou tratamento conforme autoridade competente. Não habilite automaticamente uma entrega apenas porque um campo está vazio.
Um critério precisa de referência, responsável pela decisão e evidência de aplicação. Se as três partes não estiverem definidas, registre a pendência no modelo proposto antes de apresentá-lo como rotina aprovada.
Para testar o losango, use ao menos um caso que satisfaça o critério e outro que não satisfaça. Acrescente um caso indeterminado quando faltar informação. O objetivo é verificar o caminho, sem executar uma operação real.''')
module('Retornos, exceções e encerramentos','Tratar devolução, cancelamento e falha com rastreabilidade.', '''Um retorno deve informar o motivo e o destinatário. Devolver ao início sem registrar a pendência pode criar um ciclo interminável. Indique o que precisa mudar para permitir nova análise.
Estabeleça uma condição de saída dos ciclos. Prazo, escalonamento ou decisão de cancelamento podem ser necessários conforme o contexto. São propostas a validar; o curso não impõe número universal de tentativas.
Um caminho de cancelamento precisa alcançar as interfaces afetadas. Encerrar o pedido no sistema de origem pode deixar transporte ou recurso reservado. Identifique a informação que deve chegar a cada destinatário.
Falha técnica e reprovação de negócio são situações diferentes. Uma mensagem que não foi transmitida não significa que o pedido foi recusado. Mantenha estados distintos e um responsável pelo tratamento.
Um término pode representar entrega aceita, desistência ou encaminhamento para outro processo. Nomeie o resultado específico em vez de usar a mesma palavra fim para situações com efeitos diferentes.''')
module('Raias, papéis e interfaces','Organizar responsabilidades sem atribuir alçadas indevidas.', '''Raias mostram quem executa as atividades segundo um critério definido. Podem representar papéis, áreas ou sistemas. Evite misturar esses critérios no mesmo nível sem uma legenda que explique a escolha.
Quando o fluxo cruza uma raia, descreva a entrega e o aceite esperado. O cruzamento de uma linha não comprova que o destinatário recebeu informação suficiente para continuar.
Execução, verificação e aprovação podem pertencer a papéis diferentes. O fluxograma precisa respeitar as alçadas reais e os controles aplicáveis. Não atribua ao autor do desenho autoridade que ele não possui.
Um sistema pode apoiar uma decisão, mas sua regra e seu tratamento de falha precisam estar visíveis. Não use automação como uma caixa que encerra perguntas sobre confirmação ou responsabilidade.
O dono do fluxo mantém coerência e acompanha o resultado; isso não significa executar todas as etapas. Identifique também quem valida alterações e quem recebe a versão atualizada.''')
module('Registros, controles e segurança da informação','Relacionar etapas a critérios e evidências adequados.', '''Um ponto de controle precisa de finalidade e critério. Posicioná-lo no desenho não demonstra que foi implantado ou executado. Declare qual registro permitirá verificar sua aplicação.
Preserve informações mínimas para identificar a demanda e rastrear a decisão. Mais dados não significam melhor controle. Nos exercícios, não use dados pessoais, documentos confidenciais nem credenciais reais.
Quando um arquivo muda de revisão, o fluxo deve indicar como o destinatário identifica a versão aplicável. Não substitua silenciosamente documentos históricos nem atribua vigência a uma versão não aprovada.
Restrições de segurança e janelas operacionais podem justificar espera. Um redesenho para reduzir tempo não autoriza eliminar barreiras ou executar tarefa sem competência e autorização aplicáveis.
Uma referência normativa ou contratual precisa de identificação e aplicabilidade verificadas. Quando não estiver disponível, registre requisito a confirmar em vez de inventar número, código ou obrigação.''')
module('Verificação por cenários e evidências','Testar cobertura dos caminhos e registrar limitações.', '''Use uma tabela de cenários com entrada, condição, caminho esperado e resultado observado na oficina. Mantenha esses campos separados para que uma expectativa não seja apresentada como teste executado.
O caminho normal é apenas parte da verificação. Examine devolução, informação ausente, cancelamento e falha técnica quando forem pertinentes. A quantidade de testes depende das decisões e interfaces do fluxo.
Cada resultado precisa de evidência compatível com o ambiente. Percorrer um desenho em sala comprova a revisão documental, não a confiabilidade de um sistema em produção ou a segurança de uma operação offshore.
Ao encontrar caminho sem destino ou critério contraditório, preserve a versão anterior e registre a correção proposta. Alterar o modelo após o teste exige verificar novamente os caminhos afetados.
Cobrir todas as setas conhecidas não comprova que todos os riscos foram identificados. Registre escopo, premissas e exceções não avaliadas para evitar uma conclusão mais ampla do que a evidência.''')
module('Melhoria, medição e controle de versões','Redesenhar o fluxo com critérios de aceite e acompanhamento.', '''Uma melhoria deve responder a um problema observado. Indique qual etapa ou transferência será alterada e qual resultado se espera. Não redesenhe somente para reduzir a quantidade de caixas.
Compare versões atual e futura sem misturá-las. Uma proposta pode ser coerente documentalmente e ainda depender de recursos, comunicação e validação competente antes de entrar em uso.
Defina indicadores com unidade, fonte e fronteira. Número de caixas não mede sozinho eficiência. Tempo e devolução precisam considerar a população, o período e as condições da comparação.
Após implantar uma mudança autorizada, verifique entrega, resultado e efeitos adversos. Publicar um fluxograma novo demonstra publicação; não prova que as pessoas passaram a utilizá-lo nem que o processo melhorou.
O controle de versões deve permitir localizar o modelo vigente e recuperar o histórico. Identificação, responsável, data e estado de aprovação reduzem a possibilidade de usar um desenho antigo como instrução atual.''')
module('Oficina de fluxo documental offshore','Entregar fluxo com critérios, exceções e testes.', '''A oficina utiliza os cenários fictícios Mar Azul como exercícios complementares ao curso Mapa de Processos. Aqui o foco é a lógica de decisões, saídas e retornos, sem alegar que os mesmos dados constituem novas ocorrências reais.
Defina início, ações, decisões, papéis, registros e términos. Use identificadores estáveis e legendas. Quando faltar um critério de aceite, descreva a pergunta e a fonte necessária para validá-lo.
Prepare os cenários Sim, Não e Indeterminado para a decisão central. Registre o caminho esperado e percorra o desenho documentalmente. Não afirme teste de sistema ou operação a partir desse exercício.
A entrega final deve separar fluxo atual, futuro proposto, tabela de testes e pendências. A autoavaliação ajuda a revisar a coerência, mas não gera nota oficial nem autorização operacional.
Antes da entrega, confira que nenhum retorno fica sem destinatário e nenhum término oculta uma pendência. Aprovação oficial exige o fluxo acadêmico habilitado e avaliação da prática por responsável autorizado.''')
RULES='''Campos mínimos do pedido estão completos?|Encaminhar à programação|Devolver ao solicitante com campos faltantes
Revisão técnica do pacote está identificada?|Preparar distribuição rastreável|Solicitar identificação da revisão
Destinatário confirmou o recebimento?|Encerrar a transferência documental|Manter confirmação pendente
Conexão entre compra e recebimento está descrita?|Validar a interface no modelo|Levantar a entrega ausente
Referências de data são compatíveis?|Continuar conferência documental|Conciliar as datas de corte
Usuário confirmou disponibilidade do instrumento?|Confirmar a agenda proposta|Reprogramar com o usuário
Descrição da requisição permite conferência?|Aceitar para análise de suprimento|Pedir esclarecimento da descrição
Identificação atende ao uso do destinatário?|Encaminhar volume identificado|Revisar identificação com recebedor
Confirmação de coleta foi recebida?|Conciliar o registro de coleta|Tratar confirmação pendente
Aprovação necessária está registrada?|Prosseguir conforme alçada|Manter envio bloqueado e esclarecer
Escopo da inspeção está definido?|Programar análise do serviço|Retornar para completar o escopo
Cancelamento chegou a todas as interfaces?|Encerrar o pedido cancelado|Notificar interfaces ainda pendentes
Papel de liberação está acordado?|Registrar decisão pelo papel autorizado|Validar responsabilidade antes de liberar
Há responsável pelo resultado de ponta a ponta?|Acompanhar a entrega integrada|Definir governança do acompanhamento
Sistema de destino confirmou processamento?|Registrar transmissão concluída|Tratar falha e evitar duplicação
Revisão de uso está claramente identificada?|Disponibilizar a referência aplicável|Esclarecer qual versão deve ser usada
Condições de recurso foram confirmadas?|Encaminhar ao planejamento autorizado|Registrar indisponibilidade e encaminhar
Aceitação foi avaliada além do recebimento?|Registrar o resultado do aceite|Solicitar avaliação de conformidade
Marcos de início e fim usam a mesma fronteira?|Calcular o tempo delimitado|Rever a definição dos marcos
Indicador distingue pacote e ciclo de devolução?|Calcular a medida definida|Corrigir a unidade de contagem
Prazo e conformidade são acompanhados juntos?|Revisar desempenho com equilíbrio|Complementar os indicadores
Estado atual foi separado da proposta futura?|Submeter versões distintas à revisão|Reclassificar passos ainda não praticados
Motivo da espera foi examinado?|Classificar conforme evidência|Levantar restrição antes de propor remoção
Escala de priorização foi explicada?|Registrar a decisão fundamentada|Definir critério antes de pontuar
Existe somente uma versão identificada como vigente?|Orientar uso pelo canal definido|Resolver conflito de versões
Devolução e cancelamento foram percorridos no teste?|Registrar cobertura documental|Testar os caminhos omitidos
Há dados de implantação e de resultado?|Avaliar eficácia dentro do alcance|Manter verificação de resultado aberta
Entrada do caso Mar Azul atende aos critérios?|Seguir o fluxo de mobilização proposto|Devolver e registrar a pendência
Teste da proposta futura tem critério de aceite?|Encaminhar oficina documental|Definir cenário e aceitação antes do teste
Indicadores finais possuem fonte e responsável?|Entregar dossiê com rastreabilidade|Completar o plano de levantamento'''
CASES=[]
for i,(old,row) in enumerate(zip(base.CASES,RULES.splitlines())):
 c=dict(old);condition,yes,no=row.split('|')
 c.update(title='Fluxo: '+old['title'],condition=condition,yes=yes,no=no,unknown='Manter decisão indeterminada, solicitar a informação faltante e registrar responsável pelo esclarecimento.',effect=old['effect'],context=old['context']+' Exercício complementar: Desenhar e testar a decisão central sem alterar operação real.',comparison='Validar a referência do critério: '+condition,action='Revisar o fluxo para explicitar os caminhos e os estados de informação.',steps=['Receber demanda','Examinar critério','Encaminhar conforme decisão','Registrar resultado'])
 CASES.append(c)
assert len(CASES)==30 and all(len(m[2])==5 for m in MODULES)
