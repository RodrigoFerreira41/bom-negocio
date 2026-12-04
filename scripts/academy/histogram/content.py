MODULES=[]
def module(t,o,s):MODULES.append((t,o,s.splitlines()))
module('O que o histograma descreve','Delimitar variável e alcance.', '''Um histograma agrupa valores numéricos em intervalos e apresenta sua distribuição. A pergunta precisa identificar a variável, a unidade e o conjunto observado, antes de escolher o número de classes ou interpretar o formato.
Categorias nominais, como motivo da pendência, não são intervalos numéricos. Use uma representação de categorias para esse caso. Ordenar nomes por frequência não transforma um Pareto em histograma.
A posição horizontal tem significado quantitativo. Preserve a ordem dos intervalos e a escala da variável. Reordenar classes pela altura das barras destrói a representação da distribuição e impede interpretar distância entre valores.
O conjunto observado pode ser uma amostra de oportunidades selecionadas. Registre como ocorreu a seleção. O gráfico não corrige exclusões, perdas, mistura de unidades ou falta de representatividade do levantamento.
A descrição da distribuição não identifica mecanismo causal. Uma forma aparentemente familiar deve gerar perguntas e comparação com fontes, sem concluir diagnóstico, estabilidade ou conformidade apenas pelo aspecto visual.''')
module('Medição, unidade e registro','Preparar valores rastreáveis.', '''Defina o mensurando e a unidade antes da coleta. Um tempo de espera precisa de marcos de início e fim, enquanto uma dimensão requer referência e método. Números sem definição não constituem medidas comparáveis.
A resolução do instrumento e a regra de arredondamento afetam os valores registrados. Concentração em múltiplos de uma unidade pode refletir a forma de registro. Não atribua esse padrão automaticamente ao processo físico.
Dado ausente não é zero. Zero pode ser um resultado válido de uma variável, mas exige observação. Preserve a identificação da lacuna e a razão conhecida, sem preencher para aumentar artificialmente o tamanho do conjunto.
Verifique unidade, transcrição e identidade do registro antes de remover um valor incomum. Um valor extremo pode ser erro ou observação legítima. A decisão exige fonte e critério, preservando a versão original para auditoria.
Não combine medidas incompatíveis em um único eixo. Conversões precisam de regra explícita, rastreável e adequada à grandeza. As medições deste curso são fictícias e não definem tolerância ou instrução operacional.''')
module('Amplitude e limites das classes','Escolher cobertura completa.', '''Calcule o mínimo e o máximo como descrições do conjunto. A amplitude observada é máximo menos mínimo, sem representar tolerância, incerteza instrumental ou variação futura garantida do processo.
Escolha limites que cubram todos os valores. Se o domínio for definido previamente, um valor fora dele precisa de mensagem ou registro específico. Não omita a observação apenas para manter um gráfico esteticamente equilibrado.
Nesta edição as classes têm larguras iguais. A largura resulta da diferença entre limite superior e inferior dividida pelo número de classes. Registre esse número e os limites para que outra pessoa consiga reproduzir a contagem.
Um conjunto constante tem amplitude observada zero. É necessário definir um intervalo de exibição com largura positiva, sem inventar dispersão nos dados. A calculadora exige limites escolhidos explicitamente para esse caso.
Limites arredondados podem facilitar a leitura, desde que preservem cobertura e regra de inclusão. A seleção dos limites é parte da representação e precisa ser declarada quando gráficos forem comparados.''')
module('Fronteiras e reconciliação','Contar cada observação uma vez.', '''Adote intervalos fechados à esquerda e abertos à direita, incluindo o extremo direito apenas na última classe. Essa convenção evita duplicidade nas fronteiras e mantém o maior valor coberto.
Uma observação exatamente na fronteira interna pertence à classe que começa nessa fronteira. Declare a regra junto da tabela. Ambiguidade de inclusão pode alterar duas frequências sem alterar o total geral.
Some as frequências e confira o tamanho do conjunto válido. Diferenças indicam omissão, duplicidade ou valor fora do intervalo. Investigue a origem antes de interpretar o formato ou apresentar percentuais.
Valores repetidos são observações separadas quando associados a unidades ou oportunidades diferentes. Não remova repetições legítimas confundindo igualdade numérica com duplicidade de registro. A identidade depende da fonte.
O arredondamento de rótulos não pode decidir a classe de um valor. A regra usa limites internos. A calculadora utiliza aritmética decimal escalada para classificar entradas com até seis casas e evita deslocamentos por aproximação binária.''')
module('Frequência absoluta e relativa','Explicitar o denominador.', '''A frequência absoluta de uma classe é o número de observações nela incluídas. Sua soma deve corresponder ao tamanho do conjunto válido. O eixo vertical precisa identificar que a altura representa contagem.
A frequência relativa divide a contagem da classe pelo total válido. Multiplicar por cem produz porcentagem do conjunto observado, sem afirmar a porcentagem de toda a população ou a taxa por tempo de exposição.
Arredonde apenas na apresentação dos percentuais. Pequenas diferenças na soma dos rótulos podem resultar do arredondamento. Preserve as contagens e os valores internos para reconciliação, sem alterar uma classe para fechar a exibição.
Uma classe vazia pode permanecer para preservar a continuidade da escala e revelar uma lacuna observada. Não a remova comprimindo o eixo. A ausência de valores naquela faixa vale somente para o conjunto analisado.
Frequência relativa e densidade são medidas diferentes. Com larguras desiguais, comparar somente alturas de contagem pode enganar. Esta calculadora aceita classes de mesma largura e não apresenta densidade ou estimativa de probabilidade.''')
module('Construção e acessibilidade','Ler barras em escala numérica.', '''Desenhe barras adjacentes quando os intervalos forem contínuos. A largura horizontal representa o intervalo, enquanto a altura representa frequência. Intervalos vazios mantêm seu espaço no eixo.
Comece o eixo de frequência no zero e identifique unidade e limites no eixo da variável. Um eixo truncado pode exagerar diferenças. Evite efeitos tridimensionais que dificultem comparar alturas e fronteiras.
Ofereça a tabela de intervalos, contagens e percentuais junto do gráfico. A alternativa tabular permite verificar a soma, consultar valores exatos e interpretar a representação sem depender de cor.
Use rótulos legíveis e informe quando uma fronteira exibida é aproximada. A precisão visual deve ser compatível com a medição e com a construção das classes. Casas adicionais no gráfico não aumentam a resolução original.
Preserve título, fonte, período, tamanho do conjunto e convenção de inclusão nas exportações. Uma imagem isolada sem esses dados perde contexto e pode ser reutilizada como evidência de um processo que não foi medido.''')
module('Forma, centro e dispersão','Descrever sem diagnosticar.', '''Observe concentração, caudas, lacunas e picos como características da representação escolhida. Descreva o que aparece e o que precisaria ser investigado. Uma classe alta não é, sozinha, prova de um grupo causal distinto.
Média e mediana resumem posição com propriedades diferentes. A média usa todos os valores e é sensível a extremos, enquanto a mediana depende da ordem. Apresente a medida e o conjunto, sem tratá-las como substitutas universais.
Dois conjuntos podem ter médias semelhantes e distribuições distintas. Preserve os valores e o gráfico ao comparar dispersão ou concentração. Um resumo numérico isolado pode esconder misturas ou valores extremos.
Uma aparência aproximadamente simétrica não comprova normalidade. Conclusões sobre modelos requerem métodos e pressupostos próprios. O curso não calcula índices de capacidade a partir do aspecto das barras.
Limites de especificação dependem de referência aplicável, não do mínimo e máximo da amostra. Não invente tolerância ou aceite, nem confunda limites do gráfico com limites de controle estatístico.''')
module('Sensibilidade e mistura de dados','Comparar representações compatíveis.', '''O número de classes modifica o detalhamento visual. Poucas classes podem esconder estrutura e muitas podem fragmentar um conjunto pequeno. Compare escolhas justificadas preservando o mesmo conjunto e o objetivo.
Mudar a origem dos intervalos pode alterar alturas e posição dos picos aparentes. Documente limites e largura ao interpretar uma mudança. Diferença visual entre gráficos não significa necessariamente mudança nos dados.
Misturar instrumentos, turnos ou famílias de item pode produzir padrões que não aparecem nos grupos separados. Investigue a pertinência de estratos com fontes identificadas, sem escolher apenas o recorte que favorece uma hipótese.
Ao comparar conjuntos de tamanhos diferentes, contagens absolutas podem refletir apenas a quantidade observada. Frequências relativas ajudam a descrever composição, mas não resolvem diferenças de seleção, exposição ou critério.
Preserve escalas e fronteiras comuns quando a comparação exigir leitura direta entre gráficos. Declare quando isso não for possível. Não adapte silenciosamente cada eixo para produzir aparência de estabilidade ou melhoria.''')
module('Tempo, risco e decisão','Separar distribuição de trajetória.', '''O histograma perde a ordem temporal das observações. Valores com tendência e valores alternados podem produzir a mesma distribuição. Mantenha a sequência original e use uma representação temporal quando a pergunta envolver mudança no tempo.
Uma distribuição estreita não comprova controle estatístico, adequação ou segurança. A decisão precisa de contexto, critérios e instrumentos próprios. Um conjunto pode concentrar-se em valores inadequados sem que o histograma os identifique como tais.
Um resultado após uma ação exige comparação de critérios, seleção, período e exposição. Não declare eficácia apenas porque as barras ficaram mais próximas. Verifique também a execução e possíveis efeitos adversos da mudança.
Um valor incomum pode justificar diligência proporcional à consequência potencial. O gráfico não autoriza reproduzir condição perigosa para confirmar hipótese nem substitui avaliação competente de saúde, segurança ou meio ambiente.
Registre a pergunta de investigação, a fonte a consultar e o limite da conclusão. Sem evidência suficiente, mantenha o estado pendente. Uma distribuição é ponto de partida para análise, não autorização automática de mudança operacional.''')
module('Oficina de medições offshore','Entregar dados, classes e interpretação.', '''A oficina Estrela do Mar usa medições inteiramente fictícias e não representa equipamento, empresa ou ocorrência real. Entregue definição da variável, unidade, sequência de valores e limites do exercício antes de construir classes.
Justifique número de classes e limites, escreva a convenção de inclusão e reconcilie frequências. Apresente a tabela e o gráfico com a mesma base. Valores fora da cobertura precisam ser tratados explicitamente, sem descarte silencioso.
Compare pelo menos duas escolhas de classes mantendo o conjunto. Descreva o que muda na representação e o que permanece nos valores. Essa análise evita transformar uma escolha editorial em suposta alteração física.
Formule conclusão limitada ao conjunto, uma pergunta de investigação e uma proposta de acompanhamento com fontes. Inclua ressalva sobre ordem temporal, seleção e ausência de tolerâncias ou avaliação de risco no dossiê.
A calculadora, o rascunho e a oficina são formativos e não geram nota oficial. Revisão pedagógica, validação das oito horas e avaliações acadêmicas continuam necessárias antes de qualquer conclusão ou emissão de certificado.''')
RAW='''Espera de conferência|min|0|10
Duração de triagem|min|5|15
Tempo de transferência documental|min|10|20
Separação de materiais|min|15|25
Conferência de volumes|min|20|30
Preparação de reunião|min|25|35
Resposta a solicitação|min|30|40
Consolidação de registros|min|35|45
Revisão de anexos|min|40|50
Extensão de segmento fictício|mm|100|110
Diâmetro didático|mm|110|120
Comprimento de amostra|mm|120|130
Massa de embalagem fictícia|g|200|210
Massa de conjunto didático|g|210|220
Massa de material de oficina|g|220|230
Temperatura de exercício|°C|10|20
Temperatura de amostra fictícia|°C|15|25
Temperatura de ambiente didático|°C|20|30
Intervalo de comunicação|min|45|55
Tempo de registro|min|50|60
Duração de conferência|min|55|65
Trajeto documental|min|60|70
Preparação de formulário|min|65|75
Atendimento de esclarecimento|min|70|80
Retorno de informação|min|75|85
Revisão de referência|min|80|90
Conciliação de registros|min|85|95
Oficina Estrela do Mar|min|90|100
Comparação de representações|min|95|105
Encerramento rastreável|min|100|110'''
CASES=[]
patterns=[[0,.2,.4,.9,1.1,1.4,1.7,2,2.2,2.8,3,3.4,3.8,4.1,4.7,5,5.5,6,7.5,10],[0,1,2,2,2.5,3,3.3,3.7,4,4.1,4.2,4.8,5,5.2,5.9,6,6.3,7,8,10],[0,.5,1,1.5,2,2.2,2.5,3,3.5,4,6,6.5,7,7.5,8,8.2,8.5,9,9.5,10]]
for i,row in enumerate(RAW.splitlines()):
 title,unit,lo,hi=row.split('|');lo=int(lo);hi=int(hi);values=[round(lo+x,2) for x in patterns[i%3]];shift=(i*3)%20;values=values[shift:]+values[:shift];counts=[0]*5
 for x in values:counts[min(4,int(round((x-lo)*100))//200)]+=1
 assert sum(counts)==len(values)
 CASES.append(dict(id=i+1,module=i//3+1,title=title,unit=unit,lower=lo,upper=hi,bins=5,width=2,values=values,counts=counts,total=len(values),mean=sum(values)/len(values),median=(sorted(values)[9]+sorted(values)[10])/2,context=f'Base e unidade offshore fictícias Estrela do Mar. Variável: {title.lower()}, em {unit}. Vinte observações de um ciclo didático, sem seleção probabilística, tolerância ou dados de risco. A sequência foi preservada para discutir o que o histograma não mostra.',record=f'Fonte fictícia HG-{i+1:02d}. Dados autorais, sem ocorrência real.'))
assert len(CASES)==30 and len(MODULES)==10 and all(len(m[2])==5 for m in MODULES)
