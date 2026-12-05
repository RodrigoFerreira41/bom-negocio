import numpy as np
MODULES=[
('Pergunta e matriz de dados','Distinguir observações, variáveis e finalidade.',[
'Cada linha representa uma observação identificada e cada coluna uma variável numérica. As três medidas devem corresponder à mesma unidade e janela definidas.',
'Uma matriz de dados é diferente de um quadro qualitativo de relações. Números precisam de unidade, método e significado, sem converter símbolos arbitrários em medidas.',
'Declare pergunta, população de interesse e seleção. Um conjunto fictício de seis observações serve à aritmética, sem representar uma operação.',
'Não reúna medições de unidades diferentes apenas porque estão na mesma posição da planilha. O pareamento depende de identidade e fonte.',
'O resultado desta edição é exploração multivariada. Não há classificação de risco, diagnóstico, previsão ou certificação de conformidade.']),
('Coleta e qualidade','Preservar origem e compatibilidade.',[
'Identifique instrumento, resolução, método, período e fonte de cada coluna. Diferenças de coleta podem produzir padrões sem mudança física.',
'Dado ausente não é zero. O laboratório rejeita ausência e exige revisar a fonte antes de construir um conjunto completo.',
'Uma observação repetida deve ser investigada por ID. Igualdade numérica pode ser legítima e não autoriza exclusão automática.',
'Valores extremos exigem conferência, sem remoção oportunista para melhorar a análise. Preserve a versão original e a justificativa de qualquer correção.',
'Unidades diferentes não tornam a análise impossível, mas exigem escolha explícita da escala. Não some minutos, quilogramas e litros como um total físico.']),
('Centro e dispersão','Calcular resumos por variável.',[
'A média é calculada dentro de cada coluna, mantendo a unidade original. Uma média entre variáveis de unidades diferentes não tem o mesmo significado.',
'O desvio amostral usa a soma de desvios quadráticos dividida por n menos um. Registre o divisor para permitir reprodução.',
'Uma coluna constante tem desvio zero e não pode ser dividida pelo próprio desvio. A calculadora rejeita essa condição.',
'Precisão interna e arredondamento de apresentação têm funções distintas. Não recalcule componentes com números já arredondados na tabela.',
'Média e desvio descrevem o conjunto. Eles não comprovam normalidade, estabilidade, capacidade ou representatividade.']),
('Padronização','Comparar escalas com transformação declarada.',[
'Nesta edição z é o valor menos a média da coluna, dividido pelo desvio amostral da mesma coluna. O resultado é adimensional.',
'Padronizar muda a contribuição relativa das escalas. A opção precisa ser justificada pela pergunta e pelas variáveis, sem virar regra universal.',
'Padronização não torna os dados normais. Média zero e desvio um são propriedades da transformação, não demonstração de distribuição.',
'Uma mudança de unidade positiva e linear é compensada pela padronização quando aplicada consistentemente. A matriz original deve permanecer recuperável.',
'Os parâmetros foram estimados neste conjunto didático. Aplicar a dados futuros exigiria preservar a base e avaliar compatibilidade, sem recalcular silenciosamente.']),
('Correlação e redundância','Ler relações entre colunas sem causalidade.',[
'A matriz de correlação organiza coeficientes de associação linear entre colunas. A diagonal vale um quando a variável tem dispersão válida.',
'Simetria deve ser conferida: A correlação entre X e Y é igual à entre Y e X sob o mesmo conjunto de pares.',
'Alta correlação pode indicar informação linear redundante. Ela não demonstra que uma variável cause a outra.',
'Correlação próxima de zero não exclui dependência não linear. Inspecione contexto, seleção e representações antes de concluir ausência de relação.',
'Redundância, seleção e tamanho do conjunto afetam interpretação. Um coeficiente calculado não garante precisão populacional.']),
('Componentes principais','Compreender a redução linear de dimensão.',[
'Componentes principais combinam variáveis para resumir variação. Nesta edição são calculados sobre a matriz de correlação dos dados padronizados.',
'Autovalores descrevem a variância associada aos componentes. Autovetores definem as direções de combinação, sem significado causal automático.',
'Os componentes são ordenados por autovalor decrescente. A soma das proporções de variância explicada deve se reconciliar com o total.',
'Vetores com sinal invertido representam o mesmo eixo. O laboratório orienta o maior coeficiente absoluto como positivo apenas para apresentação reproduzível.',
'Autovalores iguais ou muito próximos tornam direções individuais ambíguas. Compare o subespaço e a estabilidade antes de dar nomes aos eixos.']),
('Escores e interpretação','Relacionar combinação e observação.',[
'O escore de uma observação em um componente é a soma dos produtos de seus valores padronizados pelos coeficientes desse componente.',
'Um escore alto não significa melhor, pior ou mais perigoso. A direção do eixo e o sentido físico das variáveis precisam ser examinados.',
'Variância explicada mede resumo do conjunto segundo o método. Ela não mede qualidade da evidência ou importância operacional.',
'Reter menos componentes perde informação em geral. A escolha exige finalidade, limites e avaliação, sem limiar universal imposto nesta edição.',
'Distâncias visuais em uma projeção podem omitir diferenças presentes nos componentes descartados. Preserve dados originais e tabelas completas.']),
('Sensibilidade e limites','Investigar escolhas que alteram o resumo.',[
'Compare efeitos da escala, seleção e exclusões justificadas. Um resultado sensível a um registro precisa dessa limitação na comunicação.',
'PCA não descobre causas nem confirma grupos naturais. A exploração pode orientar perguntas para investigação independente.',
'Uma amostra pequena não valida um modelo para novas unidades. Não use este laboratório como algoritmo de decisão sobre pessoas ou operações.',
'Colunas quase constantes podem exigir precisão além do cálculo disponível. A calculadora deve informar instabilidade em vez de fabricar uma solução.',
'Não transforme um componente em índice oficial de desempenho sem definição, validação e governança próprias.']),
('Aplicações em QSMS','Usar exploração sem extrapolar.',[
'Em qualidade, compare variáveis do mesmo processo com método e seleção compatíveis. Uma direção estatística não substitui requisito.',
'Em segurança, fatores de exposição e consequências exigem avaliação própria. Não derive nível de risco de um escore principal.',
'Em meio ambiente, não invente limites legais nem substitua medições obrigatórias por combinações estatísticas sem método validado.',
'Em saúde, use dados fictícios e preserve privacidade. Componentes não fornecem diagnóstico ou nexo individual.',
'Encaminhe hipóteses aos responsáveis competentes. Uma exploração numérica não autoriza alterar procedimento, instrumento ou condição operacional.']),
('Oficina e relatório','Entregar cálculo reconstruível e limitado.',[
'Entregue pergunta, identidade, unidades, origem e dados completos. Registre transformações e exclusões justificadas.',
'Inclua médias, desvios, z, correlações, autovalores, coeficientes e escores com precisão de apresentação declarada.',
'Confira simetria, variância explicada e reconstrução usando todos os componentes. A conferência numérica não substitui validação substantiva.',
'Declare incerteza, tamanho, seleção e limites da interpretação. Diferencie hipótese investigativa e conclusão demonstrada.',
'Finalize com perguntas, fontes e próximos passos. Oficina e exportação locais não geram nota oficial, conclusão acadêmica ou certificado.'])]
CASES=[];PAGES=[]
for m,(_,objective,concepts) in enumerate(MODULES,1):
 for v in range(3):
  cid=len(CASES)+1
  values=[[round(20+v*4+i*1.2+((i+m)%3)*.3,3),round(50+m+i*.8+((i+v)%2)*2.1,3),round(10+v+i*.5+((i+m+v)%4)*.7,3)] for i in range(6)]
  x=np.array(values);means=x.mean(axis=0);sd=x.std(axis=0,ddof=1);z=(x-means)/sd;corr=z.T@z/5;ev,vec=np.linalg.eigh(corr);order=np.argsort(ev)[::-1];ev=ev[order];vec=vec[:,order]
  for j in range(3):
   if vec[np.argmax(np.abs(vec[:,j])),j]<0:vec[:,j]*=-1
  scores=z@vec;explained=ev/ev.sum()*100
  c=dict(id=cid,module=m,title=f'Vetor {cid:02d}',values=values,means=means.tolist(),sd=sd.tolist(),z=z.tolist(),corr=corr.tolist(),eigenvalues=ev.tolist(),vectors=vec.tolist(),scores=scores.tolist(),explained=explained.tolist());CASES.append(c)
  raw=' | '.join(f'ID {i+1}: '+', '.join(f'{n:g}' for n in row) for i,row in enumerate(values))
  for st,label in enumerate(['Auditar matriz e unidades','Padronizar por coluna','Conferir correlações','Interpretar componentes e escores','Revisar limites e comunicar']):
   concept=concepts[(st+v)%5]
   if st==0:blocks=[('Conceito para aplicar',concept),('Dossiê inteiramente fictício',f'Oficina Vetor {cid:02d}, perspectiva do módulo {m}. Seis observações fictícias com três variáveis: X1 em min, X2 em kg, X3 em L. Não são medições de campo ou fatores de risco.'),('Matriz original por ID',raw+'. Cada linha mantém as três coordenadas da mesma observação do exercício.'),('Fonte e lacunas','Valores construídos para ensino. Instrumentos, datas reais, seleção populacional e incerteza de medição não foram fornecidos.'),('Sua atividade','Defina uma pergunta exploratória, identidade, unidade e fonte necessária por variável. Explique por que não se deve somar as três medidas como total físico.')]
   elif st==1:blocks=[('Conceito para aplicar',concept),('Resumos por coluna','Médias X1/X2/X3: '+', '.join(f'{n:.6f}' for n in means)+'. Desvios amostrais: '+', '.join(f'{n:.6f}' for n in sd)+'. Divisor da variância = 5.'),('Transformação','z = (valor - média da coluna) / desvio amostral da coluna. Primeira linha padronizada: '+', '.join(f'{n:.6f}' for n in z[0])+'. Valores adimensionais.'),('Limites','Média zero e desvio um decorrem da transformação. Não comprovam normalidade, conformidade ou qualidade dos registros. Coluna constante é rejeitada.'),('Sua atividade','Confira os três valores z da primeira observação com precisão interna. Preserve a matriz original e declare os parâmetros utilizados.')]
   elif st==2:blocks=[('Conceito para aplicar',concept),('Matriz de correlação por linhas',' | '.join(', '.join(f'{n:.6f}' for n in row) for row in corr)+'. Ordem X1, X2, X3.'),('Conferência','Calcular correlação como soma de produtos z dividida por 5. Conferir diagonal igual a um e simetria, respeitando tolerância de arredondamento.'),('Interpretação limitada','Coeficientes resumem associação linear neste conjunto. Não há teste inferencial, causalidade, estabilidade, diagnóstico ou demonstração de independência.'),('Sua atividade','Recalcule um coeficiente fora da diagonal. Registre uma explicação alternativa e uma informação necessária para investigar a associação.')]
   elif st==3:blocks=[('Conceito para aplicar',concept),('Autovalores e variância','Autovalores em ordem: '+', '.join(f'{n:.6f}' for n in ev)+'. Variância explicada: '+', '.join(f'{n:.3f}%' for n in explained)+'. Total de referência = 3.'),('Coeficientes e escore','Coeficientes do primeiro componente: '+', '.join(f'{n:.6f}' for n in vec[:,0])+'. Escore da primeira observação em CP1: '+f'{scores[0,0]:.6f}'+'. Soma dos produtos dos três z pelos coeficientes.'),('Convenção e limite','O maior coeficiente absoluto foi orientado positivo. Inversão global do sinal mantém o mesmo eixo. Escores não representam risco, mérito ou conformidade.'),('Sua atividade','Reproduza o escore CP1 e explique a diferença entre variância explicada e importância operacional. Não imponha retenção automática de componentes.')]
   else:blocks=[('Conceito para aplicar',concept),('Verificações propostas','Reconstruir z com todos os componentes e a transposta dos coeficientes. Conferir erro numérico, simetria e soma da variância explicada. Arredondamento pode gerar pequenas diferenças.'),('Sensibilidade','Investigue efeitos de unidade, seleção e extremo justificado, preservando a versão original. Não remova registros apenas para produzir agrupamento visual desejado.'),('Relatório e limites','Declarar seis observações fictícias, três variáveis e padronização amostral. PCA resume variação; não demonstra causa, segurança, capacidade ou decisão operacional válida.'),('Sua atividade','Entregue dados, cálculos, interpretação limitada e diligências. A exportação local não registra nota oficial nem certificado.')]
   n=len(PAGES)+1;PAGES.append(dict(number=n,module=m,case=cid,stage=st,title=c['title']+' - '+label,blocks=blocks,diagram=f'assets/estudo-{n:03d}.svg'))
SOURCES=[dict(institution='NIST/SEMATECH',title='e-Handbook: Principal Components',url='https://itl.nist.gov/div898/handbook/pmc/section5/pmc55.htm',consulted='2026-12-04',read='Referência conceitual à matriz numérica e componentes sobre dados padronizados. Casos, cálculos e exercícios autorais.',scope='Exploração de variação, sem inferência causal ou aprovação operacional.'),dict(institution='NIST Dataplot',title='Standardize',url='https://www.itl.nist.gov/div898/software/dataplot/refman2/auxillar/standard.htm',consulted='2026-12-04',read='Referência à transformação por localização e escala. Nesta edição é explícito o desvio amostral, sem afirmar normalidade após a transformação.',scope='Padronização não valida origem nem qualidade dos dados.')]
