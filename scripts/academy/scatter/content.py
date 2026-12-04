import math
MODULES = [
('Pergunta e unidade observacional','Definir uma pergunta mensurável e o que representa cada ponto.',[
'Um ponto precisa representar a mesma unidade observacional nas duas coordenadas. Relacione duração e quantidade da mesma ordem de serviço, sem combinar ordens diferentes.',
'A hipótese de associação deve preceder a seleção conveniente de resultados. Registre o universo elegível e a pergunta antes de construir o desenho.',
'Duas medidas coletadas em períodos distintos não formam automaticamente um par. Defina uma janela compatível e registre sua justificativa.',
'A orientação dos eixos organiza a comunicação. Colocar X à esquerda na tabela não transforma X em causa de Y.',
'Delimite a conclusão ao conjunto observado. Uma amostra selecionada por conveniência não representa toda a frota ou toda a operação.']),
('Pareamento e qualidade dos registros','Preservar identidade, fonte e compatibilidade dos pares.',[
'Use identificador estável por unidade. O pareamento por posição de linha só é aceitável quando a origem garante a correspondência e a ordem foi preservada.',
'Ordenar X e Y separadamente cria pares artificiais. Ordene linhas completas, incluindo identificador e metadados, ou preserve a sequência original.',
'Campo vazio significa medição ausente, não valor zero. Investigue a ausência e documente qualquer exclusão; não complete com um valor inventado.',
'Valores iguais podem pertencer a unidades diferentes. Identifique duplicidade pela chave de origem e pela coleta, sem apagar repetição numérica legítima.',
'Mantenha trilha de transformação: Valor original, unidade original, regra aplicada, responsável e versão. Uma correção deve ser recuperável.']),
('Eixos e leitura visual','Construir gráfico legível com tabela equivalente.',[
'Os dois eixos são numéricos. O gráfico posiciona cada observação pelas duas medidas; categorias nominais exigem outra representação ou estratificação.',
'Declare unidades e extremos dos eixos. Alterar proporção e recorte muda a impressão visual, mas não modifica os pares observados.',
'Não conecte pontos como uma trajetória temporal. A proximidade horizontal não garante que duas observações tenham ocorrido em momentos consecutivos.',
'Pontos coincidentes podem ocultar multiplicidade. Use tabela com contagem ou transparência e informe a sobreposição, sem deslocar os valores silenciosamente.',
'Uma tabela acessível deve preservar os mesmos pares do desenho. Cor pode apoiar a leitura, mas rótulo e legenda também precisam distinguir grupos.']),
('Direção e forma','Distinguir padrões lineares e curvilíneos.',[
'Tendência crescente indica que valores maiores de X aparecem associados a valores maiores de Y neste conjunto. Isso não determina mecanismo causal.',
'Tendência decrescente expressa direção da associação. O sinal negativo não significa resultado ruim nem redução comprovada de risco.',
'Uma curva pode ter correlação linear próxima de zero. Inspecione o desenho antes de resumir a associação por um único coeficiente.',
'Ausência de padrão visual não prova independência. Faixa estreita, erro de medição e mistura de condições podem ocultar relações.',
'A amplitude vertical pode variar ao longo de X. Registre essa característica em vez de presumir dispersão constante para qualquer faixa.']),
('Correlação de Pearson','Calcular e interpretar associação linear descritiva.',[
'Pearson usa desvios em relação às médias: Soma dos produtos dividida pela raiz do produto das somas quadráticas. O resultado é adimensional.',
'O coeficiente varia de -1 a 1 quando definido. Ele resume alinhamento linear, sem medir inclinação física ou gravidade operacional.',
'Quando uma coordenada é constante, seu desvio quadrático é zero. O denominador desaparece e Pearson fica indefinido, em vez de assumir zero.',
'Dois pares não constantes produzem alinhamento perfeito, mas oferecem pouquíssima informação. Esta oficina exige pelo menos três pares e não faz inferência.',
'Calcule com precisão interna e arredonde apenas a apresentação. Não classifique automaticamente associação como suficiente ou aceitável por um limiar arbitrário.']),
('Extremos e sensibilidade','Investigar observações influentes sem exclusão oportunista.',[
'Um ponto distante pode ser erro de registro ou condição real rara. Consulte a origem antes de corrigir ou remover.',
'Um extremo em X pode dominar a associação linear. Compare resultados completos e análise de sensibilidade, preservando o resultado original.',
'Excluir apenas o ponto que contraria uma expectativa altera a pergunta e favorece conclusão conveniente. Defina critérios antes da análise.',
'Documente motivo, fonte e quantidade de exclusões. Informe também o que muda na conclusão e o que continua sem demonstração.',
'Não reproduza condição perigosa para confirmar um ponto extremo. Encaminhe a investigação ao responsável competente com os registros disponíveis.']),
('Estratos e confundimento','Analisar agrupamentos e fatores comuns.',[
'Diferenças entre turnos ou equipamentos podem gerar agrupamentos. Compare estratos definidos por informação real, mantendo a mesma unidade de medida.',
'Uma associação agregada pode mudar dentro dos grupos. Compare a nuvem total com gráficos separados antes de propor explicação.',
'Um terceiro fator pode afetar X e Y. Registre hipótese de fator comum com fonte necessária, sem tratá-la como causa confirmada.',
'A divisão em grupos muito pequenos produz desenhos instáveis. Informe tamanho de cada estrato e evite comparar coeficientes como ranking de equipes.',
'A estratificação precisa de metadados verificáveis. Não invente turno ou tipo de equipamento para explicar um padrão inconveniente.']),
('Tempo e comparabilidade','Reconhecer limitações da coleta e das comparações.',[
'A nuvem não preserva automaticamente a ordem temporal. Guarde data e sequência para investigar mudanças de método, condição e instrumento.',
'Medições sucessivas da mesma unidade podem ser dependentes. Não trate cada linha como nova unidade independente sem justificar o desenho da coleta.',
'Converter unidades exige regra consistente para todos os registros afetados. Misturar minutos e horas em uma coluna modifica artificialmente o desenho.',
'Comparações antes e depois precisam de população, medição e seleção compatíveis. Mudança de associação não demonstra eficácia de uma intervenção.',
'Restrição da faixa de X pode reduzir associação aparente. Declare o intervalo observado e evite extrapolar para condições não medidas.']),
('Aplicação integrada em QSMS','Usar associação para formular diligências responsáveis.',[
'Em qualidade, relacione medidas da mesma unidade produtiva. Um defeito contado por lote não deve ser pareado com duração de outra ordem.',
'Em segurança, associação entre exposição e relatos não é autorização operacional. A avaliação de risco exige informações e responsáveis próprios.',
'Em meio ambiente, não deduza concentração ou carga emitida a partir de uma variável indireta sem método validado e dados compatíveis.',
'Em saúde, não transforme associação de dados ocupacionais em diagnóstico ou nexo individual. Trabalhe com dados fictícios e preserve privacidade.',
'A decisão útil pode ser nova coleta ou auditoria da fonte. Declare responsável, prazo e critério de verificação sem prometer resultado.']),
('Oficina e comunicação crítica','Entregar um dossiê rastreável e limitado.',[
'O relatório começa pela pergunta, seleção e identidade dos pares. Apresente o conjunto original antes do resumo numérico.',
'Inclua tabela, gráfico, tamanho e unidades. Uma pessoa deve conseguir reconstruir o desenho sem adivinhar regras de transformação.',
'Descreva direção, forma, grupos e pontos distantes. Separe descrição observada de hipótese que ainda exige diligência.',
'A conclusão precisa declarar limitações de seleção, pareamento, medição e faixa. Não ofereça previsão além do domínio observado.',
'Entregue pergunta de investigação, fonte necessária e proposta de acompanhamento. A oficina local não gera nota, conclusão ou certificado.'])]
settings=[('Ordens de manutenção','Duração da ordem','min','Itens verificados','itens'),('Inspeção de recebimento','Unidades inspecionadas','unidades','Tempo de inspeção','min'),('Logística da base','Volumes movimentados','volumes','Tempo do atendimento','min')]
CASES=[];PAGES=[]
stages=['Delimitar e parear','Representar os pares','Calcular com limites','Investigar alternativas','Comunicar e acompanhar']
for m,(_,objective,concepts) in enumerate(MODULES,1):
 for variant,(setting,xlabel,xunit,ylabel,yunit) in enumerate(settings):
  cid=len(CASES)+1
  xs=list(range(1,11))
  patterns=[[2*x+(x%3-1) for x in xs],[25-2*x+(x%2) for x in xs],[(x-5.5)**2+2 for x in xs]]
  ys=patterns[variant]
  if m==5 and variant==2:ys=[8]*10
  if m==6 and variant==0:ys[-1]=55
  if m==4 and variant==2:ys=[3,8,4,9,2,6,8,3,7,5]
  xs=[x+(m-1)*2 for x in xs]
  ys=[round(y*(1+(m-1)*0.07)+(m-1)*0.3,3) for y in ys]
  pairs=list(zip(xs,ys));mx=sum(xs)/10;my=sum(ys)/10
  sxx=sum((x-mx)**2 for x in xs);syy=sum((y-my)**2 for y in ys);sxy=sum((x-mx)*(y-my) for x,y in pairs)
  r=sxy/math.sqrt(sxx*syy) if sxx and syy else None
  c=dict(id=cid,module=m,title=f'Baía Serena {cid:02d}',pairs=pairs,xunit=xunit,yunit=yunit,xlabel=xlabel,ylabel=ylabel,context=f'{setting} em cenário offshore inteiramente fictício. Dez registros de unidades distintas; valores construídos para estudo, sem coleta real, limites operacionais ou representatividade populacional.',meanX=mx,meanY=my,sxx=sxx,syy=syy,sxy=sxy,r=r)
  CASES.append(c)
  values=' | '.join(f'{i+1}: ({x:g}, {y:g})' for i,(x,y) in enumerate(pairs))
  common=[('Pergunta e dossiê',c['context']+f' X: {xlabel} ({xunit}). Y: {ylabel} ({yunit}).'),('Pares por identificador',values+'. Cada ID mantém suas duas coordenadas. Valores repetidos são preservados.')]
  for stage in range(5):
   concept=concepts[(stage+variant)%5]
   if stage==0:blocks=[('Conceito para aplicar',concept),*common,('Diligência de entrada','Especifique chave, janela, fonte, critério de inclusão e responsável pela coleta. Esses metadados não foram observados em campo neste exercício.'),('Sua atividade','Escreva a pergunta, defina unidade observacional e mostre um erro de pareamento que alteraria os pontos.')]
   elif stage==1:blocks=[('Conceito para aplicar',concept),('Eixos e escala',f'Eixo X: {xlabel}, de {min(xs):g} a {max(xs):g} {xunit}. Eixo Y: {ylabel}, de {min(ys):g} a {max(ys):g} {yunit}. Extremos são de exibição, sem critério de aceitação.'),('Tabela equivalente',values),('Leitura responsável','Cada cruz representa um par. Não unir os pontos. Verifique sobreposições pela tabela, preserve negativos quando válidos e não altere pares para melhorar o desenho.'),('Sua atividade','Reconstrua o gráfico e compare a aparência com outra proporção de eixos, preservando todos os dados.')]
   elif stage==2:blocks=[('Conceito para aplicar',concept),('Médias e desvios',f'n = 10. Média X = {mx:.3f}; média Y = {my:.3f}. Sxx = {sxx:.3f}; Syy = {syy:.3f}; Sxy = {sxy:.3f}. Desvios calculados sobre cada par original.'),('Resultado descritivo','Pearson = '+(f'{r:.6f}' if r is not None else 'indefinido: Variância zero')+'. Fórmula: Sxy / raiz(Sxx × Syy). Arredondamento apenas de apresentação.'),('Limites','Não há teste de significância, intervalo de confiança, regressão ou previsão nesta oficina. O coeficiente não prova causa, independência, eficácia ou segurança.'),('Sua atividade','Confira as médias e ao menos três produtos de desvios. Compare o resumo com a forma do gráfico antes de concluir.')]
   elif stage==3:blocks=[('Conceito para aplicar',concept),('Hipóteses a investigar','Verifique compatibilidade temporal, fator comum, seleção, instrumento, grupos e pontos distantes. São perguntas de investigação, sem confirmação causal.'),('Teste de sensibilidade proposto','Retome os pares completos; depois compare uma alteração explicitamente declarada, como outra escala ou separação por grupo com metadados. Sem metadados, não invente estratos.'),('Contraprova e fonte','Indique qual registro de origem poderia refutar sua interpretação. Uma correção de dado exige fonte e trilha, não conveniência do coeficiente.'),('Sua atividade','Formule duas explicações alternativas e uma diligência para cada uma. Preserve o conjunto original e não reproduza falha perigosa.')]
   else:blocks=[('Conceito para aplicar',concept),('Conclusão limitada',f'Este exercício contém dez pares fictícios de {xlabel.lower()} e {ylabel.lower()}. Descreva direção e forma somente nesta faixa. Ausência de especificação impede conclusão de conformidade.'),('Decisão e acompanhamento','Proponha uma coleta com chave, janela e unidade consistentes. Identifique responsável, prazo, fonte e critério para revisar a hipótese; não preveja resultado.'),('Entrega verificável','Inclua tabela original, gráfico rotulado, fórmulas, exclusões justificadas, limites e versões. Feedback local não é avaliação oficial e não libera certificado.'),('Sua atividade','Redija um parecer de até dez linhas separando observação, hipótese, lacuna e próxima ação. Revise pela rubrica da oficina.')]
   n=len(PAGES)+1
   PAGES.append(dict(number=n,module=m,case=cid,stage=stage,title=c['title']+' - '+stages[stage],blocks=blocks,diagram=f'assets/estudo-{n:03d}.svg'))
SOURCES=[dict(institution='NIST/SEMATECH',title='e-Handbook: Scatter Plot',url='https://itl.nist.gov/div898/handbook/eda/section3/scatterp.htm',consulted='2026-12-04',read='Consulta metodológica: Pares, eixos, forma, agrupamentos e limites da associação. Texto, dados e exercícios autorais.',scope='Referência descritiva, sem autorização operacional ou prova causal.')]
