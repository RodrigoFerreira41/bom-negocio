MODULES=[
('Variação e decisão','Distinguir variação comum e sinais para investigar.',[
'Todo processo apresenta variação. Reagir a cada oscilação como falha isolada pode introduzir ajustes sem evidência e aumentar a instabilidade.',
'Causas comuns pertencem ao sistema de trabalho. Melhorias exigem compreender o processo, em vez de procurar um culpado para cada resultado.',
'Um sinal estatístico orienta investigação. Ele não identifica automaticamente mecanismo, responsável ou ação corretiva adequada.',
'A ausência de sinal nesta regra não prova estabilidade universal. Informe o conjunto, a regra escolhida e o período observado.',
'Decisões de segurança continuam regidas pelos controles aplicáveis. Um valor dentro dos limites estatísticos não autoriza uma operação perigosa.']),
('Medição e sequência','Preservar ordem, método e identidade dos registros.',[
'A carta utiliza a ordem de coleta. Ordenar valores por grandeza destrói a informação temporal e altera as amplitudes móveis.',
'Registre variável, unidade, instrumento, fonte, resolução, data e condição de medição. A rastreabilidade permite distinguir mudança física de mudança de método.',
'Ausência de medição não é zero. Uma lacuna deve ser investigada e registrada, sem criar uma transição artificial entre momentos incompatíveis.',
'Resolução inadequada pode produzir uma sequência constante. Não interprete ausência de diferença numérica como ausência de variação física.',
'Medições sucessivas podem ser autocorrelacionadas. Avalie o plano de coleta antes de interpretar limites calculados por um modelo de independência.']),
('Escolha da carta','Reconhecer dados e subgrupos compatíveis.',[
'A carta de individuais é uma opção didática para uma observação numérica por ocasião. Sua utilização exige examinar coleta, dependência e distribuição.',
'Cartas de médias e amplitudes tratam subgrupos racionais. O agrupamento deve capturar variação comparável dentro de cada subgrupo, sem misturar condições arbitrárias.',
'Proporção de unidades não conformes exige numerador e denominador compatíveis. Não confunda uma unidade com múltiplas não conformidades.',
'Cartas de contagens precisam de oportunidade de ocorrência definida. Exposição variável não deve ser ocultada por comparação de números brutos.',
'Esta calculadora implementa apenas limites de individuais estimados por amplitude móvel de dois valores. Não substitui seleção técnica de todas as famílias de cartas.']),
('Base inicial e fases','Separar análise inicial e acompanhamento.',[
'Na fase inicial, os dados ajudam a investigar o processo e propor uma base. Limites estimados não constituem automaticamente uma referência validada para o futuro.',
'Vinte observações deste exercício servem para aritmética didática. O tamanho e a duração da base real dependem do processo e da revisão competente.',
'Pontos com causa especial investigada não devem ser apagados silenciosamente. Preserve registro, justificativa e as versões dos limites.',
'No acompanhamento, use uma base validada e congelada conforme plano aprovado. Recalcular limites continuamente pode absorver uma mudança que deveria ser investigada.',
'Uma alteração planejada exige marco de versão e avaliação de nova base. Não misture condições anteriores e posteriores sem justificativa.']),
('Individuais e amplitude móvel','Calcular a carta didática com premissas explícitas.',[
'Cada amplitude móvel é o módulo da diferença entre dois valores consecutivos. Para vinte valores completos há dezenove amplitudes móveis.',
'A média das amplitudes móveis estima a variabilidade de curto prazo sob as premissas do método. O divisor é o número de diferenças, não o número de observações.',
'Nesta edição, sigma estimado é MR médio dividido por 1,128. A linha central é a média dos valores e os limites são média mais ou menos três sigma estimados.',
'Uma média de amplitudes igual a zero produz limites degenerados. Interrompa a interpretação e investigue resolução, coleta e adequação do modelo.',
'Não arredonde valores intermediários para classificar pontos. Apresente constantes, método, tamanho e versão da base junto aos limites.']),
('Leitura de sinais','Interpretar a regra aplicada sem exagerar o alcance.',[
'A regra implementada destaca apenas pontos estritamente além dos limites de três sigma. Um ponto exatamente no limite não é sinal nesta convenção.',
'Sequências, tendências e outras regras exigem definição explícita. A ausência dessas verificações deve ser informada ao estudante.',
'Aplicar muitas regras aumenta oportunidades de alarme. O plano deve equilibrar investigação e contexto, sem selecionar regras depois de ver o resultado.',
'A causa de um sinal precisa ser investigada na fonte. O gráfico não permite concluir incompetência, intenção ou culpa de uma pessoa.',
'Amostras pequenas e limites estimados impõem incerteza. Não use a palavra estável como aprovação geral de qualidade ou segurança.']),
('Controle, especificação e capacidade','Separar perguntas estatísticas e critérios externos.',[
'Limites de controle descrevem comportamento estimado do processo. Limites de especificação vêm de requisitos e não podem ser inventados a partir da carta.',
'Um processo pode parecer previsível e produzir resultados fora de especificação. Estabilidade e atendimento ao requisito são perguntas distintas.',
'Um ponto fora do controle pode ainda estar dentro de especificação. Investigue a mudança sem substituir o critério contratual pelo estatístico.',
'Índices de capacidade exigem requisitos, dados e premissas adequadas. Esta calculadora não calcula Cp ou Cpk nem presume normalidade.',
'Não truncar um limite inferior negativo apenas porque a variável física não admite negativos. Registre a limitação e revise o modelo apropriado ao processo.']),
('Plano de reação','Converter sinal em investigação rastreável.',[
'O plano de reação define quem avalia o sinal, quais registros consulta e quais controles operacionais já aprovados se aplicam.',
'Preserve data, lote, condição e evidência do instrumento. Compare a fonte antes de modificar o processo ou corrigir uma leitura.',
'Uma ação de contenção deve respeitar responsabilidades e procedimentos vigentes. A carta didática não é autorização de intervenção.',
'Verifique execução e resultado de ações sem atribuir eficácia a uma única medição favorável. Estabeleça acompanhamento compatível com o processo.',
'Registre hipóteses refutadas e lacunas. Um relatório rastreável distingue dado observado, hipótese causal e decisão autorizada.']),
('Aplicações offshore em QSMS','Reconhecer limites das aplicações integradas.',[
'Em inspeções, preserve o método e o critério entre ocasiões. Uma troca de instrumento pode alterar a série sem mudança no processo físico.',
'Em manutenção, compare a mesma variável sob condições compatíveis. Mistura de tarefas distintas pode ocultar variação relevante.',
'Em segurança, frequência de eventos depende também de exposição e registro. Não deduza redução de risco apenas pela queda de uma contagem.',
'Em meio ambiente, requisitos legais e métodos de medição são externos à carta. Um limite estatístico não substitui padrão de lançamento ou obrigação aplicável.',
'Em saúde, não use carta de dados fictícios como diagnóstico ou nexo individual. Preserve privacidade e encaminhe avaliações aos responsáveis competentes.']),
('Oficina e relatório','Entregar dados, cálculo, interpretação e diligência.',[
'Comece pela pergunta, sequência original, unidade e plano de coleta. Declare quais metadados não foram fornecidos.',
'Entregue a tabela de valores e amplitudes móveis para permitir conferência independente. Identifique a primeira amplitude como não aplicável.',
'Apresente a base, fórmula, limites e regra aplicada. A marcação visual deve corresponder ao cálculo com precisão interna.',
'Uma conclusão responsável informa sinais, ausência de verificações adicionais e limites de validade. Não declara causa ou conformidade sem evidência.',
'Finalize com diligência, fonte, responsável e prazo propostos. Oficina e rascunhos locais não geram nota oficial, conclusão acadêmica ou certificado.'])]
CASES=[];PAGES=[]
for m,(_,objective,concepts) in enumerate(MODULES,1):
 for variant,(setting,unit) in enumerate([('Duração de uma inspeção padronizada','min'),('Massa de uma peça de treinamento','kg'),('Volume de um recipiente de exercício','L')]):
  cid=len(CASES)+1
  offsets=[0,1,-1,2,0,-2,1,0,-1,1,2,-1,0,-2,1,0,1,-1,2,0]
  values=[round(30+m*3+variant*12+v*(1+variant*.3)+((i+m)%3)*.15,3) for i,v in enumerate(offsets)]
  if m in [6,8] and variant==0:values[14]+=16
  mr=[abs(values[i]-values[i-1]) for i in range(1,len(values))]
  mean=sum(values)/len(values);mrbar=sum(mr)/len(mr);sigma=mrbar/1.128;lcl=mean-3*sigma;ucl=mean+3*sigma
  signals=[i+1 for i,v in enumerate(values) if v<lcl or v>ucl]
  c=dict(id=cid,module=m,title=f'Farol {cid:02d}',values=values,mr=mr,mean=mean,mrbar=mrbar,sigma=sigma,lcl=lcl,ucl=ucl,signals=signals,unit=unit,setting=setting)
  CASES.append(c)
  vals='; '.join(f'{i+1}: {v:g}' for i,v in enumerate(values));ranges='; '.join(f'{i+2}: {v:.3f}' for i,v in enumerate(mr))
  for stage,label in enumerate(['Preservar a sequência','Conferir amplitudes móveis','Estimar limites didáticos','Investigar sinais e alternativas','Planejar reação e revisão']):
   concept=concepts[(stage+variant)%5]
   if stage==0:blocks=[('Conceito para aplicar',concept),('Dossiê inteiramente fictício',setting+f' em contexto offshore. Vinte ocasiões construídas para ensino, unidade {unit}, sem coleta real ou especificações. A ordem numérica representa a sequência do exercício.'),('Valores na ordem original',vals+'.'),('Lacunas da coleta','Não foram fornecidos instrumento, datas reais, calibração, resolução validada ou investigação de dependência. Limites calculados não são base operacional aprovada.'),('Sua atividade','Defina variável, unidade, identidade e plano de coleta. Explique por que ordenar os valores por grandeza mudaria a análise.')]
   elif stage==1:blocks=[('Conceito para aplicar',concept),('Definição aplicada','MR(i) = módulo de x(i) menos x(i-1). A primeira observação não tem MR. Vinte valores produzem dezenove diferenças, mantendo ordem e unidade.'),('Tabela de amplitudes móveis',ranges+'.'),('Conferência aritmética',f'Soma dos MR = {sum(mr):.6f} {unit}. MR médio = soma / 19 = {mrbar:.6f} {unit}. O desenho desta etapa mostra apenas as amplitudes, sem limites próprios da carta MR.'),('Sua atividade','Confira três diferenças e o divisor. Não preencha o primeiro MR com zero nem una registros separados por uma lacuna sem avaliação.')]
   elif stage==2:blocks=[('Conceito para aplicar',concept),('Estimativa declarada',f'Média de 20 valores = {mean:.6f} {unit}. MR médio = {mrbar:.6f} {unit}. Sigma estimado = MR médio / 1,128 = {sigma:.6f} {unit}.'),('Linhas da carta de individuais',f'LIC = {lcl:.6f}; LC = {mean:.6f}; LSC = {ucl:.6f} {unit}. Limites = média ± 3 sigma estimados. Apenas apresentação arredondada.'),('Alcance da estimativa','A mesma base de vinte valores gera limites didáticos iniciais. Não há validação de fase II, normalidade, independência, capacidade ou conformidade. Não substituir limites de especificação.'),('Sua atividade','Recalcule média, MR médio e limites com precisão interna. Informe a constante e explique o que falta para aprovar uma base operacional.')]
   elif stage==3:blocks=[('Conceito para aplicar',concept),('Regra desta edição','Sinal quando o valor é estritamente menor que LIC ou maior que LSC. Igualdade no limite não é sinal. Não foram implementadas regras de sequência ou tendência.'),('Resultado do exercício','Índices sinalizados: '+(', '.join(map(str,signals)) if signals else 'Nenhum pela regra aplicada')+'. Isso não determina causa, risco, conformidade ou ausência de outras estruturas.'),('Investigação proposta','Conferir registro, método, instrumento, condição e eventos documentados. Não remover pontos para obter um gráfico agradável. Preserve a base original e justifique qualquer nova versão.'),('Sua atividade','Escolha uma diligência com fonte e condição de contraprova. Explique por que ausência de sinal nesta regra não equivale à aprovação do processo.')]
   else:blocks=[('Conceito para aplicar',concept),('Plano de reação proposto','Registrar ocasião e evidências, acionar responsável e aplicar somente procedimentos operacionais já aprovados. Investigar contexto antes de atribuir causa ou culpa.'),('Revisão da base','Uma alteração de processo ou exclusão tecnicamente justificada exige versão, fundamento e reavaliação. Não recalcular limites silenciosamente para absorver um sinal.'),('Entrega rastreável',f'Anexe vinte valores em {unit}, dezenove MR, método, limites, regra, resultado e lacunas. Registre responsável e prazo propostos, sem alegar acompanhamento realizado.'),('Sua atividade','Redija um parecer com observação, hipótese, lacuna e diligência. Compare com a rubrica da oficina. Não há nota ou certificado nesta atividade local.')]
   n=len(PAGES)+1;PAGES.append(dict(number=n,module=m,case=cid,stage=stage,title=c['title']+' - '+label,blocks=blocks,diagram=f'assets/estudo-{n:03d}.svg'))
SOURCES=[dict(institution='NIST/SEMATECH',title='e-Handbook: Individuals Control Charts',url='https://itl.nist.gov/div898/handbook/pmc/section3/pmc322.htm',consulted='2026-12-04',read='Consulta das definições de amplitude móvel, constante d2 = 1,128 e limites da carta de individuais. Dados e exercícios autorais.',scope='Referência metodológica. Esta edição implementa apenas a regra de ponto além dos limites na carta de individuais, sem carta MR completa ou regras suplementares.')]
