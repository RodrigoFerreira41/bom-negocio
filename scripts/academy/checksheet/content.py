"""QSMS-011. Todos os dados e cenários são fictícios; exemplos e modelos autorais."""
MODULES=[]
def module(t,o,s):MODULES.append((t,o,s.split('\n')))
module('Finalidade e escolha da folha','Distinguir coleta estruturada de simples confirmação de tarefas.', '''A folha de verificação organiza observações repetidas para responder a uma pergunta. Defina o que será contado, em qual contexto e para qual decisão. Preencher um formulário sem finalidade produz volume de registros, mas pode não esclarecer o problema.
Uma lista de tarefas concluídas não é automaticamente uma folha de coleta de frequências. Checklist e check sheet podem ter aparências parecidas, porém cumprem funções diferentes. Declare a finalidade e os dados que o modelo deve produzir.
Contar ocorrências é diferente de contar unidades com ocorrência. Um pacote pode apresentar dois tipos de problema. Registre se cada linha representa o pacote, cada problema observado ou cada oportunidade de verificação.
O modelo precisa ser simples para quem observa e suficientemente claro para quem analisa. Comece com poucos campos relevantes, teste a compreensão e ajuste a versão antes de ampliar a coleta.
Uma folha preenchida demonstra os registros disponíveis e seu alcance. Não comprova, por si, causalidade, ausência de risco, conformidade integral ou eficácia de uma ação. Mantenha essas limitações ao comunicar resultados.''')
module('Definições operacionais e categorias','Tornar os critérios de classificação compreensíveis e verificáveis.', '''Uma definição operacional descreve como reconhecer e registrar o evento. Termos como inadequado ou atrasado exigem uma referência concreta, um marco e uma regra. Sem isso, dois observadores podem contar situações diferentes com o mesmo rótulo.
Categorias devem ter significado estável. Identificação ausente e identificação ilegível podem exigir registros distintos. Se forem agrupadas, explique a decisão e preserve a possibilidade de análise necessária ao objetivo.
Defina quando duas marcações representam o mesmo evento. Uma segunda conferência do mesmo item não deve gerar nova ocorrência automaticamente. Use um identificador ou uma regra de reconciliação adequada ao caso.
Uma categoria outros pode receber situações não previstas, mas precisa de descrição suficiente para revisão. Seu crescimento pode indicar classificação insuficiente. Não redistribua registros antigos sem preservar a regra e a versão usadas.
Diferencie ausência de evento, evento não observado e observação não realizada. Campo vazio não equivale a zero. A folha deve permitir comunicar essas situações sem inventar resultado.''')
module('Plano de coleta e exposição','Definir população, período, amostra e oportunidade.', '''Delimite população e período. Dados de uma base não representam automaticamente todas as unidades offshore. Declare quais demandas, locais e horários ficaram dentro e fora da coleta.
Uma amostra por conveniência pode ser útil para testar o formulário, mas limita generalizações. Registre como os itens foram escolhidos, inclusive situações em que não foi possível observar a atividade.
O denominador descreve as oportunidades ou unidades efetivamente examinadas conforme a regra. Programar vinte verificações e realizar quinze não autoriza usar vinte como número de unidades observadas sem explicar o indicador.
Exposição desigual exige cuidado. O turno com mais ocorrências pode ter processado mais unidades. Preserve os denominadores por grupo antes de atribuir pior desempenho a uma equipe.
Defina responsável funcional, frequência, canal e condição de interrupção da coleta. Observar não autoriza entrar em área perigosa, interferir no trabalho ou remover barreira para conseguir um registro.''')
module('Desenho da folha e registro no momento','Construir campos claros e minimizar transcrição.', '''Organize o formulário para registrar o evento de modo direto. Campos devem ter rótulo, unidade quando aplicável e instrução de preenchimento. Evite códigos que só o autor do modelo consegue interpretar.
Use categorias nas linhas e períodos ou estratos nas colunas quando isso responder à pergunta. O layout deve facilitar contagem e totalização, mantendo disponível o critério usado em cada célula.
Sempre que possível, registre na fonte e no momento da observação. Transcrição posterior pode introduzir esquecimento ou duplicação. Quando houver atraso, identifique a origem e o alcance do registro reconstruído.
Um total de linha deve corresponder às células somadas, e o total geral deve ser reconciliável com os registros. Essa coerência aritmética não demonstra que a coleta foi completa ou que a classificação estava correta.
Teste legibilidade, espaço e uso em campo antes de adotar o modelo. Uma folha visualmente elegante pode ser difícil de preencher com luvas ou em tela pequena. O teste documental do curso não substitui essa validação real.''')
module('Qualidade, rastreabilidade e divergências','Conservar dados originais e tratar inconsistências.', '''Cada registro deve poder ser relacionado à sua origem, período e regra. Identificadores fictícios são suficientes para os exercícios; dados reais precisam de proteção proporcional e acesso autorizado.
Não apague um registro divergente apenas para fechar um total. Investigue a origem da diferença e documente a correção, preservando a informação anterior quando necessário para auditoria.
Se dois observadores classificarem o mesmo item de forma diferente, revise a definição e as condições de observação. Concordância aparente obtida por copiar respostas não comprova compreensão do critério.
Ausência de registro pode representar falha de coleta, atividade não realizada ou evento não observado. Essas possibilidades exigem esclarecimento. Não use zero para esconder uma lacuna.
Controle duplicidade conforme a unidade definida. Registros repetidos podem resultar de reenvio ou nova inspeção legítima. Identifique o caso antes de excluir, mantendo a regra e o histórico de conciliação.''')
module('Estratificação e comparação de grupos','Separar dados sem confundir exposição e explicação.', '''Estratificar significa separar registros em grupos pertinentes à pergunta, como turno, local ou família de item. Planeje os campos antes da coleta para evitar depender de informação que não foi registrada.
Comparar grupos exige o mesmo critério e referências temporais compatíveis. Quando a regra muda, identifique a versão e avalie se a comparação ainda é válida.
Uma diferença de frequência entre turnos descreve os dados coletados, mas não demonstra causa. Examine volume, composição das tarefas, oportunidade e condições de observação antes de propor explicações.
Categorias sobrepostas podem permitir várias marcações para a mesma unidade. Informe essa regra ao apresentar os totais. Somar frequências não equivale necessariamente a contar unidades distintas.
Agregação pode ocultar padrões relevantes, enquanto grupos muito pequenos podem sugerir diferenças instáveis. Apresente a quantidade observada e os limites, sem escolher apenas a divisão que favorece uma conclusão.''')
module('Frequência, proporção e taxa','Calcular medidas com numerador e denominador compatíveis.', '''Frequência absoluta é a quantidade de registros segundo a regra. Ao convertê-la em proporção, indique o denominador. Número sem unidade ou sem população pode ser interpretado de maneiras incompatíveis.
Com vinte unidades observadas e quatro unidades distintas com problema, a proporção é 4/20, ou 20%. Se essas quatro unidades somarem seis problemas, a taxa será seis ocorrências em vinte unidades, ou trinta por cem unidades.
Ocorrências por cem unidades não são necessariamente a porcentagem de unidades afetadas. Uma unidade pode gerar mais de uma ocorrência, e a taxa pode ultrapassar cem sem que mais de cem por cento das unidades existam.
Uma porcentagem só é interpretável com critério e denominador. Zero ocorrências em zero unidades observadas não constitui uma taxa de zero; o resultado está indefinido para essa divisão.
Contagens pequenas e períodos curtos merecem interpretação proporcional ao alcance. Este curso não transforma uma folha isolada em estudo de capacidade, teste de hipótese ou demonstração estatística de estabilidade.''')
module('Representação gráfica e priorização','Apresentar frequências sem fabricar relações causais.', '''Um gráfico deve indicar medida, unidade, período e fonte. No material, todos os dados são fictícios. As barras ajudam a comparar categorias, sem comprovar por que os eventos ocorreram.
Preserve a mesma escala ao comparar contagens no mesmo painel. Um eixo truncado ou escalas diferentes podem exagerar diferenças. Identifique limites do gráfico em vez de confiar somente no aspecto visual.
Para priorizar categorias por frequência, mantenha a regra de contagem e o significado do total. Uma categoria frequente pode ter impacto menor do que outra rara; frequência não substitui avaliação de gravidade ou de risco.
Um Pareto exige ordenação e cálculo acumulado coerentes com a medida escolhida. Somar categorias sobrepostas pode ser aceitável para ocorrências, mas não autoriza chamar esse total de unidades distintas.
O gráfico deve continuar compreensível sem cor. Use rótulos, legenda e alternativa tabular. Não remova categorias ou períodos desfavoráveis apenas para tornar a apresentação mais atraente.''')
module('Ações, acompanhamento e controle de versão','Relacionar dados a decisões sem declarar eficácia sem evidência.', '''A coleta pode indicar onde investigar, mas uma recomendação precisa de fundamento adicional. Diferencie triagem por frequência, hipótese de mecanismo e decisão técnica autorizada.
Defina a condição-alvo, o responsável funcional e o critério de acompanhamento. Uma ação genérica sem relação com os dados pode ser realizada sem alterar o problema que motivou a coleta.
Para comparar antes e depois, preserve critérios, período e exposição pertinentes. Se a regra de registro mudou junto da ação, a diferença observada pode não representar melhora comparável.
A ausência de evento durante período sem atividade não demonstra eficácia. Registre oportunidades reais de observação e mantenha a verificação de resultado pendente quando necessário.
Identifique versão e estado do formulário. Alterações em categorias e instruções precisam ser comunicadas e registradas para não misturar dados produzidos por regras diferentes como se fossem equivalentes.''')
module('Oficina de coleta offshore','Entregar folha, dicionário de dados, cálculo e limites.', '''A oficina Costa Sul utiliza dados inteiramente fictícios. Entregue pergunta de coleta, definição de evento, unidade observada, período, categorias e estratos, mantendo as diferenças entre ocorrências e unidades afetadas.
Preencha a folha segundo as regras do dossiê e reconcilie os totais por categoria e turno. Informação ausente deve permanecer identificada como tal, sem ser convertida em observação executada.
Calcule a proporção de unidades afetadas e a taxa de ocorrências por cem unidades, usando os denominadores correspondentes. Registre a fórmula para que outra pessoa possa reproduzir a conta.
Elabore gráfico e comentário técnico limitados aos dados. Apresente uma pergunta de investigação e um plano de acompanhamento, sem atribuir culpa ou causalidade pela frequência de uma categoria.
A revisão formativa examina definição, desenho, rastreabilidade, cálculo e interpretação. A exportação da atividade local não produz nota oficial nem certificado; aprovação depende do fluxo acadêmico habilitado.''')
RAW='''Identificação de volumes|Volume conferido|Falha de identificação|Expedição da base|Ausente|Ilegível|Divergente
Conferência documental|Pacote analisado|Pendência documental|Planejamento offshore|Revisão ausente|Campo incompleto|Anexo faltante
Rota de inspeção|Ponto observado|Condição registrada|Convés fictício|Obstrução|Contaminação|Sinalização ilegível
Critério de atraso|Entrega acompanhada|Atraso segundo marco acordado|Recebimento da base|Janela A|Janela B|Janela C
Definições de embalagem|Embalagem examinada|Defeito visual observado|Armazenamento|Rasgo|Amassamento|Umidade externa
Marcações sobrepostas|Relatório conferido|Pendência no relatório|Controle da qualidade|Identificação|Referência|Assinatura ausente
População da coleta|Pedido observado|Devolução de pedido|Programação de serviços|Descrição|Quantidade|Prazo indefinido
Amostra piloto|Etiqueta observada|Dificuldade de leitura|Ponto de expedição|Contraste|Tamanho|Posição
Exposição por turno|Solicitação examinada|Necessidade de esclarecimento|Coordenação da base|Escopo|Recurso|Critério de aceite
Layout da folha|Registro analisado|Falha de preenchimento|Sala de planejamento|Data|Código|Unidade
Registro na fonte|Movimentação acompanhada|Evento de espera registrado|Interface logística|Confirmação|Transporte|Documento
Conciliação de totais|Ficha revisada|Inconsistência na ficha|Gestão QSMS|Soma|Duplicidade|Categoria
Origem do registro|Entrada conferida|Lacuna de rastreabilidade|Recepção documental|Origem|Período|Regra
Classificação entre observadores|Item inspecionado|Divergência de classificação|Oficina documental|Tipo A|Tipo B|Indeterminado
Reenvio e duplicação|Protocolo examinado|Registro a conciliar|Gestão de demandas|Reenvio|Nova inspeção|Referência repetida
Separação por local|Pacote examinado|Pendência identificada|Bases fictícias Norte e Sul|Etiqueta|Documento|Embalagem
Mudança de critério|Formulário revisado|Necessidade de reclassificação|Equipe de análise|Regra antiga|Regra nova|Sem versão
Famílias de itens|Conjunto conferido|Diferença observada|Área de separação|Família A|Família B|Família C
Unidade e ocorrência|Dossiê analisado|Pendência por categoria|Documentação offshore|Cadastro|Revisão|Anexo
Taxa com exposição|Volume inspecionado|Ocorrência registrada|Conferência de embarque|Integridade|Rótulo|Lacre
Período sem atividade|Demanda examinada|Pendência observada|Janela logística fictícia|Critério A|Critério B|Critério C
Gráfico de frequência|Requisição revisada|Defeito de informação|Suprimentos da base|Descrição|Especificação|Código
Ordenação de categorias|Pedido conferido|Motivo de devolução|Planejamento integrado|Incompleto|Divergente|Sem referência
Escalas e leitura|Observação registrada|Falha de consistência|Painel QSMS|Unidade|Fonte|Período
Triagem de prioridades|Registro avaliado|Necessidade de análise|Reunião de melhoria|Material|Informação|Interface
Antes e depois|Documento examinado|Pendência de emissão|Controle documental|Título|Revisão|Identificação
Versão da folha|Ficha recebida|Divergência de regra|Base Costa Sul|Categoria|Instrução|Identificador
Oficina Costa Sul|Pacote examinado|Ocorrência de pendência|Mobilização fictícia|Campo incompleto|Revisão ausente|Anexo divergente
Revisão por pares|Linha de coleta revisada|Necessidade de esclarecimento|Equipe da oficina|Unidade|Critério|Duplicidade
Encerramento rastreável|Resumo analisado|Lacuna na conclusão|Gestão da oficina|Denominador|Fonte|Limite'''
CASES=[]
for i,row in enumerate(RAW.splitlines()):
 title,unit,event,where,c1,c2,c3=row.split('|');counts=[3+i%5,2+i%3,1+i%2];total=sum(counts);n=20+i*3;affected=total-1
 context=f'Na base ou unidade offshore fictícia Costa Sul, a equipe observa {unit.lower()} para registrar {event.lower()} em {where.lower()}. Período didático: Um ciclo de coleta com dois turnos. Foram examinadas {n} unidades; {affected} unidades distintas tiveram ao menos uma ocorrência, somando {total} ocorrências nas três categorias. Mais de uma categoria pode atingir a mesma unidade.'
 CASES.append(dict(id=i+1,module=i//3+1,title=title,unit=unit,event=event,where=where,categories=[c1,c2,c3],counts=counts,n=n,affected=affected,total=total,context=context,effect=f'{total} ocorrências em {affected} unidades afetadas, entre {n} unidades observadas.',record=f'Fonte fictícia FV-{i+1:02d}: '+', '.join(f'{c}: {v}' for c,v in zip([c1,c2,c3],counts))+'.',comparison='Verificar a definição, as unidades distintas, os estratos e o período antes de comparar frequências.',counter='Os dados não demonstram causa, culpabilidade, estabilidade estatística ou eficácia de mudança.',action='Definir pergunta de investigação e acompanhamento coerentes com as categorias e a exposição.',efficacy='Preservar critério, denominador, fonte e período; medir resultado após alteração autorizada.',hypotheses=[dict(text='Diferenças de frequência exigem investigação, não conclusão automática de causa.')],occurrence=event,escape='Alcance limitado ao ciclo fictício e à regra declarada.'))
assert len(CASES)==30 and len(MODULES)==10 and all(len(m[2])==5 for m in MODULES)
