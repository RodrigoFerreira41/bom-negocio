export const lateCourses = {
  "qsms-036": {
    "title": "Análise dos Modos de Falha e seus Efeitos e Aplicação ao Processo (FMEA / PFMEA)",
    "hours": 8,
    "modules": [
      {
        "name": "Fundamentos da FMEA",
        "example": "Recebimento de sobressalentes: uma peça pode chegar com identificação incorreta, embora pareça visualmente íntegra.",
        "topics": [
          {
            "title": "Função",
            "concept": "descreva o que o processo deve entregar, com critério observável."
          },
          {
            "title": "Modo de falha",
            "concept": "descreva como a função pode deixar de ser satisfeita."
          },
          {
            "title": "Efeito",
            "concept": "registre a consequência possível para o processo, o cliente e o QSMS."
          }
        ]
      },
      {
        "name": "Escopo e equipe",
        "example": "Delimite o processo da entrada do pedido à liberação documental; inclua compras, almoxarifado e qualidade.",
        "topics": [
          {
            "title": "Fronteira",
            "concept": "liste início, fim e interfaces, evitando misturar processos."
          },
          {
            "title": "Equipe multidisciplinar",
            "concept": "reúna quem conhece requisitos, operação e registros."
          },
          {
            "title": "Premissas",
            "concept": "registre versão do processo, condições e dados ausentes."
          }
        ]
      },
      {
        "name": "Estrutura e função",
        "example": "Para a etapa conferência de certificado, a entrada é o certificado e a saída é a evidência de conformidade.",
        "topics": [
          {
            "title": "Análise de estrutura",
            "concept": "decomponha o processo em etapas e interfaces."
          },
          {
            "title": "Requisito",
            "concept": "vincule cada função a um critério de aceitação."
          },
          {
            "title": "Falhas de função",
            "concept": "considere ausência, execução incorreta, atraso e resultado incompleto."
          }
        ]
      },
      {
        "name": "Causas e mecanismos",
        "example": "Certificado divergente pode decorrer de cadastro desatualizado; é hipótese até verificar o histórico.",
        "topics": [
          {
            "title": "Causa potencial",
            "concept": "descreva mecanismo específico que poderia produzir a falha."
          },
          {
            "title": "Distinção",
            "concept": "modo, causa e efeito não são sinônimos."
          },
          {
            "title": "Evidência",
            "concept": "diferencie observação, hipótese e ocorrência documentada."
          }
        ]
      },
      {
        "name": "Controles existentes",
        "example": "A conferência por identificação e a análise do documento são controles distintos; avalie evidência de cada.",
        "topics": [
          {
            "title": "Prevenção",
            "concept": "reduz a chance de ocorrer a falha."
          },
          {
            "title": "Detecção",
            "concept": "identifica a falha antes da saída, sem necessariamente evitá-la."
          },
          {
            "title": "Eficácia",
            "concept": "não atribua crédito a controle que não foi demonstrado."
          }
        ]
      },
      {
        "name": "Severidade, ocorrência e detecção",
        "example": "Em escala didática 1–10, S=8, O=3 e D=4 dão NPR=96, apenas como apoio de priorização.",
        "topics": [
          {
            "title": "Severidade",
            "concept": "avalie a consequência, não sua probabilidade."
          },
          {
            "title": "Ocorrência",
            "concept": "estime frequência com dados ou declare a incerteza."
          },
          {
            "title": "Detecção",
            "concept": "considere capacidade do controle de revelar o modo antes da saída."
          }
        ]
      },
      {
        "name": "Priorização",
        "example": "Duas falhas com NPR 96 podem ter severidades diferentes; não trate o produto como decisão automática.",
        "topics": [
          {
            "title": "NPR",
            "concept": "multiplicação de índices ordinais é uma heurística, não risco absoluto."
          },
          {
            "title": "Prioridade de ação",
            "concept": "utilize o método e a escala adotados pela organização, sem inventar tabelas oficiais."
          },
          {
            "title": "Consequências críticas",
            "concept": "tratadas conforme requisitos e governança, independentemente do ranking."
          }
        ]
      },
      {
        "name": "Plano de ação",
        "example": "Para reduzir divergência cadastral, revisar origem do dado, testar consistência e acompanhar recorrência.",
        "topics": [
          {
            "title": "Ação",
            "concept": "relacione a medida à causa ou ao mecanismo de detecção."
          },
          {
            "title": "Responsabilidade",
            "concept": "defina entregável, responsável, prazo e evidência."
          },
          {
            "title": "Verificação",
            "concept": "reavalie índices apenas depois de comprovar o efeito."
          }
        ]
      },
      {
        "name": "Integração PFMEA e QSMS",
        "example": "Controle do fornecedor e conferência documental podem alimentar plano de controle e registros do SGI.",
        "topics": [
          {
            "title": "PFMEA",
            "concept": "focalize falhas do processo, não confunda com análise do projeto."
          },
          {
            "title": "Interfaces",
            "concept": "conecte controles a procedimentos, responsabilidades e plano de controle."
          },
          {
            "title": "Limites",
            "concept": "FMEA não substitui análise de risco operacional, autorizações ou avaliação especializada."
          }
        ]
      },
      {
        "name": "Oficina final",
        "example": "Monte cinco linhas da PFMEA do recebimento e explique a priorização com dados fictícios.",
        "topics": [
          {
            "title": "Rastreabilidade",
            "concept": "preserve vínculo entre função, modo, efeito, causa, controle e ação."
          },
          {
            "title": "Revisão",
            "concept": "examine duplicidades, evidências e coerência da escala."
          },
          {
            "title": "Entrega",
            "concept": "documente versões, pendências e como acompanhar eficácia."
          }
        ]
      }
    ],
    "references": [
      [
        "ASQ – Visão geral FMEA",
        "https://asq.org/quality-resources/fmea"
      ]
    ]
  },
  "qsms-037": {
    "title": "Matriz de Portfólio do Boston Consulting Group (BCG)",
    "hours": 8,
    "modules": [
      {
        "name": "Fundamentos da matriz BCG",
        "example": "Portfólio fictício: inspeção, calibração, treinamento e consultoria em mercados distintos.",
        "topics": [
          {
            "title": "Finalidade",
            "concept": "apoiar análise de portfólio, não decidir automaticamente investimentos."
          },
          {
            "title": "Crescimento do mercado",
            "concept": "aproxima atratividade por expansão da demanda."
          },
          {
            "title": "Participação relativa",
            "concept": "compara posição competitiva com concorrente de referência."
          }
        ]
      },
      {
        "name": "Definição do mercado",
        "example": "Inspeção offshore e inspeção residencial não devem ser somadas sem justificativa.",
        "topics": [
          {
            "title": "Segmentação",
            "concept": "delimite serviço, região, cliente e período."
          },
          {
            "title": "Mercado relevante",
            "concept": "use base de comparação consistente."
          },
          {
            "title": "Fonte",
            "concept": "identifique origem e confiabilidade dos dados de mercado."
          }
        ]
      },
      {
        "name": "Cálculo dos eixos",
        "example": "Mercado passou de 100 para 120 unidades: crescimento 20%. Participações 30% e 20% geram razão 1,5.",
        "topics": [
          {
            "title": "Crescimento",
            "concept": "(valor atual − anterior)/anterior × 100, com base positiva."
          },
          {
            "title": "Participação relativa",
            "concept": "participação própria dividida pela do concorrente de referência."
          },
          {
            "title": "Limiar",
            "concept": "declare cortes de crescimento e participação; não há corte universal de crescimento."
          }
        ]
      },
      {
        "name": "Quadrante estrela",
        "example": "Serviço A tem razão 1,5 e crescimento de 20%; limiar didático de 10%.",
        "topics": [
          {
            "title": "Estrela",
            "concept": "crescimento alto e participação relativa alta."
          },
          {
            "title": "Capacidade",
            "concept": "crescimento também pode exigir pessoal, recursos e investimento."
          },
          {
            "title": "Decisão",
            "concept": "testar demanda e capacidade antes de expandir."
          }
        ]
      },
      {
        "name": "Quadrante vaca leiteira",
        "example": "Serviço B tem razão 1,8 e crescimento de 3%; limiar 10%.",
        "topics": [
          {
            "title": "Vaca leiteira",
            "concept": "posição forte em mercado de crescimento baixo."
          },
          {
            "title": "Caixa",
            "concept": "avalie margem, fluxo real e obrigações antes de realocar recursos."
          },
          {
            "title": "Sustentação",
            "concept": "não retire recursos essenciais à qualidade e conformidade."
          }
        ]
      },
      {
        "name": "Quadrante interrogação",
        "example": "Serviço C tem razão 0,4 e crescimento de 18%.",
        "topics": [
          {
            "title": "Interrogação",
            "concept": "mercado em expansão e posição relativa menor."
          },
          {
            "title": "Hipótese",
            "concept": "crescimento não garante viabilidade individual."
          },
          {
            "title": "Teste",
            "concept": "defina marcos de aprendizado e limite de exposição."
          }
        ]
      },
      {
        "name": "Quadrante baixo-baixo",
        "example": "Serviço D tem razão 0,5 e crescimento de 2%.",
        "topics": [
          {
            "title": "Baixo-baixo",
            "concept": "posição e crescimento menores pelos cortes definidos."
          },
          {
            "title": "Valor complementar",
            "concept": "serviço pode sustentar contratos ou capacidades essenciais."
          },
          {
            "title": "Alternativas",
            "concept": "avaliar reposicionamento, manutenção ou saída, não presumir descontinuação."
          }
        ]
      },
      {
        "name": "Visualização",
        "example": "Represente quatro serviços em gráfico de quadrantes, com área proporcional à receita fictícia.",
        "topics": [
          {
            "title": "Eixos",
            "concept": "rotule unidade e sentido da escala de forma explícita."
          },
          {
            "title": "Bolhas",
            "concept": "indique variável de tamanho, sem misturar volume com lucro."
          },
          {
            "title": "Incerteza",
            "concept": "mostre intervalos ou cenários quando os dados forem estimados."
          }
        ]
      },
      {
        "name": "Decisão de portfólio",
        "example": "O serviço A cresce, mas tem margem negativa; B financia parte da operação.",
        "topics": [
          {
            "title": "Triangulação",
            "concept": "combine BCG, margem, caixa, risco e requisitos contratuais."
          },
          {
            "title": "Sensibilidade",
            "concept": "recalcule o quadrante com outro corte plausível."
          },
          {
            "title": "Governança",
            "concept": "documente critérios, decisão e responsável."
          }
        ]
      },
      {
        "name": "Oficina final",
        "example": "Construa BCG com A=(1,5;20%), B=(1,8;3%), C=(0,4;18%) e D=(0,5;2%).",
        "topics": [
          {
            "title": "Reprodução",
            "concept": "mostre cálculos, fontes e limites do cenário."
          },
          {
            "title": "Recomendação",
            "concept": "proponha decisões condicionadas a evidências adicionais."
          },
          {
            "title": "Revisão",
            "concept": "atualize com dados comparáveis em periodicidade definida."
          }
        ]
      }
    ],
    "references": [
      [
        "BCG – Matriz crescimento-participação",
        "https://www.bcg.com/about/overview/our-history/growth-share-matrix"
      ]
    ]
  },
  "qsms-038": {
    "title": "Ciclo Planejar, Executar, Verificar e Agir (Plan, Do, Check, Act) - PDCA",
    "hours": 8,
    "modules": [
      {
        "name": "Introdução ao PDCA",
        "example": "Em 40 inspeções de um mês, 10 tiveram retrabalho; a taxa inicial é 25%.",
        "topics": [
          {
            "title": "Ciclo",
            "concept": "planejar, executar, verificar e agir de forma iterativa."
          },
          {
            "title": "Problema",
            "concept": "diferença verificável entre resultado e objetivo."
          },
          {
            "title": "Melhoria",
            "concept": "formular e testar mudança antes de institucionalizar."
          }
        ]
      },
      {
        "name": "Planejar: problema",
        "example": "Delimite retrabalho de documentos recebidos no período de um mês.",
        "topics": [
          {
            "title": "Escopo",
            "concept": "defina processo, período, população e condição."
          },
          {
            "title": "Indicador",
            "concept": "escolha numerador, denominador e fonte."
          },
          {
            "title": "Meta",
            "concept": "defina resultado e prazo, sem prometer causalidade."
          }
        ]
      },
      {
        "name": "Planejar: causas",
        "example": "Em 10 retrabalhos, seis envolvem campos incompletos; a causa ainda precisa ser confirmada.",
        "topics": [
          {
            "title": "Estratificação",
            "concept": "organize dados por categoria sem alterar a base."
          },
          {
            "title": "Hipótese",
            "concept": "descreva mecanismo e teste possível."
          },
          {
            "title": "Prioridade",
            "concept": "escolha intervenção proporcional às evidências."
          }
        ]
      },
      {
        "name": "Planejar: experimento",
        "example": "Teste um formulário revisado em um lote definido e acompanhe a taxa.",
        "topics": [
          {
            "title": "Intervenção",
            "concept": "enuncie a mudança e o resultado esperado."
          },
          {
            "title": "Plano",
            "concept": "explicite quem faz, quando e com quais critérios."
          },
          {
            "title": "Comparabilidade",
            "concept": "estabeleça condições de coleta e possíveis confundidores."
          }
        ]
      },
      {
        "name": "Executar",
        "example": "A equipe usa o formulário revisado em 30 registros fictícios.",
        "topics": [
          {
            "title": "Piloto",
            "concept": "aplique em escopo limitado e autorizado."
          },
          {
            "title": "Registro",
            "concept": "documente desvios, treinamento e execução."
          },
          {
            "title": "Integridade",
            "concept": "não ajuste dados para melhorar o resultado."
          }
        ]
      },
      {
        "name": "Verificar: medir",
        "example": "Após o piloto, 3 de 30 registros tiveram retrabalho: 10%, queda de 15 pontos percentuais.",
        "topics": [
          {
            "title": "Comparação",
            "concept": "utilize indicadores com definição e denominador consistentes."
          },
          {
            "title": "Variação",
            "concept": "observe dispersão e sequência temporal, além da média."
          },
          {
            "title": "Efeito",
            "concept": "diferencie mudança observada de causalidade comprovada."
          }
        ]
      },
      {
        "name": "Verificar: aprender",
        "example": "O novo formulário coincidiu com uma mudança de fornecedor; resultado exige investigação.",
        "topics": [
          {
            "title": "Alternativas",
            "concept": "considere outros fatores que poderiam explicar a mudança."
          },
          {
            "title": "Eficácia",
            "concept": "confronte meta, qualidade e efeitos indesejados."
          },
          {
            "title": "Aprendizagem",
            "concept": "registre o que funcionou, falhou e precisa ser testado."
          }
        ]
      },
      {
        "name": "Agir: padronizar",
        "example": "Se o resultado se sustentar, revisar formulário, orientação e registro de versões.",
        "topics": [
          {
            "title": "Padronização",
            "concept": "incorporar mudança validada aos documentos e rotina."
          },
          {
            "title": "Responsabilidade",
            "concept": "designar responsável pelo padrão e acompanhamento."
          },
          {
            "title": "Controle",
            "concept": "monitorar recorrência com gatilhos de revisão."
          }
        ]
      },
      {
        "name": "Agir: reiniciar",
        "example": "Se a taxa subir novamente, verificar aderência e reiniciar análise.",
        "topics": [
          {
            "title": "Contramedida",
            "concept": "corrigir causas de perda de controle, não mascarar sintomas."
          },
          {
            "title": "Repetição",
            "concept": "novo ciclo com perguntas atualizadas."
          },
          {
            "title": "Gestão",
            "concept": "comunicar resultados e limites às partes interessadas."
          }
        ]
      },
      {
        "name": "Oficina final",
        "example": "Entregue PDCA do retrabalho com linha de base 10/40 e piloto 3/30.",
        "topics": [
          {
            "title": "Síntese",
            "concept": "mostrar problema, plano, execução, verificação e decisão."
          },
          {
            "title": "Indicador",
            "concept": "registrar calculo, fonte e critério de sucesso."
          },
          {
            "title": "Evidência",
            "concept": "separar proposta de ação efetivamente implantada."
          }
        ]
      }
    ],
    "references": [
      [
        "ASQ – Melhoria contínua e PDCA",
        "https://asq.org/quality-resources/continuous-improvement/"
      ]
    ]
  },
  "qsms-039": {
    "title": "Definir, Medir, Analisar, Melhorar e Controlar (Define, Measure, Analyze, Improve, Control) - DMAIC",
    "hours": 8,
    "modules": [
      {
        "name": "Fundamentos do DMAIC",
        "example": "Registros de inspeção demoram de 2 a 9 dias para ser encerrados; há um problema de variabilidade.",
        "topics": [
          {
            "title": "Finalidade",
            "concept": "melhorar processo existente com dados e investigação estruturada."
          },
          {
            "title": "Fases",
            "concept": "definir, medir, analisar, melhorar e controlar."
          },
          {
            "title": "Seleção",
            "concept": "problemas simples podem não exigir projeto DMAIC completo."
          }
        ]
      },
      {
        "name": "Define: projeto",
        "example": "Cliente interno espera liberação documental em até três dias; confirme esse requisito.",
        "topics": [
          {
            "title": "Charter",
            "concept": "problema, objetivo, escopo, responsáveis e benefícios esperados."
          },
          {
            "title": "Voz do cliente",
            "concept": "traduzir necessidade em requisito mensurável."
          },
          {
            "title": "SIPOC",
            "concept": "representar alto nível e interfaces antes do detalhamento."
          }
        ]
      },
      {
        "name": "Measure: operacionalização",
        "example": "Defina tempo como dias corridos entre entrada completa e liberação registrada.",
        "topics": [
          {
            "title": "Definição operacional",
            "concept": "regra de início, fim, unidade e exclusões."
          },
          {
            "title": "Plano de coleta",
            "concept": "período, fonte, amostra e responsabilidades."
          },
          {
            "title": "Sistema de medição",
            "concept": "verificar consistência e integridade dos registros."
          }
        ]
      },
      {
        "name": "Measure: linha de base",
        "example": "Amostra de 2, 3, 4, 5, 6 dias tem média 4 dias; apenas dois atendem ≤3.",
        "topics": [
          {
            "title": "Centro",
            "concept": "média ou mediana conforme dados e objetivo."
          },
          {
            "title": "Dispersão",
            "concept": "avaliar variação, não somente média."
          },
          {
            "title": "Desempenho",
            "concept": "declarar tamanho da amostra, taxa de atendimento e limites."
          }
        ]
      },
      {
        "name": "Analyze: causas",
        "example": "Casos demorados concentram divergências documentais, mas não conclua causa antes de testar.",
        "topics": [
          {
            "title": "Estratificação",
            "concept": "comparar grupos com critérios consistentes."
          },
          {
            "title": "Ferramentas",
            "concept": "Pareto, dispersão e causa raiz conforme pergunta."
          },
          {
            "title": "Verificação",
            "concept": "testar explicações alternativas, não confundir correlação com causa."
          }
        ]
      },
      {
        "name": "Analyze: capacidade e risco",
        "example": "Sem distribuição adequada, estabilidade e especificações, não calcular índices de capacidade como conclusão.",
        "topics": [
          {
            "title": "Estabilidade",
            "concept": "investigar sinais especiais em dados temporais."
          },
          {
            "title": "Especificação",
            "concept": "requisito do cliente, não limite de controle."
          },
          {
            "title": "Capacidade",
            "concept": "usar método compatível com dados e premissas demonstradas."
          }
        ]
      },
      {
        "name": "Improve: alternativa",
        "example": "Comparar checklist eletrônico com conferência adicional, mediante teste de pequena escala.",
        "topics": [
          {
            "title": "Seleção",
            "concept": "critérios de impacto, esforço, risco e viabilidade."
          },
          {
            "title": "Piloto",
            "concept": "delimitar mudança e medir resultado com critério definido."
          },
          {
            "title": "Riscos",
            "concept": "avaliar possíveis falhas e consequências não previstas."
          }
        ]
      },
      {
        "name": "Improve: comprovação",
        "example": "Piloto fictício reduz mediana de 5 para 3 dias; verifique mix e representatividade.",
        "topics": [
          {
            "title": "Comparação",
            "concept": "usar mesma definição operacional e condições comparáveis."
          },
          {
            "title": "Validação",
            "concept": "medir melhoria e impactos adversos, declarando limitações."
          },
          {
            "title": "Implantação",
            "concept": "planejar transição, recursos e responsáveis."
          }
        ]
      },
      {
        "name": "Control: sustentação",
        "example": "Monitorar prazo semanal, aderência ao checklist e recorrência de divergências.",
        "topics": [
          {
            "title": "Plano de controle",
            "concept": "variável, frequência, responsável, limite e reação."
          },
          {
            "title": "Padronização",
            "concept": "atualizar documentos, treinar e registrar alteração."
          },
          {
            "title": "Reação",
            "concept": "definir investigação quando resultados se afastarem do padrão."
          }
        ]
      },
      {
        "name": "Oficina final",
        "example": "Prepare dossiê DMAIC para prazo de documentação com dados fictícios.",
        "topics": [
          {
            "title": "Entrega",
            "concept": "apresentar charter, medição, causas verificadas, teste e controle."
          },
          {
            "title": "Rastreabilidade",
            "concept": "ligar solução à causa sustentada por evidências."
          },
          {
            "title": "Limite",
            "concept": "não anunciar ganhos reais, economia ou capacidade sem dados."
          }
        ]
      }
    ],
    "references": [
      [
        "ASQ – Processo DMAIC",
        "https://asq.org/quality-resources/dmaic"
      ]
    ]
  },
  "qsms-040": {
    "title": "Relatório A3",
    "hours": 8,
    "modules": [
      {
        "name": "Fundamentos do A3",
        "example": "Uma peça de reposição está indisponível e o processo de planejamento precisa ser estudado.",
        "topics": [
          {
            "title": "A3",
            "concept": "comunicação concisa de raciocínio e melhoria, não apenas formato de papel."
          },
          {
            "title": "Pensamento",
            "concept": "articular problema, análise, contramedida e aprendizado."
          },
          {
            "title": "Diálogo",
            "concept": "usar o relatório para engajar partes e revisar evidências."
          }
        ]
      },
      {
        "name": "Contexto",
        "example": "O pedido da peça chegou tarde, mas não há evidência sobre a origem do atraso.",
        "topics": [
          {
            "title": "Contextualização",
            "concept": "explicar por que o problema importa para cliente e processo."
          },
          {
            "title": "Escopo",
            "concept": "distinguir problema específico de problemas correlatos."
          },
          {
            "title": "Participantes",
            "concept": "identificar atores e interfaces sem atribuir culpa."
          }
        ]
      },
      {
        "name": "Situação atual",
        "example": "Em 20 pedidos simulados, 5 chegaram fora do prazo acordado.",
        "topics": [
          {
            "title": "Fato",
            "concept": "descrever situação observável, período e fonte."
          },
          {
            "title": "Visualização",
            "concept": "mostrar fluxo, dados e pontos de espera."
          },
          {
            "title": "Lacuna",
            "concept": "comparar condição observada com a esperada."
          }
        ]
      },
      {
        "name": "Meta",
        "example": "Pretende-se reduzir atrasos de 25% para 10% em dois ciclos de teste.",
        "topics": [
          {
            "title": "Resultado",
            "concept": "definir indicador, prazo e alvo verificável."
          },
          {
            "title": "Critérios",
            "concept": "preservar qualidade, segurança e obrigações aplicáveis."
          },
          {
            "title": "Viabilidade",
            "concept": "tratar meta como intenção, não resultado."
          }
        ]
      },
      {
        "name": "Causa raiz",
        "example": "Atrasos coincidem com códigos inconsistentes no pedido; validar mecanismo.",
        "topics": [
          {
            "title": "Hipótese",
            "concept": "descrever relação causal a investigar."
          },
          {
            "title": "Evidência",
            "concept": "revisar histórico de pedidos e explicações alternativas."
          },
          {
            "title": "Raiz",
            "concept": "tratar mecanismo sistêmico, não procurar culpado."
          }
        ]
      },
      {
        "name": "Contramedidas",
        "example": "Revisar lista de códigos e executar teste controlado de solicitação.",
        "topics": [
          {
            "title": "Contramedida",
            "concept": "responder à causa verificada e limitar efeitos indesejados."
          },
          {
            "title": "Alternativas",
            "concept": "comparar impacto, esforço e risco."
          },
          {
            "title": "Escolha",
            "concept": "justificar a seleção e registrar opções rejeitadas."
          }
        ]
      },
      {
        "name": "Plano de execução",
        "example": "O responsável por suprimentos testa o modelo de pedido em dez casos fictícios.",
        "topics": [
          {
            "title": "Plano",
            "concept": "explicitar ação, dono, prazo e evidência."
          },
          {
            "title": "Dependências",
            "concept": "identificar interfaces e recursos necessários."
          },
          {
            "title": "Risco",
            "concept": "prever contingência e condição de interrupção."
          }
        ]
      },
      {
        "name": "Acompanhamento",
        "example": "Após teste, dois de dez pedidos ainda atrasaram: taxa 20%.",
        "topics": [
          {
            "title": "Verificação",
            "concept": "comparar resultado à meta com base equivalente."
          },
          {
            "title": "Eficácia",
            "concept": "observar recorrência ao longo do tempo."
          },
          {
            "title": "Revisão",
            "concept": "ajustar hipóteses se a mudança for insuficiente."
          }
        ]
      },
      {
        "name": "Aprendizado e comunicação",
        "example": "A equipe observa resultado parcial; registra próximos testes.",
        "topics": [
          {
            "title": "Narrativa",
            "concept": "apresentar lógica de forma legível e objetiva."
          },
          {
            "title": "Revisão",
            "concept": "atualizar A3 conforme novas evidências."
          },
          {
            "title": "Transferência",
            "concept": "avaliar aplicabilidade antes de replicar."
          }
        ]
      },
      {
        "name": "Oficina final",
        "example": "Entregue A3 de uma página, com 5/20 atrasos iniciais e 2/10 após teste.",
        "topics": [
          {
            "title": "Coerência",
            "concept": "cada seção deve se conectar à anterior."
          },
          {
            "title": "Evidência",
            "concept": "incluir dados, responsáveis, datas e lacunas."
          },
          {
            "title": "Decisão",
            "concept": "propor continuidade ou ajuste com critério verificável."
          }
        ]
      }
    ],
    "references": [
      [
        "Lean Enterprise Institute – Relatório A3",
        "https://www.lean.org/lexicon-terms/a3-report/"
      ]
    ]
  },
  "qsms-041": {
    "title": "Mapeamento de Fornecedores, Entradas, Processo, Saídas e Clientes (Suppliers, Inputs, Process, Outputs, Customers) - SIPOC",
    "hours": 8,
    "modules": [
      {
        "name": "Fundamentos do SIPOC",
        "example": "Processo de aquisição a inspeção: pedido, material, conferência e liberação.",
        "topics": [
          {
            "title": "Finalidade",
            "concept": "visão de alto nível antes de detalhar fluxo."
          },
          {
            "title": "Sigla",
            "concept": "fornecedores, entradas, processo, saídas e clientes."
          },
          {
            "title": "Limite",
            "concept": "não confundir SIPOC com fluxograma de decisões."
          }
        ]
      },
      {
        "name": "Fronteiras",
        "example": "Início: solicitação completa. Fim: registro de inspeção e status do material.",
        "topics": [
          {
            "title": "Início",
            "concept": "evento observável que aciona o processo."
          },
          {
            "title": "Fim",
            "concept": "produto ou serviço entregue e aceito por cliente definido."
          },
          {
            "title": "Escopo",
            "concept": "explicitar exclusões e interfaces."
          }
        ]
      },
      {
        "name": "Fornecedores",
        "example": "Compras fornece pedido e fornecedor externo entrega peça e documentação.",
        "topics": [
          {
            "title": "Fornecedor",
            "concept": "quem fornece entrada necessária ao processo."
          },
          {
            "title": "Interno versus externo",
            "concept": "identifique papel e responsabilidade."
          },
          {
            "title": "Qualidade",
            "concept": "especifique requisito da entrada e forma de verificar."
          }
        ]
      },
      {
        "name": "Entradas",
        "example": "Entram pedido, especificação, peça, certificado e requisitos de inspeção.",
        "topics": [
          {
            "title": "Entrada",
            "concept": "informação, insumo ou condição necessária ao processo."
          },
          {
            "title": "Requisito",
            "concept": "atributo esperado e critério de aceitação."
          },
          {
            "title": "Variabilidade",
            "concept": "sinalize entradas faltantes, duplicadas ou incertas."
          }
        ]
      },
      {
        "name": "Processo",
        "example": "Receber, identificar, conferir documentos, inspecionar, registrar e liberar.",
        "topics": [
          {
            "title": "Macroetapas",
            "concept": "use verbos e ordem lógica em alto nível."
          },
          {
            "title": "Interfaces",
            "concept": "indicar troca entre funções e sistemas."
          },
          {
            "title": "Exceções",
            "concept": "identificar fluxo de não conformes, detalhando fora do SIPOC."
          }
        ]
      },
      {
        "name": "Saídas",
        "example": "Saídas são registro de inspeção, status de material e solicitação de tratamento de desvio.",
        "topics": [
          {
            "title": "Saída",
            "concept": "resultado entregue por uma etapa ou processo."
          },
          {
            "title": "Requisito",
            "concept": "condição que permite uso e aceitação pelo cliente."
          },
          {
            "title": "Evidência",
            "concept": "registro, data, identificação e rastreabilidade."
          }
        ]
      },
      {
        "name": "Clientes",
        "example": "Almoxarifado usa status; manutenção usa material liberado; qualidade usa registro.",
        "topics": [
          {
            "title": "Cliente",
            "concept": "quem recebe ou utiliza a saída."
          },
          {
            "title": "Voz do cliente",
            "concept": "converter necessidade em requisito explícito."
          },
          {
            "title": "Conflitos",
            "concept": "documentar necessidades incompatíveis e decidir com responsáveis."
          }
        ]
      },
      {
        "name": "Métricas",
        "example": "De 50 registros, 45 atendem prazo acordado: 90%.",
        "topics": [
          {
            "title": "Indicador",
            "concept": "medir saída, tempo, qualidade ou interface."
          },
          {
            "title": "Dados",
            "concept": "definir numerador, denominador, período e fonte."
          },
          {
            "title": "Uso",
            "concept": "selecionar poucas métricas que orientem decisões."
          }
        ]
      },
      {
        "name": "Integração com SGI",
        "example": "Entrada fora de especificação exige tratamento documentado conforme processo aplicável.",
        "topics": [
          {
            "title": "Riscos",
            "concept": "identificar pontos de falha sem substituir análise formal."
          },
          {
            "title": "Documentação",
            "concept": "relacionar procedimentos, registros e controles."
          },
          {
            "title": "Validação",
            "concept": "confirmar SIPOC com equipe que executa o processo."
          }
        ]
      },
      {
        "name": "Oficina final",
        "example": "Monte SIPOC da aquisição à inspeção, incluindo cinco colunas e limites definidos.",
        "topics": [
          {
            "title": "Consistência",
            "concept": "toda saída deve ter cliente e todo processo deve ter entradas."
          },
          {
            "title": "Confirmação",
            "concept": "verificar fornecedores, requisitos, responsáveis e interfaces."
          },
          {
            "title": "Aplicação",
            "concept": "usar SIPOC como base para mapa detalhado e melhoria."
          }
        ]
      }
    ],
    "references": [
      [
        "ASQ – Diagrama SIPOC",
        "https://asq.org/quality-resources/sipoc/"
      ]
    ]
  },
  "qsms-042": {
    "title": "Diagrama de Tartaruga",
    "hours": 8,
    "modules": [
      {
        "name": "Introdução ao diagrama de tartaruga",
        "example": "Processo fictício de calibração de instrumentos: do recebimento à decisão de status.",
        "topics": [
          {
            "title": "Finalidade",
            "concept": "descrever processo por perspectivas complementares."
          },
          {
            "title": "Centro",
            "concept": "nome, propósito e resultado esperado do processo."
          },
          {
            "title": "Limite",
            "concept": "não é requisito normativo por si só, nem substitui procedimento."
          }
        ]
      },
      {
        "name": "Escopo e interfaces",
        "example": "Entrada no laboratório e saída registrada com identificação e estado.",
        "topics": [
          {
            "title": "Fronteira",
            "concept": "determinar início, fim e interfaces de processo."
          },
          {
            "title": "Proprietário",
            "concept": "responsável por desempenho e tratamento de desvios."
          },
          {
            "title": "Dependência",
            "concept": "explicitar processos que fornecem ou recebem elementos."
          }
        ]
      },
      {
        "name": "Entradas",
        "example": "Pedido de calibração, identificação, requisitos e condição do instrumento.",
        "topics": [
          {
            "title": "Entrada",
            "concept": "recurso informacional ou material necessário à transformação."
          },
          {
            "title": "Critério",
            "concept": "verificar completude e requisitos aplicáveis."
          },
          {
            "title": "Rastreabilidade",
            "concept": "preservar identificação e referência de cada entrada."
          }
        ]
      },
      {
        "name": "Saídas",
        "example": "Registro de calibração, condição de aceitação e encaminhamento de desvio.",
        "topics": [
          {
            "title": "Saída",
            "concept": "produto, informação ou serviço resultante."
          },
          {
            "title": "Aceitação",
            "concept": "estabelecer critérios e responsável pela decisão."
          },
          {
            "title": "Destinatário",
            "concept": "identificar processo ou cliente que recebe a saída."
          }
        ]
      },
      {
        "name": "Com quê: recursos",
        "example": "Padrões apropriados e sistemas de registro dependem de verificação de adequação.",
        "topics": [
          {
            "title": "Infraestrutura",
            "concept": "identificar recursos e condição para execução."
          },
          {
            "title": "Equipamentos",
            "concept": "avaliar adequação e status conforme requisitos autorizados."
          },
          {
            "title": "Informação",
            "concept": "indicar sistemas, versões, disponibilidade e proteção de dados."
          }
        ]
      },
      {
        "name": "Com quem: competência",
        "example": "Equipe responsável deve ter competência comprovada conforme matriz aplicável.",
        "topics": [
          {
            "title": "Papéis",
            "concept": "separar execução, revisão e decisão quando requerido."
          },
          {
            "title": "Competência",
            "concept": "demonstrar formação, experiência e evidência de capacidade."
          },
          {
            "title": "Treinamento",
            "concept": "tratar lacunas com plano e verificação de eficácia."
          }
        ]
      },
      {
        "name": "Como: métodos",
        "example": "Procedimentos vigentes orientam recebimento, execução e registro do resultado.",
        "topics": [
          {
            "title": "Método",
            "concept": "vincular documentos aplicáveis e critérios de execução."
          },
          {
            "title": "Controle",
            "concept": "registrar etapa crítica e responsável."
          },
          {
            "title": "Mudança",
            "concept": "revisar versão e comunicar alterações antes de implementar."
          }
        ]
      },
      {
        "name": "Quanto: indicadores",
        "example": "De 30 instrumentos, 27 tiveram retorno no prazo: 90%.",
        "topics": [
          {
            "title": "Métrica",
            "concept": "vincular resultado ao objetivo do processo."
          },
          {
            "title": "Fonte",
            "concept": "especificar frequência, regra de cálculo e responsável."
          },
          {
            "title": "Reação",
            "concept": "definir o que investigar se houver desvio."
          }
        ]
      },
      {
        "name": "Riscos e oportunidades",
        "example": "Registro com identificação incorreta pode gerar perda de rastreabilidade; verificar controles.",
        "topics": [
          {
            "title": "Risco",
            "concept": "considerar condições, causas, efeitos e controles existentes."
          },
          {
            "title": "Oportunidade",
            "concept": "propor melhoria com critério de eficácia."
          },
          {
            "title": "Integração",
            "concept": "relacionar evidências ao SGI sem alegar conformidade sem auditoria."
          }
        ]
      },
      {
        "name": "Oficina final",
        "example": "Monte tartaruga do processo de calibração, com centro, entradas, saídas, recursos, competências, métodos e métricas.",
        "topics": [
          {
            "title": "Completude",
            "concept": "conferir todas as perspectivas do processo."
          },
          {
            "title": "Rastreabilidade",
            "concept": "conectar cada elemento a evidência ou pendência."
          },
          {
            "title": "Revisão",
            "concept": "validar com responsável e atualizar após mudança."
          }
        ]
      }
    ],
    "references": [
      [
        "SMMT – Abordagem de processos e diagrama de tartaruga",
        "https://www.smmtqm.co.uk/wp-content/uploads/sites/6/2018/11/AQMS-Workshop-risk-based-thinking-Max-Coller.pdf"
      ]
    ]
  },
  "qsms-043": {
    "title": "Programa dos Cinco Sensos: Utilização, Organização, Limpeza, Padronização e Disciplina (Seiri, Seiton, Seiso, Seiketsu e Shitsuke) - 5S",
    "hours": 8,
    "modules": [
      {
        "name": "Fundamentos do 5S",
        "example": "Uma oficina fictícia contém itens duplicados, etiquetas ilegíveis e materiais sem local definido.",
        "topics": [
          {
            "title": "Propósito",
            "concept": "criar condições de organização, visibilidade e sustentação."
          },
          {
            "title": "Cinco sensos",
            "concept": "utilização, organização, limpeza, padronização e disciplina."
          },
          {
            "title": "Limites",
            "concept": "5S não substitui requisitos de segurança ou descarte autorizado."
          }
        ]
      },
      {
        "name": "Seiri: utilização",
        "example": "Há 12 itens em uma bancada; 4 não têm uso identificado no processo.",
        "topics": [
          {
            "title": "Classificação",
            "concept": "separar necessário, desnecessário e de situação incerta."
          },
          {
            "title": "Destino",
            "concept": "encaminhar excedentes conforme autorização e regra aplicável."
          },
          {
            "title": "Evidência",
            "concept": "registrar decisão e responsável, evitando descarte precipitado."
          }
        ]
      },
      {
        "name": "Seiton: organização",
        "example": "Ferramentas de uso diário ficam em locais não identificados.",
        "topics": [
          {
            "title": "Sinalização",
            "concept": "estabelecer local definido, identificação e retorno."
          },
          {
            "title": "Acesso",
            "concept": "considerar frequência, ergonomia e requisitos aplicáveis."
          },
          {
            "title": "Inventário",
            "concept": "comparar item, quantidade e localização com registro."
          }
        ]
      },
      {
        "name": "Seiso: limpeza",
        "example": "Uma área apresenta resíduos e pequenas inconformidades visuais; a equipe não deve intervir fora de autorização.",
        "topics": [
          {
            "title": "Inspeção",
            "concept": "identificar anormalidades enquanto se conserva a área."
          },
          {
            "title": "Causa",
            "concept": "buscar fonte da sujeira em vez de apenas limpar repetidamente."
          },
          {
            "title": "Segurança",
            "concept": "usar procedimentos e responsáveis autorizados para tratamento."
          }
        ]
      },
      {
        "name": "Seiketsu: padronização",
        "example": "A equipe define foto de condição desejada, checklist e frequência.",
        "topics": [
          {
            "title": "Padrão visual",
            "concept": "facilitar reconhecimento de conformidade e desvio."
          },
          {
            "title": "Rotina",
            "concept": "explicitar responsáveis, periodicidade e evidência."
          },
          {
            "title": "Versão",
            "concept": "atualizar padrão após mudança aprovada."
          }
        ]
      },
      {
        "name": "Shitsuke: disciplina",
        "example": "Checklists são preenchidos em alguns turnos, mas não em todos.",
        "topics": [
          {
            "title": "Sustentação",
            "concept": "integrar a prática às rotinas reais de trabalho."
          },
          {
            "title": "Feedback",
            "concept": "discutir causas de desvios e adaptar condições de execução."
          },
          {
            "title": "Liderança",
            "concept": "demonstrar exemplo e acompanhar de forma não punitiva."
          }
        ]
      },
      {
        "name": "Diagnóstico e auditoria",
        "example": "Auditoria didática avalia dez critérios; sete atendidos: 70%.",
        "topics": [
          {
            "title": "Critério",
            "concept": "definir o que será observado e a escala de pontuação."
          },
          {
            "title": "Evidência",
            "concept": "registrar achado observável, evitando opiniões vagas."
          },
          {
            "title": "Comparabilidade",
            "concept": "repetir a avaliação com método consistente."
          }
        ]
      },
      {
        "name": "Ações e gestão visual",
        "example": "Etiquetas ausentes, itens sem local e campos de inspeção incompletos são priorizados.",
        "topics": [
          {
            "title": "Prioridade",
            "concept": "considerar impacto, frequência e requisitos de segurança."
          },
          {
            "title": "Plano",
            "concept": "ação, responsável, prazo e verificação de eficácia."
          },
          {
            "title": "Gestão visual",
            "concept": "comunicar condições esperadas e desvios sem poluir a área."
          }
        ]
      },
      {
        "name": "Indicadores e sustentação",
        "example": "Tempo de busca hipotético cai de 8 para 4 minutos; repetir medição em amostra comparável.",
        "topics": [
          {
            "title": "Indicador",
            "concept": "medir organização, tempo ou recorrência com regra definida."
          },
          {
            "title": "Eficácia",
            "concept": "avaliar resultado real e manutenção no tempo."
          },
          {
            "title": "Revisão",
            "concept": "ajustar padrão após mudanças no processo e equipe."
          }
        ]
      },
      {
        "name": "Oficina final",
        "example": "Produza diagnóstico simulado da oficina com cinco sensos, achados e plano de sustentação.",
        "topics": [
          {
            "title": "Entrega",
            "concept": "antes/depois apenas com evidência autorizada e fictícia."
          },
          {
            "title": "Verificação",
            "concept": "identificar pendências, responsável e prazo."
          },
          {
            "title": "Consolidação",
            "concept": "revisar rotina de acompanhamento e critérios."
          }
        ]
      }
    ],
    "references": [
      [
        "Lean Enterprise Institute – 5S",
        "https://www.lean.org/lexicon-terms/five-s/"
      ]
    ]
  },
  "qsms-044": {
    "title": "Kanban",
    "hours": 8,
    "modules": [
      {
        "name": "Introdução ao Kanban",
        "example": "Fluxo de registros de inspeção: a fazer, em execução, revisão e concluído.",
        "topics": [
          {
            "title": "Kanban",
            "concept": "sinalizar demanda e controlar fluxo, não apenas listar tarefas."
          },
          {
            "title": "Puxado",
            "concept": "iniciar trabalho quando há demanda e capacidade disponível."
          },
          {
            "title": "Visibilidade",
            "concept": "tornar estados, bloqueios e critérios compreensíveis."
          }
        ]
      },
      {
        "name": "Mapeamento do fluxo",
        "example": "O processo recebe solicitações, analisa registros, revisa e encerra.",
        "topics": [
          {
            "title": "Etapas",
            "concept": "representar estados reais de trabalho."
          },
          {
            "title": "Entrada e saída",
            "concept": "definir critérios explícitos de passagem."
          },
          {
            "title": "Bloqueio",
            "concept": "identificar impedimento e quem deve atuar."
          }
        ]
      },
      {
        "name": "Cartões e políticas",
        "example": "Cartão contém ID fictício, tipo de demanda, prioridade e data de entrada.",
        "topics": [
          {
            "title": "Cartão",
            "concept": "unidade rastreável de trabalho, sem informação sensível desnecessária."
          },
          {
            "title": "Política",
            "concept": "regra de seleção, passagem e tratamento de exceções."
          },
          {
            "title": "Responsabilidade",
            "concept": "clareza sobre quem movimenta ou revisa cada item."
          }
        ]
      },
      {
        "name": "Limites de WIP",
        "example": "Execução com limite 3 e três cartões ativos: não puxar um quarto sem tratar capacidade.",
        "topics": [
          {
            "title": "WIP",
            "concept": "total de itens iniciados e não concluídos em determinado limite."
          },
          {
            "title": "Limite",
            "concept": "restrição explícita para reduzir sobrecarga e revelar gargalos."
          },
          {
            "title": "Exceção",
            "concept": "urgência deve seguir política documentada, não quebrar regra silenciosamente."
          }
        ]
      },
      {
        "name": "Reposição puxada",
        "example": "Consumível fictício usa sinal de reposição ao atingir ponto definido; capacidade deve ser validada.",
        "topics": [
          {
            "title": "Sinal",
            "concept": "evento que autoriza reposição ou início de trabalho."
          },
          {
            "title": "Lead time",
            "concept": "duração entre solicitação e entrega conforme definição."
          },
          {
            "title": "Limites",
            "concept": "dimensionamento depende de consumo, reposição e variabilidade, não valor arbitrário."
          }
        ]
      },
      {
        "name": "Métricas de fluxo",
        "example": "Cinco itens concluídos em uma semana: throughput de cinco por semana.",
        "topics": [
          {
            "title": "Throughput",
            "concept": "quantidade concluída por período."
          },
          {
            "title": "Cycle time",
            "concept": "tempo entre início e conclusão conforme métrica definida."
          },
          {
            "title": "Lead time",
            "concept": "tempo desde solicitação até entrega, quando assim definido."
          }
        ]
      },
      {
        "name": "Gargalos e bloqueios",
        "example": "Há quatro itens em revisão, limite 2; verificar causas e capacidade.",
        "topics": [
          {
            "title": "Gargalo",
            "concept": "restrição persistente no fluxo, não presumir causa pelo quadro."
          },
          {
            "title": "Bloqueios",
            "concept": "registrar duração, motivo e responsável pela resolução."
          },
          {
            "title": "Melhoria",
            "concept": "ajustar processo de forma testada, preservando inspeções obrigatórias."
          }
        ]
      },
      {
        "name": "Priorização e classes",
        "example": "Uma demanda emergencial é registrada com justificativa e trilha auditável.",
        "topics": [
          {
            "title": "Políticas",
            "concept": "distinguir urgência, prazo e impacto mediante critérios definidos."
          },
          {
            "title": "Equidade",
            "concept": "evitar priorização oculta de demandas por preferência pessoal."
          },
          {
            "title": "Riscos",
            "concept": "não usar limite de fluxo para dispensar controles obrigatórios."
          }
        ]
      },
      {
        "name": "Revisões e melhoria",
        "example": "A equipe revisa lead time, WIP e bloqueios periodicamente.",
        "topics": [
          {
            "title": "Revisão",
            "concept": "observar tendências e conversar sobre impedimentos."
          },
          {
            "title": "Experimento",
            "concept": "testar um ajuste de limite ou etapa e medir efeito."
          },
          {
            "title": "Sustentação",
            "concept": "documentar política e manter dados comparáveis."
          }
        ]
      },
      {
        "name": "Oficina final",
        "example": "Construa quadro fictício de inspeção com quatro estados, limites, políticas e seis cartões.",
        "topics": [
          {
            "title": "Coerência",
            "concept": "cada cartão possui estado, ID e critério de passagem."
          },
          {
            "title": "Métricas",
            "concept": "calcular throughput e tempo com dados simulados."
          },
          {
            "title": "Plano",
            "concept": "indicar melhoria testável e rotina de avaliação."
          }
        ]
      }
    ],
    "references": [
      [
        "Lean Enterprise Institute – Kanban",
        "https://www.lean.org/lexicon-terms/kanban/"
      ]
    ]
  },
  "qsms-045": {
    "title": "Desdobramento da Função Qualidade (Quality Function Deployment) - QFD",
    "hours": 8,
    "modules": [
      {
        "name": "Fundamentos do QFD",
        "example": "Kit de inspeção fictício: usuários querem identificação clara, facilidade de transporte e resistência.",
        "topics": [
          {
            "title": "Finalidade",
            "concept": "traduzir necessidades do cliente em requisitos técnicos verificáveis."
          },
          {
            "title": "Voz do cliente",
            "concept": "colher necessidades, contexto e importância."
          },
          {
            "title": "Casa da qualidade",
            "concept": "organizar relações para apoiar decisão, não prova de conformidade."
          }
        ]
      },
      {
        "name": "Coleta das necessidades",
        "example": "Entrevistas fictícias com três usuários indicam dificuldade de localizar componentes.",
        "topics": [
          {
            "title": "Necessidade",
            "concept": "escrever na linguagem do usuário sem antecipar solução."
          },
          {
            "title": "Amostra",
            "concept": "indicar quem participou e limites de representatividade."
          },
          {
            "title": "Síntese",
            "concept": "consolidar necessidades sem apagar divergências relevantes."
          }
        ]
      },
      {
        "name": "Importância do cliente",
        "example": "Necessidades recebem pesos didáticos 5 para identificação, 3 para transporte e 4 para resistência.",
        "topics": [
          {
            "title": "Peso",
            "concept": "representar prioridade conforme método documentado."
          },
          {
            "title": "Escala",
            "concept": "declarar significado e limites da pontuação."
          },
          {
            "title": "Validação",
            "concept": "conferir prioridades com usuários e requisitos obrigatórios."
          }
        ]
      },
      {
        "name": "Requisitos técnicos",
        "example": "Rotulagem legível, massa do kit e resistência do material são atributos mensuráveis.",
        "topics": [
          {
            "title": "Requisito",
            "concept": "especificar característica, unidade e condição de medição."
          },
          {
            "title": "Direção",
            "concept": "indicar se melhorar significa aumentar, reduzir ou atingir faixa."
          },
          {
            "title": "Obrigatoriedade",
            "concept": "não reduzir requisitos de segurança a preferências ponderadas."
          }
        ]
      },
      {
        "name": "Matriz de relações",
        "example": "Identificação tem relação forte com legibilidade; transporte tem relação forte com massa.",
        "topics": [
          {
            "title": "Relação",
            "concept": "avaliar influência de requisito técnico sobre necessidade."
          },
          {
            "title": "Escala",
            "concept": "pode usar 9/3/1/0 didático, desde que declarada."
          },
          {
            "title": "Justificativa",
            "concept": "registrar motivo para cada relação, evitando preencher por hábito."
          }
        ]
      },
      {
        "name": "Priorização técnica",
        "example": "Peso 5 × relação 9 = 45; somar contribuições por coluna para ranking inicial.",
        "topics": [
          {
            "title": "Pontuação",
            "concept": "soma ponderada por requisito técnico, com critérios consistentes."
          },
          {
            "title": "Normalização",
            "concept": "quando usada, declarar denominador e finalidade."
          },
          {
            "title": "Sensibilidade",
            "concept": "testar mudanças plausíveis em pesos e relações."
          }
        ]
      },
      {
        "name": "Correlações técnicas",
        "example": "Reduzir massa pode conflitar com resistência; precisa de verificação de projeto.",
        "topics": [
          {
            "title": "Telhado",
            "concept": "identificar sinergias e conflitos entre características técnicas."
          },
          {
            "title": "Trade-off",
            "concept": "considerar alternativa que satisfaça restrições obrigatórias."
          },
          {
            "title": "Evidência",
            "concept": "validar interação por análise ou teste, não por símbolo isolado."
          }
        ]
      },
      {
        "name": "Metas e comparação",
        "example": "Comparar alternativas por legibilidade, massa e durabilidade sob condições declaradas.",
        "topics": [
          {
            "title": "Meta técnica",
            "concept": "estabelecer valor ou faixa verificável."
          },
          {
            "title": "Benchmark",
            "concept": "comparar soluções com bases consistentes e dados autorizados."
          },
          {
            "title": "Viabilidade",
            "concept": "analisar capacidade, custo e risco sem inventar resultados."
          }
        ]
      },
      {
        "name": "Validação e desdobramento",
        "example": "Protótipo hipotético será avaliado com usuários e critérios de aceitação.",
        "topics": [
          {
            "title": "Validação",
            "concept": "confirmar se requisito técnico atende necessidade original."
          },
          {
            "title": "Desdobramento",
            "concept": "levar requisitos priorizados a projeto, processo e controle."
          },
          {
            "title": "Revisão",
            "concept": "atualizar matriz quando dados ou necessidades mudarem."
          }
        ]
      },
      {
        "name": "Oficina final",
        "example": "Monte QFD com três necessidades ponderadas, três requisitos técnicos, relações, prioridades e metas.",
        "topics": [
          {
            "title": "Rastreabilidade",
            "concept": "cada requisito tem ligação a necessidade e teste."
          },
          {
            "title": "Decisão",
            "concept": "combinar ranking com restrições e conflitos técnicos."
          },
          {
            "title": "Entrega",
            "concept": "registrar dados fictícios, justificativas e plano de validação."
          }
        ]
      }
    ],
    "references": [
      [
        "ASQ – QFD",
        "https://asq.org/quality-resources/qfd-quality-function-deployment/"
      ]
    ]
  },
  "qsms-023": {
    "title": "Diagrama do Processo de Decisão (Process Decision Program Chart) - PDPC",
    "hours": 8,
    "modules": [
      {
        "name": "Objetivo e limites",
        "example": "Mobilização fictícia de inspeção: objetivo entregar 40 relatórios aprovados em cinco dias.",
        "topics": [
          {
            "title": "Objetivo",
            "concept": "Defina resultado, prazo e condição de aceitação antes de imaginar falhas; uma meta vaga torna impossível avaliar contingências."
          },
          {
            "title": "Escopo",
            "concept": "Liste as etapas incluídas e as interfaces externas; não misture consequências fora do projeto sem indicar a dependência."
          },
          {
            "title": "Critério de sucesso",
            "concept": "Explicite quantidade, qualidade do relatório e segurança; cumprir apenas o prazo não representa sucesso."
          }
        ]
      },
      {
        "name": "Estrutura do plano",
        "example": "A equipe planeja recursos, execução e entrega de relatórios.",
        "topics": [
          {
            "title": "Decomposição",
            "concept": "Organize objetivo, atividades e tarefas em níveis; cada tarefa deve ser verificável."
          },
          {
            "title": "Responsabilidade",
            "concept": "Vincule cada tarefa a uma função responsável e sua interface."
          },
          {
            "title": "Dependências",
            "concept": "Identifique entradas que precisam estar disponíveis antes da tarefa, como autorização ou documentação."
          }
        ]
      },
      {
        "name": "Identificar problemas",
        "example": "O cadastro tem 4 dos 40 relatórios com identificação potencialmente duplicada.",
        "topics": [
          {
            "title": "Falha potencial",
            "concept": "Descreva o que pode impedir uma tarefa, sem afirmar que ocorreu."
          },
          {
            "title": "Causa hipotética",
            "concept": "Identifique a condição que poderia gerar o desvio, como importação duplicada; peça evidência."
          },
          {
            "title": "Consequência",
            "concept": "Explicite efeito no objetivo, como perda de rastreabilidade ou reenvio."
          }
        ]
      },
      {
        "name": "Seleção de cenários",
        "example": "A falta de um certificado bloqueia cinco inspeções; uma falha de fonte reduz legibilidade.",
        "topics": [
          {
            "title": "Significância",
            "concept": "Priorize cenários pelo efeito sobre os critérios do projeto e por plausibilidade."
          },
          {
            "title": "Incerteza",
            "concept": "Registre quando frequência ou efeito são desconhecidos; não atribua precisão artificial."
          },
          {
            "title": "Risco residual",
            "concept": "Um cenário mantido exige resposta apropriada mesmo que haja controles existentes."
          }
        ]
      },
      {
        "name": "Contramedidas preventivas",
        "example": "A equipe identifica documentos ausentes antes da mobilização.",
        "topics": [
          {
            "title": "Prevenção",
            "concept": "Antecipe medidas que reduzam a plausibilidade da falha, como conferência prévia."
          },
          {
            "title": "Controle verificável",
            "concept": "Defina qual evidência demonstra que a conferência foi executada e eficaz."
          },
          {
            "title": "Alternativa",
            "concept": "Compare soluções pelo efeito esperado, requisitos e recursos, sem suprimir controles obrigatórios."
          }
        ]
      },
      {
        "name": "Contingências",
        "example": "O sistema de registro fica indisponível em exercício simulado.",
        "topics": [
          {
            "title": "Resposta contingente",
            "concept": "Defina resposta aprovada caso ocorra o cenário, incluindo quem decide e quando."
          },
          {
            "title": "Gatilho",
            "concept": "Estabeleça condição observável que aciona a resposta, distinta do simples receio."
          },
          {
            "title": "Reversibilidade",
            "concept": "Planeje recuperação e reconciliação dos registros quando a condição normal retornar."
          }
        ]
      },
      {
        "name": "Viabilidade",
        "example": "Alternativas custam 2 horas, 6 horas ou dependem de recurso indisponível.",
        "topics": [
          {
            "title": "Classificação",
            "concept": "Use O para contramedidas viáveis e X para não viáveis, com justificativa registrada."
          },
          {
            "title": "Restrições",
            "concept": "Compare prazo, custo, segurança, competência e disponibilidade; custo não prevalece sobre requisito obrigatório."
          },
          {
            "title": "Escolha combinada",
            "concept": "Medidas complementares podem ser selecionadas juntas; verifique conflitos e responsáveis."
          }
        ]
      },
      {
        "name": "Diagrama e rastreabilidade",
        "example": "O PDPC associa tarefa T2, problema P2 e medidas M1 e M2.",
        "topics": [
          {
            "title": "Encadeamento",
            "concept": "Mostre a ligação objetivo → tarefa → problema potencial → contramedida de modo inequívoco."
          },
          {
            "title": "Identificadores",
            "concept": "Use códigos para preservar a referência entre diagrama, plano e evidências."
          },
          {
            "title": "Revisão visual",
            "concept": "Procure problemas ou medidas órfãos e ramificações sem análise."
          }
        ]
      },
      {
        "name": "Monitoramento",
        "example": "Depois de uma simulação, uma contingência fica inviável por dependência externa.",
        "topics": [
          {
            "title": "Atualização",
            "concept": "Revise o PDPC quando recursos ou premissas mudarem, registrando decisão e versão."
          },
          {
            "title": "Teste",
            "concept": "Exercite respostas em ambiente autorizado e documente observações sem simular aprovação."
          },
          {
            "title": "Indicadores",
            "concept": "Acompanhe proporção de cenários com medidas viáveis e lacunas pendentes, sem tratar cobertura como garantia."
          }
        ]
      },
      {
        "name": "Oficina integrada",
        "example": "Um fornecedor atrasa a documentação; um inspetor falta; a entrega final tem prazo fixo.",
        "topics": [
          {
            "title": "Produção",
            "concept": "Monte uma árvore de três tarefas com dois problemas potenciais por tarefa e contramedidas justificadas."
          },
          {
            "title": "Defesa",
            "concept": "Explique por que uma opção foi rejeitada e o que faltaria saber para reconsiderar."
          },
          {
            "title": "Entrega",
            "concept": "Apresente versão, registro de decisões, evidências necessárias e responsável pela revisão."
          }
        ]
      }
    ],
    "references": [
      [
        "ASQ – PDPC",
        "https://asq.org/quality-resources/process-decision-program-chart"
      ]
    ]
  },
  "qsms-024": {
    "title": "Diagrama de Setas",
    "hours": 8,
    "modules": [
      {
        "name": "Fundamentos de rede",
        "example": "Um pacote fictício de relatórios depende de coleta de dados, análise, revisão e envio.",
        "topics": [
          {
            "title": "Atividade",
            "concept": "Defina um trabalho com início, término e duração mensuráveis."
          },
          {
            "title": "Precedência",
            "concept": "Identifique a relação lógica que faz uma atividade depender de outra."
          },
          {
            "title": "Rede",
            "concept": "Represente o conjunto de dependências antes de fixar as datas."
          }
        ]
      },
      {
        "name": "Escopo e decomposição",
        "example": "Separe dez tarefas administrativas de uma inspeção fictícia.",
        "topics": [
          {
            "title": "Pacote",
            "concept": "Uma atividade deve ter entrega definida, sem combinar tarefas com dependências incompatíveis."
          },
          {
            "title": "Marco",
            "concept": "Um marco representa evento relevante sem trabalho ou duração próprios."
          },
          {
            "title": "Estimativa",
            "concept": "Registre unidade de duração e origem da estimativa, com incerteza."
          }
        ]
      },
      {
        "name": "Dependências",
        "example": "A coleta A dura 2 dias; a revisão B só pode iniciar depois de A.",
        "topics": [
          {
            "title": "Término-início",
            "concept": "A tarefa sucessora começa após o término da anterior, se essa for a dependência real."
          },
          {
            "title": "Paralelismo",
            "concept": "Atividades independentes podem ocorrer simultaneamente, desde que haja recursos disponíveis."
          },
          {
            "title": "Restrição",
            "concept": "Diferencie dependência técnica de indisponibilidade temporária de pessoas."
          }
        ]
      },
      {
        "name": "Diagrama",
        "example": "A e B podem começar juntas; C depende das duas.",
        "topics": [
          {
            "title": "Convergência",
            "concept": "A atividade de junção aguarda todas as predecessoras exigidas."
          },
          {
            "title": "Ramificação",
            "concept": "Uma atividade pode liberar mais de uma sucessora; desenhe cada vínculo necessário."
          },
          {
            "title": "Consistência",
            "concept": "Elimine ciclos impossíveis e tarefas sem ligação com o objetivo."
          }
        ]
      },
      {
        "name": "Cálculo para frente",
        "example": "A dura 2 dias, B dura 4, C depende de ambas e dura 3.",
        "topics": [
          {
            "title": "Início cedo",
            "concept": "Na convenção a partir de zero, ES de uma tarefa é o maior EF das predecessoras."
          },
          {
            "title": "Término cedo",
            "concept": "EF = ES + duração; no exemplo, C inicia em 4 e termina em 7."
          },
          {
            "title": "Duração mínima",
            "concept": "A rede leva 7 dias pela lógica e durações dadas; recursos podem aumentar o prazo."
          }
        ]
      },
      {
        "name": "Cálculo para trás",
        "example": "Com término em dia 7 e C com duração 3, recalcule A e B.",
        "topics": [
          {
            "title": "Término tarde",
            "concept": "LF é o menor LS entre as sucessoras, respeitando a meta final."
          },
          {
            "title": "Início tarde",
            "concept": "LS = LF − duração; C deve iniciar até o dia 4."
          },
          {
            "title": "Folga total",
            "concept": "LS − ES indica atraso possível sem mudar o término calculado; B tem zero e A tem dois dias."
          }
        ]
      },
      {
        "name": "Caminho crítico",
        "example": "A-C dura 5 dias, B-C dura 7 dias.",
        "topics": [
          {
            "title": "Caminho crítico",
            "concept": "A maior duração entre caminhos determina o prazo mínimo quando não há restrições adicionais."
          },
          {
            "title": "Múltiplos caminhos",
            "concept": "Dois caminhos podem ser críticos simultaneamente; acompanhe ambos."
          },
          {
            "title": "Mudança de criticidade",
            "concept": "Se A passar a durar 5, A-C torna-se mais longo; recalcule a rede."
          }
        ]
      },
      {
        "name": "Recursos e incertezas",
        "example": "A e B competem pelo mesmo analista fictício.",
        "topics": [
          {
            "title": "Nivelamento",
            "concept": "Disponibilidade limitada pode tornar inviável o paralelismo lógico; ajuste e recalcule."
          },
          {
            "title": "Estimativa incerta",
            "concept": "Considere cenários realistas em vez de apresentar previsão como garantia."
          },
          {
            "title": "Controle de mudanças",
            "concept": "Registre qual premissa mudou, impacto e decisão no planejamento."
          }
        ]
      },
      {
        "name": "Monitoramento e comunicação",
        "example": "A tarefa B atrasou um dia no exercício.",
        "topics": [
          {
            "title": "Atualização",
            "concept": "Substitua estimativas por andamento real e revise durações restantes."
          },
          {
            "title": "Alertas",
            "concept": "Comunique impacto no caminho crítico e alternativas, sem mascarar atrasos."
          },
          {
            "title": "Replanejamento",
            "concept": "Valide mudanças e dependências com responsáveis antes de atualizar a linha de base."
          }
        ]
      },
      {
        "name": "Oficina",
        "example": "Rede fictícia A=2, B=3, C=5 após A, D=2 após A e B, E=1 após C e D.",
        "topics": [
          {
            "title": "Cálculo",
            "concept": "Determine ES, EF, LS, LF e folga de todas as tarefas; o caminho A-C-E dura 8."
          },
          {
            "title": "Interpretação",
            "concept": "Compare o efeito do atraso de B e C sobre a conclusão e justifique com a rede."
          },
          {
            "title": "Entrega",
            "concept": "Apresente diagrama, tabela de cálculo, premissas, riscos e plano de acompanhamento."
          }
        ]
      }
    ],
    "references": [
      [
        "ASQ – Diagrama de Setas",
        "https://asq.org/quality-resources/arrow-diagram"
      ]
    ]
  },
  "qsms-025": {
    "title": "Introdução ao Sistema de Gestão da Qualidade (SGQ)",
    "hours": 8,
    "modules": [
      {
        "name": "O sistema de gestão",
        "example": "Uma prestadora fictícia recebe reclamações sobre laudos inconsistentes.",
        "topics": [
          {
            "title": "Qualidade",
            "concept": "Resultado deve atender requisitos definidos, não apenas parecer adequado."
          },
          {
            "title": "Sistema",
            "concept": "Processos, recursos, responsabilidades e registros interagem para produzir resultados."
          },
          {
            "title": "Foco",
            "concept": "Identifique necessidades do cliente e requisitos aplicáveis antes de projetar controles."
          }
        ]
      },
      {
        "name": "Contexto e escopo",
        "example": "A empresa atua com inspeção em terra e offshore.",
        "topics": [
          {
            "title": "Partes interessadas",
            "concept": "Diferencie grupos relevantes e requisitos que efetivamente se aplicam."
          },
          {
            "title": "Limites",
            "concept": "Declare processos e unidades abrangidos, evitando escopo ambíguo."
          },
          {
            "title": "Interfaces",
            "concept": "Identifique onde outras organizações e setores influenciam resultados."
          }
        ]
      },
      {
        "name": "Processos",
        "example": "A cadeia vai da solicitação à entrega do laudo.",
        "topics": [
          {
            "title": "Entrada e saída",
            "concept": "Defina condição inicial, transformação e resultado esperado."
          },
          {
            "title": "Dono do processo",
            "concept": "Atribua responsabilidade pela coordenação, desempenho e melhoria."
          },
          {
            "title": "Interação",
            "concept": "Mapeie dependências entre compras, operação, qualidade e cliente."
          }
        ]
      },
      {
        "name": "Liderança",
        "example": "Gerência pede reduzir retrabalho sem alterar critérios de aceitação.",
        "topics": [
          {
            "title": "Objetivo",
            "concept": "Uma meta útil conecta requisito, indicador, prazo e responsável."
          },
          {
            "title": "Recursos",
            "concept": "Competência, tempo e ferramentas precisam ser adequados ao processo."
          },
          {
            "title": "Comunicação",
            "concept": "Responsáveis devem entender critérios e mudanças que influenciam o trabalho."
          }
        ]
      },
      {
        "name": "Riscos e oportunidades",
        "example": "O cadastro de instrumentos possui dados inconsistentes.",
        "topics": [
          {
            "title": "Risco",
            "concept": "Considere como incertezas podem afetar objetivos e resultados."
          },
          {
            "title": "Oportunidade",
            "concept": "Avalie possibilidades de melhorar rastreabilidade e reduzir repetição de tarefas."
          },
          {
            "title": "Resposta",
            "concept": "Associe medidas proporcionais e verifique se produziram efeito."
          }
        ]
      },
      {
        "name": "Informação documentada",
        "example": "Há três revisões de instruções na pasta compartilhada.",
        "topics": [
          {
            "title": "Controle de versão",
            "concept": "Identifique edição aprovada, acesso e substituições para evitar uso equivocado."
          },
          {
            "title": "Registro",
            "concept": "Preserve evidência suficiente para reconstruir o que ocorreu."
          },
          {
            "title": "Proteção",
            "concept": "Defina acesso, confidencialidade e armazenamento conforme necessidade."
          }
        ]
      },
      {
        "name": "Controle operacional",
        "example": "Uma especificação técnica define tolerâncias para material recebido.",
        "topics": [
          {
            "title": "Critério",
            "concept": "Estabeleça requisitos verificáveis de inspeção antes de liberar a saída."
          },
          {
            "title": "Não conformidade",
            "concept": "Identifique, controle e documente resultado que não atende requisito; autorização competente é necessária."
          },
          {
            "title": "Rastreabilidade",
            "concept": "Conecte item, inspeção, identificação e decisão de aceitação."
          }
        ]
      },
      {
        "name": "Avaliação de desempenho",
        "example": "A unidade registra 90 laudos no prazo em um total de 100.",
        "topics": [
          {
            "title": "Indicador",
            "concept": "Calcule 90% no prazo e mantenha período, fonte e denominador explícitos."
          },
          {
            "title": "Auditoria",
            "concept": "Compare evidências e critérios; não conclua apenas pela impressão de quem audita."
          },
          {
            "title": "Análise",
            "concept": "Investigue tendências e distribuição por processo antes de definir prioridades."
          }
        ]
      },
      {
        "name": "Melhoria",
        "example": "Três retrabalhos decorrem de campos ausentes no relatório.",
        "topics": [
          {
            "title": "Correção",
            "concept": "Resolva o desvio detectado, sem confundir com tratamento da causa."
          },
          {
            "title": "Ação corretiva",
            "concept": "Investigue mecanismo, implemente medida e verifique recorrência em período adequado."
          },
          {
            "title": "Aprendizagem",
            "concept": "Atualize método e competências quando evidências sustentarem mudança."
          }
        ]
      },
      {
        "name": "Oficina integrada",
        "example": "Equipe elabora um SGQ fictício para emissão de laudos.",
        "topics": [
          {
            "title": "Mapa",
            "concept": "Escolha três processos e represente entradas, saídas, indicadores e interfaces."
          },
          {
            "title": "Plano",
            "concept": "Registre objetivos, riscos, controles, responsáveis e evidências."
          },
          {
            "title": "Avaliação",
            "concept": "Defenda escolhas e identifique pontos que dependem de norma vigente ou auditoria competente."
          }
        ]
      }
    ],
    "references": [
      [
        "ISO – Gestão da qualidade",
        "https://www.iso.org/quality-management"
      ]
    ]
  },
  "qsms-026": {
    "title": "Introdução ao Lean",
    "hours": 8,
    "modules": [
      {
        "name": "Valor e propósito",
        "example": "Cliente fictício valoriza laudos corretos entregues sem espera desnecessária.",
        "topics": [
          {
            "title": "Valor",
            "concept": "Resultado útil ao usuário orienta melhoria; atividades de segurança e conformidade não podem ser descartadas por não transformar produto."
          },
          {
            "title": "Problema",
            "concept": "Defina diferença entre experiência desejada e atual antes de escolher ferramenta."
          },
          {
            "title": "Respeito",
            "concept": "Envolva pessoas que realizam o trabalho sem atribuir falhas automaticamente a elas."
          }
        ]
      },
      {
        "name": "Fluxo de valor",
        "example": "Reposição de peças demora oito dias, com dois dias de processamento.",
        "topics": [
          {
            "title": "Fluxo",
            "concept": "Acompanhe material e informação da demanda à entrega, incluindo esperas."
          },
          {
            "title": "Lead time",
            "concept": "Tempo total entre solicitação e entrega; não equivale a tempo produtivo."
          },
          {
            "title": "Mapa atual",
            "concept": "Registre situação observada, não processo idealizado."
          }
        ]
      },
      {
        "name": "Desperdícios",
        "example": "Pedidos são copiados manualmente entre três planilhas.",
        "topics": [
          {
            "title": "Retrabalho",
            "concept": "Repetir atividade por erro consome capacidade e pode introduzir novos erros."
          },
          {
            "title": "Espera",
            "concept": "Tempo parado por fila ou falta de informação é oportunidade de investigação."
          },
          {
            "title": "Transferência",
            "concept": "Movimento ou transmissão desnecessária pode ser reduzido sem prejudicar controles."
          }
        ]
      },
      {
        "name": "Fluxo contínuo",
        "example": "Relatórios aguardam lote de 20 para revisão.",
        "topics": [
          {
            "title": "Lote",
            "concept": "Lotes grandes podem aumentar espera; compare alternativas com evidência."
          },
          {
            "title": "Gargalo",
            "concept": "Identifique etapa que limita a taxa de entrega em condições reais."
          },
          {
            "title": "Capacidade",
            "concept": "Avalie demanda e recursos antes de exigir velocidade."
          }
        ]
      },
      {
        "name": "Sistema puxado",
        "example": "A revisão recebe mais relatórios do que consegue verificar.",
        "topics": [
          {
            "title": "Puxar",
            "concept": "Autorize novo trabalho pela capacidade e demanda do processo seguinte."
          },
          {
            "title": "Limite WIP",
            "concept": "Defina quantidade máxima de trabalho em andamento para tornar espera visível."
          },
          {
            "title": "Exceções",
            "concept": "Requisitos legais, urgências reais e segurança exigem regras explícitas de tratamento."
          }
        ]
      },
      {
        "name": "Trabalho padronizado",
        "example": "Dois profissionais adotam sequências diferentes de conferência.",
        "topics": [
          {
            "title": "Padrão",
            "concept": "Defina melhor método conhecido após validar qualidade, segurança e condições."
          },
          {
            "title": "Variação",
            "concept": "Observe por que o padrão não funciona em determinadas situações."
          },
          {
            "title": "Revisão",
            "concept": "Padrões devem evoluir com testes e participação das equipes."
          }
        ]
      },
      {
        "name": "Gestão visual",
        "example": "Equipe não identifica quais registros aguardam validação.",
        "topics": [
          {
            "title": "Estado",
            "concept": "Quadro visual distingue categorias e critérios de passagem."
          },
          {
            "title": "Sinal",
            "concept": "Use status para identificar problema, não para ocultar atraso."
          },
          {
            "title": "Reunião",
            "concept": "Discuta obstáculo, responsável e próximo passo com respeito."
          }
        ]
      },
      {
        "name": "Experimentação",
        "example": "Equipe testa formulário que evita digitação duplicada.",
        "topics": [
          {
            "title": "Hipótese",
            "concept": "Especifique resultado esperado e mecanismo para testá-lo."
          },
          {
            "title": "Medição",
            "concept": "Compare antes e depois com critério consistente e volume comparável."
          },
          {
            "title": "Decisão",
            "concept": "Adote, ajuste ou abandone a mudança segundo evidências."
          }
        ]
      },
      {
        "name": "Liderança e sustentação",
        "example": "Um ganho desaparece após mudança de responsável.",
        "topics": [
          {
            "title": "Gemba",
            "concept": "Observe trabalho real com autorização e escuta, evitando interferência na atividade."
          },
          {
            "title": "Coaching",
            "concept": "Perguntas orientam aprendizagem, não substituem competência técnica."
          },
          {
            "title": "Sustentação",
            "concept": "Acompanhe indicador, mantenha recursos e atualize padrões."
          }
        ]
      },
      {
        "name": "Oficina",
        "example": "Fluxo de 8 dias: 2 de execução, 1 de revisão, 5 de espera.",
        "topics": [
          {
            "title": "Diagnóstico",
            "concept": "Represente fluxo e calcule tempo de espera de 5 dias sem concluir que toda espera pode ser eliminada."
          },
          {
            "title": "Teste",
            "concept": "Proponha redução de uma fila, identifique riscos e defina medição."
          },
          {
            "title": "Entrega",
            "concept": "Mapa atual e futuro, hipótese, plano de teste, responsáveis e critério de sucesso."
          }
        ]
      }
    ],
    "references": [
      [
        "Lean Enterprise Institute – What is Lean?",
        "https://www.lean.org/explore-lean/what-is-lean/"
      ]
    ]
  },
  "qsms-027": {
    "title": "Introdução ao Six Sigma",
    "hours": 8,
    "modules": [
      {
        "name": "Fundamentos",
        "example": "Uma operação fictícia recebe laudos incompletos e prazos variáveis.",
        "topics": [
          {
            "title": "Variação",
            "concept": "Resultados oscilam mesmo em processos aparentemente iguais; medir a distribuição ajuda a entender o comportamento."
          },
          {
            "title": "Defeito",
            "concept": "Defina violação de requisito por oportunidade; não confunda defeitos com unidades defeituosas."
          },
          {
            "title": "Objetivo",
            "concept": "Reduza variação indesejada e erros em relação às necessidades do usuário."
          }
        ]
      },
      {
        "name": "Definir",
        "example": "O cliente recebe 12 laudos incompletos em 100 entregas.",
        "topics": [
          {
            "title": "Problema",
            "concept": "Registre período, unidade, condição observada e impacto, sem imputação antecipada de causa."
          },
          {
            "title": "CTQ",
            "concept": "Transforme necessidade em característica crítica mensurável e critério de aceitação."
          },
          {
            "title": "Escopo",
            "concept": "Delimite início, fim, equipe e entregável do projeto."
          }
        ]
      },
      {
        "name": "Medir",
        "example": "Analistas divergem na classificação de campo incompleto.",
        "topics": [
          {
            "title": "Definição operacional",
            "concept": "Descreva exatamente como identificar e contabilizar o defeito."
          },
          {
            "title": "Confiabilidade",
            "concept": "Verifique concordância ou consistência de medição antes de confiar no indicador."
          },
          {
            "title": "Amostra",
            "concept": "Defina população, período e seleção para evitar conclusões representativas indevidas."
          }
        ]
      },
      {
        "name": "Indicadores",
        "example": "Em 100 laudos com 4 oportunidades cada, foram observados 12 defeitos.",
        "topics": [
          {
            "title": "DPO",
            "concept": "Defeitos por oportunidade = 12/400 = 0,03, se oportunidades forem realmente comparáveis."
          },
          {
            "title": "DPMO",
            "concept": "Multiplique DPO por um milhão: 30.000 neste exemplo, sem inferir nível sigma automaticamente."
          },
          {
            "title": "Taxa de unidade",
            "concept": "A porcentagem de laudos defeituosos exige número de laudos distintos afetados."
          }
        ]
      },
      {
        "name": "Analisar",
        "example": "O defeito aparece em dois turnos com volumes diferentes.",
        "topics": [
          {
            "title": "Estratificação",
            "concept": "Compare taxas usando denominadores por grupo, não só contagens."
          },
          {
            "title": "Hipótese",
            "concept": "Examine causas possíveis e especifique dados para testá-las."
          },
          {
            "title": "Causalidade",
            "concept": "Associação estatística não demonstra mecanismo causal sem verificação adicional."
          }
        ]
      },
      {
        "name": "Variação e estabilidade",
        "example": "Os tempos de emissão variam de 2 a 18 horas.",
        "topics": [
          {
            "title": "Distribuição",
            "concept": "Observe forma, dispersão e extremos; a média sozinha oculta diferenças."
          },
          {
            "title": "Estabilidade",
            "concept": "Processo estável possui comportamento estatístico previsível nas condições observadas."
          },
          {
            "title": "Capacidade",
            "concept": "Comparar desempenho a especificações exige avaliar estabilidade e premissas do índice escolhido."
          }
        ]
      },
      {
        "name": "Melhorar",
        "example": "Equipe considera validação automática de campos obrigatórios.",
        "topics": [
          {
            "title": "Alternativas",
            "concept": "Compare mecanismos para reduzir defeito, recursos e efeitos colaterais."
          },
          {
            "title": "Piloto",
            "concept": "Teste em escopo delimitado, com critério definido e autorização."
          },
          {
            "title": "Resultado",
            "concept": "Avalie melhoria observada, incerteza, qualidade e possíveis efeitos indesejados."
          }
        ]
      },
      {
        "name": "Controlar",
        "example": "Depois do piloto houve queda dos erros, mas a equipe muda.",
        "topics": [
          {
            "title": "Plano de controle",
            "concept": "Define responsável, indicador, frequência, limites e resposta a desvios."
          },
          {
            "title": "Padronização",
            "concept": "Incorpore alteração validada em procedimentos e treinamento."
          },
          {
            "title": "Reação",
            "concept": "Determine como investigar regressão sem ocultar dados ou violar controles."
          }
        ]
      },
      {
        "name": "Projeto e comunicação",
        "example": "Gestor quer declarar sucesso após uma semana favorável.",
        "topics": [
          {
            "title": "Benefício",
            "concept": "Apresente ganho acompanhado de premissas e intervalo observado."
          },
          {
            "title": "Limite",
            "concept": "Diferencie evidência de curto prazo de sustentação comprovada."
          },
          {
            "title": "Governança",
            "concept": "Mantenha decisões, recursos, riscos e responsabilidade rastreáveis."
          }
        ]
      },
      {
        "name": "Oficina integrada",
        "example": "Em 200 registros com cinco oportunidades foram detectados 20 defeitos.",
        "topics": [
          {
            "title": "Diagnóstico",
            "concept": "Calcule DPO 0,02 e DPMO 20.000; descreva dados necessários para interpretar."
          },
          {
            "title": "Projeto",
            "concept": "Faça plano DMAIC com hipótese, método de medição, análise, piloto e controle."
          },
          {
            "title": "Entrega",
            "concept": "Apresente resultados fictícios sem simular validação real e indique próximos testes."
          }
        ]
      }
    ],
    "references": [
      [
        "ASQ – Six Sigma",
        "https://asq.org/quality-resources/six-sigma"
      ]
    ]
  },
  "qsms-028": {
    "title": "Melhoria Contínua",
    "hours": 8,
    "modules": [
      {
        "name": "Conceitos",
        "example": "Uma base fictícia entrega laudos com atraso recorrente.",
        "topics": [
          {
            "title": "Melhoria",
            "concept": "Uma mudança precisa produzir resultado melhor medido por critério explícito."
          },
          {
            "title": "Incremental",
            "concept": "Pequenos experimentos reduzem a incerteza antes de mudanças amplas."
          },
          {
            "title": "Sustentabilidade",
            "concept": "Ganho inicial precisa ser acompanhado ao longo do tempo."
          }
        ]
      },
      {
        "name": "Problema",
        "example": "40 de 100 relatórios chegam após o prazo.",
        "topics": [
          {
            "title": "Linha de base",
            "concept": "Registre 40% de atraso com população, período e fonte."
          },
          {
            "title": "Escopo",
            "concept": "Delimite emissão de relatórios, não toda a operação."
          },
          {
            "title": "Meta",
            "concept": "Defina resultado pretendido e prazo, mantendo qualidade e segurança."
          }
        ]
      },
      {
        "name": "Escuta",
        "example": "Operação e cliente divergem sobre motivo do atraso.",
        "topics": [
          {
            "title": "Perspectivas",
            "concept": "Reúna quem executa e recebe o serviço."
          },
          {
            "title": "Evidência",
            "concept": "Separe relatos de fatos confirmados nos registros."
          },
          {
            "title": "Prioridade",
            "concept": "Avalie impactos e frequência com dados comparáveis."
          }
        ]
      },
      {
        "name": "Análise",
        "example": "A maior fila ocorre antes da conferência.",
        "topics": [
          {
            "title": "Fluxo",
            "concept": "Mapeie etapas e tempos de espera."
          },
          {
            "title": "Gargalo",
            "concept": "Verifique se a etapa realmente limita a entrega."
          },
          {
            "title": "Causa",
            "concept": "Teste mecanismos antes de recomendar soluções."
          }
        ]
      },
      {
        "name": "Planejamento",
        "example": "Equipe propõe formulário com campos obrigatórios.",
        "topics": [
          {
            "title": "Hipótese",
            "concept": "Defina mecanismo e melhoria esperada."
          },
          {
            "title": "Teste",
            "concept": "Delimite área, duração, critério e aprovação."
          },
          {
            "title": "Medidas",
            "concept": "Acompanhe atraso, retrabalho e qualidade simultaneamente."
          }
        ]
      },
      {
        "name": "Execução",
        "example": "A alteração é testada com 20 registros fictícios.",
        "topics": [
          {
            "title": "Fidelidade",
            "concept": "Registre se a alteração foi executada como planejada."
          },
          {
            "title": "Desvios",
            "concept": "Anote exceções e mudanças de condição."
          },
          {
            "title": "Segurança",
            "concept": "Não suprima controles obrigatórios para acelerar a entrega."
          }
        ]
      },
      {
        "name": "Verificação",
        "example": "Atraso cai de 40% para 25% em amostra comparável.",
        "topics": [
          {
            "title": "Comparação",
            "concept": "Queda de 15 pontos percentuais não é redução de 15% relativo."
          },
          {
            "title": "Incerteza",
            "concept": "Considere tamanho amostral e sazonalidade."
          },
          {
            "title": "Efeito",
            "concept": "Verifique se outro indicador piorou."
          }
        ]
      },
      {
        "name": "Ação",
        "example": "O piloto reduziu fila mas aumentou correções.",
        "topics": [
          {
            "title": "Decisão",
            "concept": "Ajuste antes de expandir se efeito colateral for relevante."
          },
          {
            "title": "Padronização",
            "concept": "Registre método validado e treinamento correspondente."
          },
          {
            "title": "Revisão",
            "concept": "Programe novo ciclo com hipóteses revisadas."
          }
        ]
      },
      {
        "name": "Gestão",
        "example": "Equipe registra 12 ideias mas só três foram testadas.",
        "topics": [
          {
            "title": "Funil",
            "concept": "Diferencie ideia, teste, implementação e benefício validado."
          },
          {
            "title": "Responsável",
            "concept": "Cada iniciativa necessita de dono, prazo e evidência."
          },
          {
            "title": "Aprendizagem",
            "concept": "Registre também resultados negativos."
          }
        ]
      },
      {
        "name": "Oficina",
        "example": "Desenhe um teste para reduzir atraso de emissão em uma base fictícia.",
        "topics": [
          {
            "title": "Plano",
            "concept": "Use linha de base, meta, hipótese, teste e critérios."
          },
          {
            "title": "Verificação",
            "concept": "Interprete dados simulados e indique limitações."
          },
          {
            "title": "Entrega",
            "concept": "Apresente plano de sustentação sem confundir teste com sucesso comprovado."
          }
        ]
      }
    ],
    "references": [
      [
        "ASQ – Melhoria contínua",
        "https://asq.org/quality-resources/continuous-improvement/"
      ]
    ]
  },
  "qsms-029": {
    "title": "Análise de Causa Raiz",
    "hours": 8,
    "modules": [
      {
        "name": "Definição",
        "example": "Um lote fictício foi rejeitado por divergência documental.",
        "topics": [
          {
            "title": "Evento",
            "concept": "Descreva condição observada, momento e requisito não atendido."
          },
          {
            "title": "Causa",
            "concept": "Fator causal deve explicar mecanismo que contribuiu para o evento."
          },
          {
            "title": "Sintoma",
            "concept": "Corrigir a manifestação não garante prevenção de recorrência."
          }
        ]
      },
      {
        "name": "Preservação",
        "example": "Registros mostram três versões de um formulário.",
        "topics": [
          {
            "title": "Evidência",
            "concept": "Preserve versão, origem, contexto e autorização de acesso."
          },
          {
            "title": "Cronologia",
            "concept": "Organize eventos confirmados e intervalos desconhecidos."
          },
          {
            "title": "Lacuna",
            "concept": "Não preencha informação ausente por suposição."
          }
        ]
      },
      {
        "name": "Delimitação",
        "example": "A falha ocorre em dois de cinco fluxos.",
        "topics": [
          {
            "title": "Escopo",
            "concept": "Defina processo, interfaces e condições em que o evento ocorreu."
          },
          {
            "title": "Contraste",
            "concept": "Compare casos com e sem ocorrência."
          },
          {
            "title": "Requisito",
            "concept": "Identifique o critério aplicável e sua fonte."
          }
        ]
      },
      {
        "name": "Hipóteses",
        "example": "Possíveis fatores incluem cadastro, conferência e comunicação.",
        "topics": [
          {
            "title": "Hipótese",
            "concept": "Formule mecanismo verificável em vez de atribuição pessoal."
          },
          {
            "title": "Diversidade",
            "concept": "Considere fatores humanos, técnicos e organizacionais."
          },
          {
            "title": "Refutação",
            "concept": "Identifique dados que contradiriam cada hipótese."
          }
        ]
      },
      {
        "name": "Ferramentas",
        "example": "A equipe avalia 5 Porquês e Ishikawa.",
        "topics": [
          {
            "title": "Ishikawa",
            "concept": "Organize famílias de hipóteses sem tratá-las como causas comprovadas."
          },
          {
            "title": "Porquês",
            "concept": "Explore encadeamento sustentado por evidência, podendo ramificar."
          },
          {
            "title": "Árvore",
            "concept": "Represente combinações de eventos e condições quando necessário."
          }
        ]
      },
      {
        "name": "Verificação",
        "example": "Logs revelam cadastro alterado antes de três divergências.",
        "topics": [
          {
            "title": "Sequência",
            "concept": "Anterioridade é necessária para muitos nexos, mas não basta."
          },
          {
            "title": "Mecanismo",
            "concept": "Explique como a alteração poderia produzir divergência."
          },
          {
            "title": "Contraste",
            "concept": "Procure registros sem divergência e outras explicações."
          }
        ]
      },
      {
        "name": "Controles",
        "example": "Conferência documental foi executada apenas em alguns registros.",
        "topics": [
          {
            "title": "Barreira",
            "concept": "Avalie se a medida tinha função preventiva ou detectiva."
          },
          {
            "title": "Falha de controle",
            "concept": "Diferencie ausência, indisponibilidade e aplicação inadequada."
          },
          {
            "title": "Sistema",
            "concept": "Considere recursos, responsabilidades e condições que influenciaram o controle."
          }
        ]
      },
      {
        "name": "Contramedidas",
        "example": "Equipe propõe corrigir cadastro e revisar processo de mudança.",
        "topics": [
          {
            "title": "Correção",
            "concept": "Trate registros afetados imediatamente segundo procedimento."
          },
          {
            "title": "Ação corretiva",
            "concept": "Intervenha em fatores causais verificados, com aprovação."
          },
          {
            "title": "Eficácia",
            "concept": "Defina critério que demonstre menor recorrência em condições comparáveis."
          }
        ]
      },
      {
        "name": "Registro",
        "example": "Cliente solicita conclusão antes de terminar investigação.",
        "topics": [
          {
            "title": "Transparência",
            "concept": "Declare fatos, hipóteses e pendências separadamente."
          },
          {
            "title": "Responsabilidade",
            "concept": "Atribua ações futuras sem inventar culpa individual."
          },
          {
            "title": "Revisão",
            "concept": "Atualize conclusão quando novas evidências surgirem."
          }
        ]
      },
      {
        "name": "Oficina",
        "example": "Cinco laudos foram devolvidos por códigos incorretos em duas semanas.",
        "topics": [
          {
            "title": "Análise",
            "concept": "Formule três hipóteses, dados necessários e critérios de rejeição."
          },
          {
            "title": "Plano",
            "concept": "Proponha medidas condicionadas à verificação."
          },
          {
            "title": "Entrega",
            "concept": "Relatório rastreável com limites e acompanhamento."
          }
        ]
      }
    ],
    "references": [
      [
        "ASQ – Análise de causa raiz",
        "https://asq.org/quality-resources/root-cause-analysis"
      ]
    ]
  },
  "qsms-030": {
    "title": "5 Porquês: Aplicação e verificação de causas",
    "hours": 8,
    "modules": [
      {
        "name": "Propósito",
        "example": "Cinco desvios foram encerrados fora do prazo.",
        "topics": [
          {
            "title": "Pergunta",
            "concept": "Use por quê para explorar condições que explicam um efeito definido."
          },
          {
            "title": "Número",
            "concept": "Cinco é referência prática, não obrigação matemática."
          },
          {
            "title": "Limite",
            "concept": "A técnica isolada não prova causalidade."
          }
        ]
      },
      {
        "name": "Problema",
        "example": "A meta de fechamento é sete dias; cinco registros excederam.",
        "topics": [
          {
            "title": "Descrição",
            "concept": "Explicite requisito, resultado, período e unidades afetadas."
          },
          {
            "title": "Escopo",
            "concept": "Selecione evento ou padrão sem misturar ocorrências diferentes."
          },
          {
            "title": "Evidência",
            "concept": "Anexe registros datados que sustentem a descrição."
          }
        ]
      },
      {
        "name": "Primeiro nível",
        "example": "Três ações aguardavam documento, duas aguardavam aprovação.",
        "topics": [
          {
            "title": "Causa imediata",
            "concept": "Identifique condição diretamente ligada ao atraso."
          },
          {
            "title": "Ramificação",
            "concept": "Separe caminhos distintos em vez de forçar uma cadeia única."
          },
          {
            "title": "Confirmação",
            "concept": "Verifique dados de cada registro antes de avançar."
          }
        ]
      },
      {
        "name": "Níveis seguintes",
        "example": "Documento não chegou porque fornecedor não recebeu solicitação formal.",
        "topics": [
          {
            "title": "Encadeamento",
            "concept": "Cada resposta deve explicar a condição precedente."
          },
          {
            "title": "Teste",
            "concept": "Pergunte se a condição explicaria o efeito em casos comparáveis."
          },
          {
            "title": "Alternativa",
            "concept": "Considere outras condições que também poderiam produzir atraso."
          }
        ]
      },
      {
        "name": "Fatores sistêmicos",
        "example": "A ferramenta não alerta sobre solicitação ausente.",
        "topics": [
          {
            "title": "Controle",
            "concept": "Verifique função planejada e evidência de funcionamento."
          },
          {
            "title": "Organização",
            "concept": "Considere recursos, regras, responsabilidades e comunicação."
          },
          {
            "title": "Evitar culpa",
            "concept": "A expressão erro humano isolada não demonstra mecanismo nem condição de trabalho."
          }
        ]
      },
      {
        "name": "Verificação",
        "example": "Em outros casos o alerta também faltou, mas não houve atraso.",
        "topics": [
          {
            "title": "Contraste",
            "concept": "Procure elementos adicionais que diferenciem ocorrências."
          },
          {
            "title": "Incerteza",
            "concept": "Marque respostas sem prova como hipóteses, não causas."
          },
          {
            "title": "Parada",
            "concept": "Interrompa cadeia quando a evidência não permite avançar e planeje coleta."
          }
        ]
      },
      {
        "name": "Árvore",
        "example": "Os caminhos documento e aprovação convergem na fila final.",
        "topics": [
          {
            "title": "Relações",
            "concept": "Indique relações necessárias ou contribuintes sem afirmar exclusividade."
          },
          {
            "title": "Rastreio",
            "concept": "Vincule perguntas a fontes e respostas comprovadas."
          },
          {
            "title": "Coerência",
            "concept": "Leia a cadeia em sentido inverso para examinar se a sequência faz sentido."
          }
        ]
      },
      {
        "name": "Ações",
        "example": "Proposta: configurar alerta, responsabilidades e prazo de retorno.",
        "topics": [
          {
            "title": "Correção",
            "concept": "Resolva situação existente sem declarar causa eliminada."
          },
          {
            "title": "Tratamento",
            "concept": "Vincule cada ação ao mecanismo comprovado."
          },
          {
            "title": "Eficácia",
            "concept": "Defina como avaliar novos atrasos em prazo suficiente."
          }
        ]
      },
      {
        "name": "Comunicação",
        "example": "O cliente pede uma causa única para todos os registros.",
        "topics": [
          {
            "title": "Síntese",
            "concept": "Informe múltiplos caminhos quando os fatos indicam diferenças."
          },
          {
            "title": "Limite",
            "concept": "Não reduza complexidade para completar cinco níveis artificialmente."
          },
          {
            "title": "Decisão",
            "concept": "Registre qual investigação precisa continuar."
          }
        ]
      },
      {
        "name": "Oficina",
        "example": "Uma atividade fictícia começou sem registro documental completo.",
        "topics": [
          {
            "title": "Perguntas",
            "concept": "Estruture cadeia ramificada de hipóteses e evidências requeridas."
          },
          {
            "title": "Contraprova",
            "concept": "Proponha dois dados que poderiam invalidar explicações."
          },
          {
            "title": "Entrega",
            "concept": "Apresente árvore, respostas confirmadas e ações condicionadas."
          }
        ]
      }
    ],
    "references": [
      [
        "ASQ – Causa raiz",
        "https://asq.org/quality-resources/root-cause-analysis"
      ]
    ]
  },
  "qsms-031": {
    "title": "Brainstorming / Brainwriting",
    "hours": 8,
    "modules": [
      {
        "name": "Fundamentos",
        "example": "Equipe fictícia busca reduzir perda de informações na passagem de turno.",
        "topics": [
          {
            "title": "Divergência",
            "concept": "Produza alternativas antes de avaliá-las."
          },
          {
            "title": "Convergência",
            "concept": "Selecione ideias depois, usando critérios explícitos."
          },
          {
            "title": "Inclusão",
            "concept": "Permita participação equivalente sem confundir quantidade com qualidade."
          }
        ]
      },
      {
        "name": "Definição do desafio",
        "example": "Quatro de 20 passagens não incluem pendências.",
        "topics": [
          {
            "title": "Enunciado",
            "concept": "Delimite problema, dados e objetivo em pergunta aberta."
          },
          {
            "title": "Restrições",
            "concept": "Informe requisitos que não podem ser alterados."
          },
          {
            "title": "Facilitador",
            "concept": "Designar pessoa para manter ritmo e equidade."
          }
        ]
      },
      {
        "name": "Preparação",
        "example": "Equipe inclui operação, qualidade e logística.",
        "topics": [
          {
            "title": "Diversidade",
            "concept": "Conhecimento de diferentes interfaces gera hipóteses variadas."
          },
          {
            "title": "Segurança psicológica",
            "concept": "Evite críticas pessoais durante geração."
          },
          {
            "title": "Tempo",
            "concept": "Use sessões curtas com objetivo e instrução claros."
          }
        ]
      },
      {
        "name": "Brainstorming oral",
        "example": "Cinco pessoas sugerem alternativas de registro.",
        "topics": [
          {
            "title": "Rodada",
            "concept": "Convide todas as pessoas a contribuir, respeitando opção de passar."
          },
          {
            "title": "Captura",
            "concept": "Registre cada ideia sem alterar significado."
          },
          {
            "title": "Construção",
            "concept": "Combine e amplie propostas sem decidir prematuramente."
          }
        ]
      },
      {
        "name": "Brainwriting",
        "example": "Cada participante escreve três ideias antes da discussão.",
        "topics": [
          {
            "title": "Escrita individual",
            "concept": "Reduz influência da fala inicial e favorece reflexão."
          },
          {
            "title": "Compartilhamento",
            "concept": "Troque registros para inspiração, sem atribuir mérito obrigatório."
          },
          {
            "title": "Sistematização",
            "concept": "Preserve ideias originais e versões combinadas."
          }
        ]
      },
      {
        "name": "Organização",
        "example": "Há 22 ideias, cinco repetidas parcialmente.",
        "topics": [
          {
            "title": "Afinidade",
            "concept": "Agrupe por relação de sentido e preserve diferenças importantes."
          },
          {
            "title": "Rótulo",
            "concept": "Nomeie grupos sem converter sugestões em causas comprovadas."
          },
          {
            "title": "Redundância",
            "concept": "Una duplicatas com registro de origem."
          }
        ]
      },
      {
        "name": "Avaliação",
        "example": "Alternativas variam em custos, tempo e viabilidade.",
        "topics": [
          {
            "title": "Critério",
            "concept": "Defina critérios e ponderação antes da escolha."
          },
          {
            "title": "Triagem",
            "concept": "Elimine propostas incompatíveis com controles obrigatórios."
          },
          {
            "title": "Incerteza",
            "concept": "Sinalize ideias que dependem de teste."
          }
        ]
      },
      {
        "name": "Priorização",
        "example": "Três alternativas podem ser testadas em pequena escala.",
        "topics": [
          {
            "title": "Matriz",
            "concept": "Compare alternativas com escala definida, não apenas preferência pessoal."
          },
          {
            "title": "Votação",
            "concept": "Use como apoio, não prova objetiva de eficácia."
          },
          {
            "title": "Seleção",
            "concept": "Registre justificativa e premissas."
          }
        ]
      },
      {
        "name": "Teste",
        "example": "Equipe escolhe checklist piloto.",
        "topics": [
          {
            "title": "Hipótese",
            "concept": "Estabeleça redução esperada de pendências esquecidas."
          },
          {
            "title": "Indicador",
            "concept": "Compare ocorrências e amostra antes e depois."
          },
          {
            "title": "Feedback",
            "concept": "Colete dificuldades e ajuste proposta."
          }
        ]
      },
      {
        "name": "Oficina",
        "example": "Construa uma solução para passagem de turno em equipe fictícia.",
        "topics": [
          {
            "title": "Geração",
            "concept": "Produza ideias individuais e coletivas com registro."
          },
          {
            "title": "Convergência",
            "concept": "Agrupe e selecione com critérios mensuráveis."
          },
          {
            "title": "Entrega",
            "concept": "Apresente matriz, plano de teste e responsabilidade."
          }
        ]
      }
    ],
    "references": [
      [
        "ASQ – Brainstorming",
        "https://asq.org/quality-resources/brainstorming"
      ]
    ]
  },
  "qsms-032": {
    "title": "Método de Análise e Solução de Problemas (MASP)",
    "hours": 8,
    "modules": [
      {
        "name": "MASP e PDCA",
        "example": "Uma base fictícia registra repetidas devoluções de inspeção.",
        "topics": [
          {
            "title": "Método",
            "concept": "MASP é roteiro estruturado de solução de problemas relacionado ao PDCA."
          },
          {
            "title": "Problema",
            "concept": "Defina diferença mensurável entre situação real e desejada."
          },
          {
            "title": "Governança",
            "concept": "Designe equipe e responsabilidade antes da intervenção."
          }
        ]
      },
      {
        "name": "Identificação",
        "example": "20 de 100 registros são devolvidos.",
        "topics": [
          {
            "title": "Linha de base",
            "concept": "Calcule taxa de 20% e documente período."
          },
          {
            "title": "Prioridade",
            "concept": "Compare impacto, frequência e capacidade de tratamento."
          },
          {
            "title": "Meta",
            "concept": "Defina alvo com prazo e escopo, sem sacrificar critérios técnicos."
          }
        ]
      },
      {
        "name": "Observação",
        "example": "Falhas são mais frequentes em determinado tipo de documento.",
        "topics": [
          {
            "title": "Estratificação",
            "concept": "Separe por tipo, etapa, período ou condição relevante."
          },
          {
            "title": "Fonte",
            "concept": "Use dados com definição e origem rastreáveis."
          },
          {
            "title": "Fluxo",
            "concept": "Identifique onde ocorre e onde é detectado o desvio."
          }
        ]
      },
      {
        "name": "Análise",
        "example": "O formulário possui campos ambíguos.",
        "topics": [
          {
            "title": "Hipótese",
            "concept": "Examine fatores que poderiam explicar o padrão."
          },
          {
            "title": "Ferramentas",
            "concept": "Escolha Ishikawa, Pareto ou Porquês conforme pergunta."
          },
          {
            "title": "Validação",
            "concept": "Confirme mecanismo com dados e contraste."
          }
        ]
      },
      {
        "name": "Plano de ação",
        "example": "Proposta: corrigir rótulos e testar conferência.",
        "topics": [
          {
            "title": "Vínculo",
            "concept": "Associe medida ao fator causal verificado."
          },
          {
            "title": "Planejamento",
            "concept": "Registre ação, responsável, prazo e evidência."
          },
          {
            "title": "Critérios",
            "concept": "Especifique recursos e resultado esperado."
          }
        ]
      },
      {
        "name": "Execução",
        "example": "Mudança é testada em 30 registros fictícios.",
        "topics": [
          {
            "title": "Piloto",
            "concept": "Restrinja escopo e preserve controles obrigatórios."
          },
          {
            "title": "Registro",
            "concept": "Documente mudanças e condições do teste."
          },
          {
            "title": "Comunicação",
            "concept": "Instrua envolvidos sobre versão aplicável."
          }
        ]
      },
      {
        "name": "Verificação",
        "example": "Taxa de devolução cai para 10% em período piloto.",
        "topics": [
          {
            "title": "Comparação",
            "concept": "Verifique denominadores e comparabilidade antes de atribuir ganho."
          },
          {
            "title": "Efeito colateral",
            "concept": "Acompanhe qualidade, tempo e outras consequências."
          },
          {
            "title": "Decisão",
            "concept": "Se evidência insuficiente, volte à análise ou teste."
          }
        ]
      },
      {
        "name": "Padronização",
        "example": "A alteração funciona em amostra comparável após revisão.",
        "topics": [
          {
            "title": "Procedimento",
            "concept": "Atualize instruções e critérios formalmente aprovados."
          },
          {
            "title": "Competência",
            "concept": "Verifique capacidade de aplicar o novo método."
          },
          {
            "title": "Indicadores",
            "concept": "Monitore recorrência e reação a desvios."
          }
        ]
      },
      {
        "name": "Conclusão",
        "example": "Projeto apresenta ganhos e duas questões não resolvidas.",
        "topics": [
          {
            "title": "Aprendizado",
            "concept": "Registre resultados, hipóteses descartadas e limitações."
          },
          {
            "title": "Pendências",
            "concept": "Atribua responsável e prazo para lacunas."
          },
          {
            "title": "Escala",
            "concept": "Avalie se outra área tem mesmas condições antes de replicar."
          }
        ]
      },
      {
        "name": "Oficina",
        "example": "Desenvolva MASP para devoluções de laudos em cenário fictício.",
        "topics": [
          {
            "title": "Diagnóstico",
            "concept": "Defina problema, dados e causas a verificar."
          },
          {
            "title": "Ações",
            "concept": "Produza plano e hipótese de teste."
          },
          {
            "title": "Entrega",
            "concept": "Relatório em oito etapas com critérios de eficácia e revisão."
          }
        ]
      }
    ],
    "references": [
      [
        "ASQ – Melhoria contínua",
        "https://asq.org/quality-resources/continuous-improvement/"
      ]
    ]
  },
  "qsms-033": {
    "title": "Priorização e Risco",
    "hours": 8,
    "modules": [
      {
        "name": "Decisão multicritério",
        "example": "Gestor precisa priorizar seis demandas de manutenção documental.",
        "topics": [
          {
            "title": "Objetivo",
            "concept": "Defina decisão e resultado esperado antes de criar ranking."
          },
          {
            "title": "Alternativas",
            "concept": "Liste opções realmente disponíveis, com limites."
          },
          {
            "title": "Triagem",
            "concept": "Demandas de cumprimento obrigatório exigem encaminhamento específico, não só pontuação."
          }
        ]
      },
      {
        "name": "Critérios",
        "example": "Demandas variam em impacto, prazo e dificuldade.",
        "topics": [
          {
            "title": "Critério",
            "concept": "Escolha dimensões relevantes sem duplicar o mesmo efeito."
          },
          {
            "title": "Escala",
            "concept": "Defina âncoras observáveis para cada nível."
          },
          {
            "title": "Peso",
            "concept": "Ponderação reflete preferências justificadas, não frequência do risco."
          }
        ]
      },
      {
        "name": "Dados",
        "example": "Duas demandas têm histórico incompleto.",
        "topics": [
          {
            "title": "Qualidade",
            "concept": "Registre fonte, data e grau de confiança."
          },
          {
            "title": "Ausência",
            "concept": "Não atribua zero automaticamente a um dado desconhecido."
          },
          {
            "title": "Revisão",
            "concept": "Solicite informação quando ela puder mudar a escolha."
          }
        ]
      },
      {
        "name": "Risco",
        "example": "Uma demanda afeta rastreabilidade de inspeção.",
        "topics": [
          {
            "title": "Consequência",
            "concept": "Distinga efeito potencial de exposição ou probabilidade."
          },
          {
            "title": "Incerteza",
            "concept": "Declare limites de estimativa."
          },
          {
            "title": "Controle",
            "concept": "Considere eficácia demonstrada, não simples presença em lista."
          }
        ]
      },
      {
        "name": "Pontuação",
        "example": "Alternativa A recebe impacto 4, prazo 3 e esforço favorável 2.",
        "topics": [
          {
            "title": "Direção",
            "concept": "Mantenha sentido comum: valor maior deve representar preferência definida."
          },
          {
            "title": "Normalização",
            "concept": "Escalas diferentes exigem tratamento compatível antes de somar."
          },
          {
            "title": "Composição",
            "concept": "Uma soma ponderada é apoio à decisão e depende das premissas."
          }
        ]
      },
      {
        "name": "Comparação",
        "example": "Pesos 0,5; 0,3; 0,2 resultam em 3,3 para A.",
        "topics": [
          {
            "title": "Cálculo",
            "concept": "Multiplique cada nota pelo peso e some: 2 + 0,9 + 0,4."
          },
          {
            "title": "Rastreabilidade",
            "concept": "Documente origem de notas e pesos."
          },
          {
            "title": "Empate",
            "concept": "Investigue critérios decisivos ou mantenha opções equivalentes."
          }
        ]
      },
      {
        "name": "Sensibilidade",
        "example": "A alternativa B vence se prazo ganhar peso.",
        "topics": [
          {
            "title": "Teste",
            "concept": "Varie pesos plausíveis e observe alterações no ranking."
          },
          {
            "title": "Robustez",
            "concept": "Decisão estável sob variações moderadas tem menos dependência de premissa."
          },
          {
            "title": "Transparência",
            "concept": "Informe pontos em que a escolha muda."
          }
        ]
      },
      {
        "name": "Restrições",
        "example": "Uma tarefa requer autorização técnica ainda pendente.",
        "topics": [
          {
            "title": "Elegibilidade",
            "concept": "Não classifique medida inviável como pronta para execução."
          },
          {
            "title": "Escalonamento",
            "concept": "Condição de risco exige encaminhamento à função competente."
          },
          {
            "title": "Recursos",
            "concept": "Considere capacidade, dependências e prazos após selecionar."
          }
        ]
      },
      {
        "name": "Acompanhamento",
        "example": "Um evento novo altera criticidade das demandas.",
        "topics": [
          {
            "title": "Atualização",
            "concept": "Reavalie ranking quando contexto ou evidência mudar."
          },
          {
            "title": "Decisão",
            "concept": "Registre justificativa e versão do instrumento."
          },
          {
            "title": "Indicador",
            "concept": "Verifique execução de prioridades e impacto observado."
          }
        ]
      },
      {
        "name": "Oficina",
        "example": "Compare quatro demandas fictícias usando três critérios.",
        "topics": [
          {
            "title": "Matriz",
            "concept": "Defina âncoras, pesos e dados necessários."
          },
          {
            "title": "Interpretação",
            "concept": "Calcule classificação e analise sensibilidade."
          },
          {
            "title": "Entrega",
            "concept": "Inclua restrições, lacunas, justificativa e plano de verificação."
          }
        ]
      }
    ],
    "references": [
      [
        "ASQ – Ferramentas de gestão e planejamento",
        "https://asq.org/quality-resources/new-management-planning-tools"
      ]
    ]
  },
  "qsms-034": {
    "title": "Matriz de Gravidade, Urgência e Tendência (GUT)",
    "hours": 8,
    "modules": [
      {
        "name": "Finalidade",
        "example": "Quatro pendências fictícias disputam atenção da equipe.",
        "topics": [
          {
            "title": "GUT",
            "concept": "Gravidade, urgência e tendência são dimensões gerenciais distintas."
          },
          {
            "title": "Escopo",
            "concept": "Matriz ordena demandas comparáveis, não substitui avaliação de risco."
          },
          {
            "title": "Limite",
            "concept": "Não autoriza ignorar requisitos obrigatórios ou condições impeditivas."
          }
        ]
      },
      {
        "name": "Gravidade",
        "example": "Uma pendência afeta entrega do cliente, outra causa retrabalho pequeno.",
        "topics": [
          {
            "title": "Consequência",
            "concept": "Defina qual efeito a escala representa."
          },
          {
            "title": "Âncoras",
            "concept": "Descreva níveis com critérios observáveis."
          },
          {
            "title": "Incerteza",
            "concept": "Registre quando impacto ainda não é conhecido."
          }
        ]
      },
      {
        "name": "Urgência",
        "example": "Uma obrigação tem prazo amanhã, outra em 30 dias.",
        "topics": [
          {
            "title": "Tempo",
            "concept": "Avalie janela para intervenção segundo consequências."
          },
          {
            "title": "Prazo",
            "concept": "Diferencie data limite de preferência administrativa."
          },
          {
            "title": "Encaminhamento",
            "concept": "Prazo legal ou impeditivo deve seguir regra aplicável."
          }
        ]
      },
      {
        "name": "Tendência",
        "example": "Uma fila cresce dois registros por dia; outra permanece constante.",
        "topics": [
          {
            "title": "Evolução",
            "concept": "Avalie possível agravamento sem intervenção."
          },
          {
            "title": "Evidência",
            "concept": "Use tendências observadas quando disponíveis."
          },
          {
            "title": "Cenários",
            "concept": "Registre hipóteses de evolução e fatores modificadores."
          }
        ]
      },
      {
        "name": "Escala",
        "example": "Equipe define 1 a 5 para cada dimensão.",
        "topics": [
          {
            "title": "Consistência",
            "concept": "Atribua descrições a cada nota antes de classificar."
          },
          {
            "title": "Comparabilidade",
            "concept": "Use mesma regra entre demandas do mesmo conjunto."
          },
          {
            "title": "Revisão",
            "concept": "Treine avaliadores e discuta divergências."
          }
        ]
      },
      {
        "name": "Cálculo",
        "example": "A: G=4 U=3 T=2; B: G=3 U=4 T=3.",
        "topics": [
          {
            "title": "Produto",
            "concept": "Pontuação G×U×T gera 24 e 36, respectivamente."
          },
          {
            "title": "Ordem",
            "concept": "Pelo método escolhido, B recebe maior prioridade nominal."
          },
          {
            "title": "Interpretação",
            "concept": "Produto não mede risco físico nem implica proporcionalidade real."
          }
        ]
      },
      {
        "name": "Validação",
        "example": "A dimensão gravidade possui duas notas divergentes.",
        "topics": [
          {
            "title": "Justificativa",
            "concept": "Registre motivo e evidência para cada nota."
          },
          {
            "title": "Consenso",
            "concept": "Discuta diferença sem apagar incerteza."
          },
          {
            "title": "Sensibilidade",
            "concept": "Teste se mudar um nível altera a classificação."
          }
        ]
      },
      {
        "name": "Decisão",
        "example": "B demanda ação disponível; A depende de terceiro.",
        "topics": [
          {
            "title": "Viabilidade",
            "concept": "Ranking não define disponibilidade de recursos."
          },
          {
            "title": "Escalonamento",
            "concept": "Pendências críticas exigem responsáveis e tratamento formal."
          },
          {
            "title": "Plano",
            "concept": "Associe prioridade a prazo, responsável e ação."
          }
        ]
      },
      {
        "name": "Monitoramento",
        "example": "A tendência de A aumenta após uma semana.",
        "topics": [
          {
            "title": "Reclassificação",
            "concept": "Atualize notas se condições observadas mudarem."
          },
          {
            "title": "Histórico",
            "concept": "Preserve versão anterior e justificativa."
          },
          {
            "title": "Eficácia",
            "concept": "Avalie resultado das ações em indicadores apropriados."
          }
        ]
      },
      {
        "name": "Oficina",
        "example": "Quatro pendências fictícias com dados de impacto, prazo e tendência.",
        "topics": [
          {
            "title": "Aplicação",
            "concept": "Defina escala e calcule os produtos de quatro linhas."
          },
          {
            "title": "Crítica",
            "concept": "Discuta empate, incerteza e condições que exigem outra avaliação."
          },
          {
            "title": "Entrega",
            "concept": "Prioridades, justificativas, responsáveis e revisão programada."
          }
        ]
      }
    ],
    "references": [
      [
        "ASQ – Ferramentas de priorização",
        "https://asq.org/quality-resources/new-management-planning-tools"
      ]
    ]
  },
  "qsms-035": {
    "title": "Matriz de Riscos",
    "hours": 8,
    "modules": [
      {
        "name": "Fundamentos",
        "example": "Equipe fictícia discute riscos de emissão de documentos e interface de atividades.",
        "topics": [
          {
            "title": "Perigo",
            "concept": "Fonte ou situação com potencial de dano deve ser identificada."
          },
          {
            "title": "Consequência",
            "concept": "Descreva resultado adverso possível para pessoas, ambiente ou operação."
          },
          {
            "title": "Risco",
            "concept": "Avalie incerteza e consequências no contexto especificado."
          }
        ]
      },
      {
        "name": "Escopo",
        "example": "Avaliação considera uma atividade simulada e suas interfaces.",
        "topics": [
          {
            "title": "Contexto",
            "concept": "Defina condições, pessoas expostas e limites."
          },
          {
            "title": "Requisito",
            "concept": "Consulte critérios locais vigentes e responsáveis competentes."
          },
          {
            "title": "Dados",
            "concept": "Registre informações necessárias e lacunas."
          }
        ]
      },
      {
        "name": "Cenários",
        "example": "Uma tarefa documental pode gerar instrução desatualizada.",
        "topics": [
          {
            "title": "Cenário",
            "concept": "Descreva fonte, mecanismo de exposição ou evento e efeito."
          },
          {
            "title": "Distinção",
            "concept": "Não confunda causas, perigos e consequências."
          },
          {
            "title": "Vulnerabilidade",
            "concept": "Considere condições que influenciam possibilidade e efeito."
          }
        ]
      },
      {
        "name": "Severidade",
        "example": "Dois cenários têm consequências distintas.",
        "topics": [
          {
            "title": "Escala",
            "concept": "Defina níveis com critérios explícitos e coerentes."
          },
          {
            "title": "Credibilidade",
            "concept": "Considere consequência plausível no contexto e documente premissas."
          },
          {
            "title": "Incerteza",
            "concept": "Não reduza classificação sem evidência que sustente mudança."
          }
        ]
      },
      {
        "name": "Probabilidade",
        "example": "Histórico limitado registra dois desvios e exposição desconhecida.",
        "topics": [
          {
            "title": "Frequência",
            "concept": "Contagem isolada não determina probabilidade sem contexto."
          },
          {
            "title": "Exposição",
            "concept": "Analise oportunidades ou duração de exposição quando pertinente."
          },
          {
            "title": "Estimativa",
            "concept": "Use escala definida e identifique confiança e lacunas."
          }
        ]
      },
      {
        "name": "Matriz didática",
        "example": "Escalas 1 a 5 em cenário fictício: severidade 4 e probabilidade 3.",
        "topics": [
          {
            "title": "Cálculo",
            "concept": "Produto 12 é pontuação de exemplo; não representa probabilidade numérica."
          },
          {
            "title": "Categoria",
            "concept": "Limiar deve vir de critério formal aplicável, não de cores inventadas."
          },
          {
            "title": "Limite",
            "concept": "Matrizes qualitativas podem agrupar cenários diferentes e apoiar, não substituir julgamento."
          }
        ]
      },
      {
        "name": "Controles",
        "example": "Em caso fictício, documentação tem revisão independente.",
        "topics": [
          {
            "title": "Hierarquia",
            "concept": "Examine eliminação e medidas mais eficazes conforme situação e avaliação competente."
          },
          {
            "title": "Eficácia",
            "concept": "Registre evidência de disponibilidade, adequação e funcionamento."
          },
          {
            "title": "Residual",
            "concept": "Reavalie após medidas comprovadas, sem presumir redução."
          }
        ]
      },
      {
        "name": "Tratamento",
        "example": "Risco não pode ser aceito pela equipe sem autorização.",
        "topics": [
          {
            "title": "Decisão",
            "concept": "Encaminhe avaliação ao responsável autorizado conforme critérios da organização."
          },
          {
            "title": "Interrupção",
            "concept": "Condição impeditiva deve seguir procedimentos locais e autoridade de parada."
          },
          {
            "title": "Plano",
            "concept": "Defina responsáveis, critérios de acompanhamento e evidências."
          }
        ]
      },
      {
        "name": "Revisão",
        "example": "Atividade muda de escopo após a classificação inicial.",
        "topics": [
          {
            "title": "Mudança",
            "concept": "Reavalie cenários quando condições, equipe ou recursos mudarem."
          },
          {
            "title": "Monitoramento",
            "concept": "Verifique controles e sinais de degradação."
          },
          {
            "title": "Registro",
            "concept": "Documente versão, fontes e limites da avaliação."
          }
        ]
      },
      {
        "name": "Oficina",
        "example": "Utilize três cenários fictícios de gestão documental e de interfaces.",
        "topics": [
          {
            "title": "Matriz",
            "concept": "Construa escalas didáticas e classifique com justificativas; não use em execução real."
          },
          {
            "title": "Análise",
            "concept": "Mostre incertezas e dados que poderiam alterar a decisão."
          },
          {
            "title": "Entrega",
            "concept": "Apresente matriz, plano de verificação e encaminhamento a profissional competente."
          }
        ]
      }
    ],
    "references": [
      [
        "HSE – Avaliação de riscos",
        "https://www.hse.gov.uk/simple-health-safety/risk/index.htm"
      ]
    ]
  }
,
  "qsms-046": {
  "title": "MSA – Análise dos Sistemas de Medição",
  "hours": 8,
  "modules": [
    {
      "name": "Decisão baseada em medição",
      "example": "Conferência fictícia de diâmetro de buchas; dois instrumentos divergem 0,04 mm.",
      "topics": [
        {
          "title": "Mensurando",
          "concept": "Defina a grandeza, a unidade, a geometria e condições da medição."
        },
        {
          "title": "Sistema",
          "concept": "Considere instrumento, operador, método, ambiente, fixação e software."
        },
        {
          "title": "Decisão",
          "concept": "Compare a incerteza com a tolerância e o custo de aceitar peça inadequada."
        }
      ]
    },
    {
      "name": "Resolução e repetição",
      "example": "Um visor registra somente décimos, mas a tolerância total é 0,20 mm.",
      "topics": [
        {
          "title": "Resolução",
          "concept": "Avalie se o incremento indicado distingue diferenças relevantes para a decisão."
        },
        {
          "title": "Repetibilidade",
          "concept": "Estime dispersão de medições repetidas sob condições mantidas."
        },
        {
          "title": "Arredondamento",
          "concept": "Verifique se a discretização produz empates e mascara variação real."
        }
      ]
    },
    {
      "name": "Reprodutibilidade",
      "example": "Três inspetores medem a mesma peça com procedimentos diferentes.",
      "topics": [
        {
          "title": "Operador",
          "concept": "Compare médias após controlar peça e instrumento."
        },
        {
          "title": "Interação",
          "concept": "Investigue se a diferença entre operadores depende da geometria da peça."
        },
        {
          "title": "Padronização",
          "concept": "Defina método, posicionamento e registro antes de repetir o estudo."
        }
      ]
    },
    {
      "name": "Viés e referência",
      "example": "Padrão rastreável de 20,00 mm tem leituras médias 20,03 mm.",
      "topics": [
        {
          "title": "Viés",
          "concept": "Diferença estimada entre média observada e valor de referência: +0,03 mm."
        },
        {
          "title": "Referência",
          "concept": "Inclua a incerteza e a validade do valor atribuído ao padrão."
        },
        {
          "title": "Correção",
          "concept": "Não corrija por conta própria: documente e submeta ajuste à autoridade metrológica."
        }
      ]
    },
    {
      "name": "Linearidade e estabilidade",
      "example": "Padrões de 10, 20 e 30 mm apresentam desvios de 0,01, 0,02 e 0,04 mm.",
      "topics": [
        {
          "title": "Linearidade",
          "concept": "Compare tendência do viés ao longo da faixa de uso."
        },
        {
          "title": "Estabilidade",
          "concept": "Monitore medições de um padrão ao longo do tempo e sob condições documentadas."
        },
        {
          "title": "Deriva",
          "concept": "Investigue tendências e mudanças antes de usar dados para decisão."
        }
      ]
    },
    {
      "name": "Planejamento R&R",
      "example": "Laboratório prepara dez peças representativas e três operadores em duas rodadas.",
      "topics": [
        {
          "title": "Desenho cruzado",
          "concept": "Use as mesmas peças para cada operador quando a medição não as altera."
        },
        {
          "title": "Aleatorização",
          "concept": "Embaralhe a ordem e impeça consulta a resultados anteriores."
        },
        {
          "title": "Representatividade",
          "concept": "Escolha peças que cubram a variação real pertinente ao estudo."
        }
      ]
    },
    {
      "name": "Componentes de variância",
      "example": "Desvios estimados de repetibilidade 0,02 e reprodutibilidade 0,03 mm.",
      "topics": [
        {
          "title": "Combinação",
          "concept": "Assumindo independência, raiz de 0,02²+0,03² resulta em 0,036 mm."
        },
        {
          "title": "ANOVA",
          "concept": "Estime componentes e interação quando o desenho e o modelo permitirem."
        },
        {
          "title": "Entre peças",
          "concept": "Separe variação de produto da contribuição do sistema de medição."
        }
      ]
    },
    {
      "name": "Interpretação",
      "example": "Tolerância total 0,60 mm e desvio R&R 0,036 mm.",
      "topics": [
        {
          "title": "Percentual da tolerância",
          "concept": "Seis desvios R&R divididos pela tolerância dão aproximadamente 36%."
        },
        {
          "title": "Percentual do estudo",
          "concept": "Use como denominador a variação total estimada, não a tolerância."
        },
        {
          "title": "Critério",
          "concept": "A decisão depende do requisito documentado, criticidade e finalidade da medição."
        }
      ]
    },
    {
      "name": "MSA por atributos",
      "example": "Dois avaliadores classificam fotos fictícias de defeitos em duas ocasiões.",
      "topics": [
        {
          "title": "Concordância",
          "concept": "Separe consistência do próprio avaliador e acordo entre avaliadores."
        },
        {
          "title": "Referência",
          "concept": "Quando disponível, compare as classificações com padrão independente validado."
        },
        {
          "title": "Erros",
          "concept": "Separe falsos aceites e falsas rejeições; concordância global pode esconder desequilíbrios."
        }
      ]
    },
    {
      "name": "Projeto aplicado",
      "example": "A qualidade precisa justificar um instrumento para uma inspeção dimensional de baixo risco.",
      "topics": [
        {
          "title": "Plano",
          "concept": "Registre finalidade, desenho de estudo, condições, dados brutos e critérios."
        },
        {
          "title": "Relatório",
          "concept": "Mostre componentes, limitações, conclusão e ações com responsável."
        },
        {
          "title": "Reestudo",
          "concept": "Repita após mudança do método, equipamento ou condição relevante."
        }
      ]
    }
  ],
  "references": [
    [
      "NIST – Engineering Statistics Handbook",
      "https://www.itl.nist.gov/div898/handbook/mpc/section4/mpc41.htm"
    ]
  ]
},
  "qsms-047": {
  "title": "Capabilidade de Processos (Cp e Cpk)",
  "hours": 8,
  "modules": [
    {
      "name": "Finalidade",
      "example": "Usinagem fictícia de anéis com diâmetro entre 49,70 e 50,30 mm.",
      "topics": [
        {
          "title": "Especificação",
          "concept": "Limites vêm do requisito do produto; não são calculados dos dados."
        },
        {
          "title": "Capabilidade",
          "concept": "Compara dispersão de processo estável com limites de especificação."
        },
        {
          "title": "Meta",
          "concept": "Pode não coincidir com o centro geométrico da tolerância."
        }
      ]
    },
    {
      "name": "Dados confiáveis",
      "example": "Medições de três turnos apresentam instrumentos e ajustes distintos.",
      "topics": [
        {
          "title": "MSA",
          "concept": "Verifique adequação do sistema antes de interpretar diferenças de processo."
        },
        {
          "title": "Subgrupos",
          "concept": "Agrupe condições semelhantes para estimar variação interna."
        },
        {
          "title": "Sequência",
          "concept": "Mantenha ordem temporal, lote, máquina e contexto para investigar mudanças."
        }
      ]
    },
    {
      "name": "Estabilidade",
      "example": "Carta de controle mostra mudança de nível depois de uma manutenção.",
      "topics": [
        {
          "title": "Controle",
          "concept": "Investigue sinais de causas especiais conforme regras do método escolhido."
        },
        {
          "title": "Limite de controle",
          "concept": "Deriva do comportamento observado; não significa requisito do cliente."
        },
        {
          "title": "Não estabilidade",
          "concept": "Adie a interpretação preditiva de Cp/Cpk até esclarecer a mudança."
        }
      ]
    },
    {
      "name": "Dispersão",
      "example": "Dados estáveis simulados têm média 50,00 e desvio interno 0,05 mm.",
      "topics": [
        {
          "title": "Unidade",
          "concept": "Use mesma unidade para limites, média e desvio."
        },
        {
          "title": "Amplitude natural",
          "concept": "Para modelo normal, seis desvios representam aproximadamente a largura central de 99,73%."
        },
        {
          "title": "Estimativa",
          "concept": "Declare como o desvio foi estimado e não o trate como constante universal."
        }
      ]
    },
    {
      "name": "Cp",
      "example": "Especificação 49,70–50,30 e desvio interno 0,05 mm.",
      "topics": [
        {
          "title": "Fórmula",
          "concept": "Cp=(LSE−LIE)/(6s); aqui 0,60/0,30=2,00."
        },
        {
          "title": "Interpretação",
          "concept": "Cp mede a dispersão potencial, sem avaliar descentramento."
        },
        {
          "title": "Limitação",
          "concept": "Não aplique o índice bilateral a requisito apenas unilateral sem adaptação."
        }
      ]
    },
    {
      "name": "Cpk",
      "example": "Com os mesmos limites, média desloca para 50,18 mm.",
      "topics": [
        {
          "title": "Cpu",
          "concept": "Distância superior dividida por três desvios: 0,12/0,15=0,80."
        },
        {
          "title": "Cpl",
          "concept": "Distância inferior dividida por três desvios: 0,48/0,15=3,20."
        },
        {
          "title": "Cpk",
          "concept": "Menor componente: 0,80; Cp permanece 2,00 apesar do deslocamento."
        }
      ]
    },
    {
      "name": "Pp e Ppk",
      "example": "A variação de longo prazo inclui diferenças entre turnos.",
      "topics": [
        {
          "title": "Pp",
          "concept": "Usa desvio global com largura de tolerância, não o desvio intrassubgrupo."
        },
        {
          "title": "Ppk",
          "concept": "Considera também a centralização com desvio global."
        },
        {
          "title": "Diagnóstico",
          "concept": "Diferenças entre famílias de índices podem indicar variação entre subgrupos."
        }
      ]
    },
    {
      "name": "Distribuição e incerteza",
      "example": "Tempos de atendimento são assimétricos, com cauda de atrasos.",
      "topics": [
        {
          "title": "Normalidade",
          "concept": "Analise histograma e gráficos apropriados antes de inferir fração fora de especificação."
        },
        {
          "title": "Alternativa",
          "concept": "Use quantis ou modelo adequado e declare as premissas."
        },
        {
          "title": "Intervalo",
          "concept": "Índices amostrais têm incerteza; apresente tamanho amostral e intervalo quando possível."
        }
      ]
    },
    {
      "name": "Plano de melhoria",
      "example": "Processo estável tem Cp 1,8 e Cpk 0,7 no limite inferior.",
      "topics": [
        {
          "title": "Centralizar",
          "concept": "Investigue o ajuste do nível médio antes de investir apenas na redução de dispersão."
        },
        {
          "title": "Reduzir",
          "concept": "Identifique fontes comprovadas de variabilidade com dados estratificados."
        },
        {
          "title": "Reavaliar",
          "concept": "Depois de mudança autorizada, recolha amostra independente e verifique estabilidade."
        }
      ]
    },
    {
      "name": "Projeto aplicado",
      "example": "Gestor pede conclusão sobre duas linhas com índices diferentes.",
      "topics": [
        {
          "title": "Relatório",
          "concept": "Inclua requisito, dados, MSA, carta, índices, premissas e limitações."
        },
        {
          "title": "Critério",
          "concept": "Compare com exigência contratual efetiva; não assuma um valor obrigatório universal."
        },
        {
          "title": "Evidência",
          "concept": "Demonstre resultados antes/depois sem converter estimativa em garantia de conformidade."
        }
      ]
    }
  ],
  "references": [
    [
      "NIST – Engineering Statistics Handbook",
      "https://itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm"
    ]
  ]
},
  "qsms-048": {
  "title": "Amostragem de Aceitação (AQL)",
  "hours": 8,
  "modules": [
    {
      "name": "Decisão sobre lotes",
      "example": "Um lote fictício de etiquetas será avaliado antes de entrar no estoque.",
      "topics": [
        {
          "title": "Finalidade",
          "concept": "Decidir disposição do lote conforme plano de amostragem aprovado."
        },
        {
          "title": "Distinção",
          "concept": "Amostragem de aceitação não estima automaticamente a qualidade de cada unidade."
        },
        {
          "title": "Alternativas",
          "concept": "Considere inspeção integral, certificação do fornecedor ou monitoramento conforme risco."
        }
      ]
    },
    {
      "name": "Lote e rastreabilidade",
      "example": "Há etiquetas de dois fornecedores e três ordens de compra distintas.",
      "topics": [
        {
          "title": "Homogeneidade",
          "concept": "Defina agrupamento compatível com histórico e origem, sem mascarar mistura."
        },
        {
          "title": "Identificação",
          "concept": "Registre tamanho, lote, fornecedor e critérios utilizados."
        },
        {
          "title": "Segregação",
          "concept": "Mantenha o lote sob controle até disposição devidamente autorizada."
        }
      ]
    },
    {
      "name": "Atributos e variáveis",
      "example": "Etiqueta pode ter cor incorreta ou largura fora de tolerância.",
      "topics": [
        {
          "title": "Atributos",
          "concept": "Classifique unidades conforme requisito verificável; distinga unidade defeituosa de número de defeitos."
        },
        {
          "title": "Variáveis",
          "concept": "Registre medições quantitativas e use plano compatível quando aplicável."
        },
        {
          "title": "Classificação",
          "concept": "Defina critérios e severidade antes de selecionar a amostra."
        }
      ]
    },
    {
      "name": "AQL",
      "example": "Fornecedor propõe AQL 1,0 para defeitos de impressão.",
      "topics": [
        {
          "title": "Parâmetro",
          "concept": "AQL caracteriza a qualidade de referência de um esquema de aceitação, não licença de defeitos."
        },
        {
          "title": "Contrato",
          "concept": "A seleção do AQL e plano deve estar documentada e acordada."
        },
        {
          "title": "Limitação",
          "concept": "Não garante que um lote aceito tenha exatamente 1% de unidades defeituosas ou menos."
        }
      ]
    },
    {
      "name": "Seleção da amostra",
      "example": "Quinhentas etiquetas em cinco caixas, com etiquetas de posições diferentes.",
      "topics": [
        {
          "title": "Aleatoriedade",
          "concept": "Selecione unidades sem preferência por posição ou aparência."
        },
        {
          "title": "Cobertura",
          "concept": "Quando a origem importa, planeje estratificação coerente com o lote e a decisão."
        },
        {
          "title": "Substituição",
          "concept": "Não troque itens difíceis de acessar sem procedimento documentado."
        }
      ]
    },
    {
      "name": "Plano simples",
      "example": "Em exemplo didático independente de tabela normativa, n=20 e Ac=1.",
      "topics": [
        {
          "title": "n",
          "concept": "Quantidade de unidades a inspecionar: vinte."
        },
        {
          "title": "Ac/Re",
          "concept": "Aceitar até um defeituoso e rejeitar a partir de dois neste plano ilustrativo."
        },
        {
          "title": "Aplicação",
          "concept": "Dois defeituosos em vinte levam à rejeição pelo plano fictício; não substitui requisito real."
        }
      ]
    },
    {
      "name": "Curva de operação",
      "example": "Plano n=20, Ac=1, amostra independente de população muito grande.",
      "topics": [
        {
          "title": "Probabilidade",
          "concept": "Com fração p, chance de aceitar é (1−p)^20+20p(1−p)^19."
        },
        {
          "title": "Risco do produtor",
          "concept": "Chance de rejeitar um lote em qualidade de referência considerada aceitável."
        },
        {
          "title": "Risco do consumidor",
          "concept": "Chance de aceitar lote em nível ruim previamente definido."
        }
      ]
    },
    {
      "name": "Esquemas de inspeção",
      "example": "Fornecedor apresenta evolução da qualidade em entregas sucessivas.",
      "topics": [
        {
          "title": "Normal e intensificada",
          "concept": "A mudança de regime deve seguir regras do esquema aprovado, não preferência do inspetor."
        },
        {
          "title": "Reduzida",
          "concept": "Exige condições de histórico e autorização definidas pelo plano aplicável."
        },
        {
          "title": "Dupla",
          "concept": "Pode exigir segunda amostra e critérios de aceitação/rejeição acumulados específicos."
        }
      ]
    },
    {
      "name": "Disposição e registros",
      "example": "Uma entrega fictícia tem resultado de rejeição pelo plano acordado.",
      "topics": [
        {
          "title": "Disposição",
          "concept": "Segregar e encaminhar para decisão autorizada conforme contrato e risco."
        },
        {
          "title": "Retrabalho",
          "concept": "Reinspeção não apaga resultado original; mantenha vínculo e evidência."
        },
        {
          "title": "Tendência",
          "concept": "Use histórico para ações com fornecedor, sem confundir aceitação pontual com controle de processo."
        }
      ]
    },
    {
      "name": "Projeto aplicado",
      "example": "Comitê recebe proposta de plano de amostragem para embalagens administrativas.",
      "topics": [
        {
          "title": "Plano",
          "concept": "Documente lote, unidade, requisitos, regra de seleção, n, Ac/Re e responsáveis."
        },
        {
          "title": "Justificativa",
          "concept": "Mostre riscos de decisão e consulte norma/tabela licenciada aplicável antes de uso real."
        },
        {
          "title": "Entrega",
          "concept": "Apresente registro de inspeção e fluxo de disposição; não use o exemplo didático como plano oficial."
        }
      ]
    }
  ],
  "references": [
    [
      "NIST – Engineering Statistics Handbook",
      "https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc21.htm"
    ]
  ]
}
,
  "qsms-049": {
  "title": "Metrologia, Calibração e Rastreabilidade",
  "hours": 8,
  "modules": [
    {
      "name": "Grandezas e unidades",
      "example": "Conferência fictícia de arruela de 20 mm.",
      "topics": [
        {
          "title": "Mensurando",
          "concept": "Defina diâmetro interno, plano e temperatura de referência."
        },
        {
          "title": "Unidades",
          "concept": "Converta milímetros e metros sem alterar grandeza."
        },
        {
          "title": "Método",
          "concept": "Documente posicionamento, equipamento e procedimento utilizado."
        }
      ]
    },
    {
      "name": "Instrumento e padrão",
      "example": "Micrômetro e bloco-padrão identificados no laboratório.",
      "topics": [
        {
          "title": "Padrão",
          "concept": "Referência com valor atribuído e incerteza conhecida."
        },
        {
          "title": "Resolução",
          "concept": "Menor variação perceptível na indicação."
        },
        {
          "title": "Faixa",
          "concept": "Restrinja uso às condições e amplitudes especificadas."
        }
      ]
    },
    {
      "name": "Calibração",
      "example": "Padrão 20,000 mm indicado como 20,018 mm.",
      "topics": [
        {
          "title": "Erro",
          "concept": "Indicação menos referência resulta em +0,018 mm."
        },
        {
          "title": "Correção",
          "concept": "Valor oposto ao erro estimado sob as condições aplicáveis."
        },
        {
          "title": "Calibrar não ajustar",
          "concept": "Calibração caracteriza relação; ajuste altera desempenho e exige nova avaliação."
        }
      ]
    },
    {
      "name": "Rastreabilidade",
      "example": "Certificado apresenta cadeia de padrões e respectivas incertezas.",
      "topics": [
        {
          "title": "Cadeia",
          "concept": "Relacione resultado a referência por comparações documentadas."
        },
        {
          "title": "Incerteza",
          "concept": "Cada elo contribui para a dúvida quantitativa do resultado."
        },
        {
          "title": "Limitação",
          "concept": "Etiqueta de calibração sozinha não demonstra rastreabilidade."
        }
      ]
    },
    {
      "name": "Incerteza de medição",
      "example": "Contribuições independentes de 0,01 e 0,02 mm.",
      "topics": [
        {
          "title": "Tipo A",
          "concept": "Estime componente a partir de observações repetidas."
        },
        {
          "title": "Tipo B",
          "concept": "Use certificados, resolução e informações técnicas pertinentes."
        },
        {
          "title": "Combinação",
          "concept": "Para componentes independentes, raiz da soma de quadrados fornece 0,0224 mm."
        }
      ]
    },
    {
      "name": "Certificado",
      "example": "Relatório inclui pontos avaliados, erros e incertezas.",
      "topics": [
        {
          "title": "Identificação",
          "concept": "Confira série, escopo e data da calibração."
        },
        {
          "title": "Condições",
          "concept": "Compare faixa e ambiente do certificado com uso previsto."
        },
        {
          "title": "Decisão",
          "concept": "Defina regra de aceitação considerando requisito e incerteza."
        }
      ]
    },
    {
      "name": "Intervalo",
      "example": "Instrumento submetido a uso frequente e histórico de desvios.",
      "topics": [
        {
          "title": "Periodicidade",
          "concept": "Estabeleça intervalo conforme risco, uso, histórico e requisito."
        },
        {
          "title": "Verificação intermediária",
          "concept": "Monitore estabilidade entre calibrações com referência apropriada."
        },
        {
          "title": "Alerta",
          "concept": "Retire de uso conforme procedimento ao detectar desvio."
        }
      ]
    },
    {
      "name": "Controle de equipamento",
      "example": "Instrumento apresenta dano após transporte.",
      "topics": [
        {
          "title": "Segregação",
          "concept": "Identifique equipamento indisponível para evitar utilização indevida."
        },
        {
          "title": "Avaliação retrospectiva",
          "concept": "Analise resultados afetados desde última evidência confiável."
        },
        {
          "title": "Registro",
          "concept": "Preserve histórico de reparo, verificação e nova liberação."
        }
      ]
    },
    {
      "name": "Sistema de medição",
      "example": "Dois inspetores medem a mesma peça com resultados distintos.",
      "topics": [
        {
          "title": "Repetibilidade",
          "concept": "Examine dispersão mantendo condições constantes."
        },
        {
          "title": "Reprodutibilidade",
          "concept": "Avalie diferenças entre operadores ou condições."
        },
        {
          "title": "Adequação",
          "concept": "Considere tolerância, incerteza e finalidade do resultado."
        }
      ]
    },
    {
      "name": "Projeto de metrologia",
      "example": "Crie cadastro de cinco instrumentos fictícios de inspeção.",
      "topics": [
        {
          "title": "Cadastro",
          "concept": "Vincule ID, faixa, criticidade, certificado e responsável."
        },
        {
          "title": "Plano",
          "concept": "Priorize controles segundo risco e frequência de uso."
        },
        {
          "title": "Eficácia",
          "concept": "Avalie desvios, instrumentos vencidos e decisões potencialmente afetadas."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://www.nist.gov/metrology/metrological-traceability"
    ]
  ]
},
  "qsms-050": {
  "title": "Gestão de Não Conformidades",
  "hours": 8,
  "modules": [
    {
      "name": "Definição e evidência",
      "example": "Relatório de entrega incompleto em contrato fictício.",
      "topics": [
        {
          "title": "Requisito",
          "concept": "Identifique o critério documental aplicável antes de classificar."
        },
        {
          "title": "Evidência",
          "concept": "Registre fato verificável e documento de origem."
        },
        {
          "title": "Não conformidade",
          "concept": "Demonstre a lacuna entre requisito e evidência, sem acusação pessoal."
        }
      ]
    },
    {
      "name": "Identificação",
      "example": "Pedido de serviço apresenta revisão divergente.",
      "topics": [
        {
          "title": "Descrição",
          "concept": "Informe fato, local, data, item e requisito."
        },
        {
          "title": "Rastreabilidade",
          "concept": "Vincule identificação única a registros pertinentes."
        },
        {
          "title": "Distinção",
          "concept": "Observação não equivale automaticamente a descumprimento."
        }
      ]
    },
    {
      "name": "Contenção",
      "example": "Vinte formulários aguardam liberação e três contêm erros.",
      "topics": [
        {
          "title": "Isolamento",
          "concept": "Controle distribuição dos documentos afetados."
        },
        {
          "title": "Abrangência",
          "concept": "Verifique se outras unidades compartilham a mesma origem do problema."
        },
        {
          "title": "Comunicação",
          "concept": "Informe funções responsáveis conforme fluxo autorizado."
        }
      ]
    },
    {
      "name": "Classificação",
      "example": "Falhas de documentação e de entrega competem por recursos.",
      "topics": [
        {
          "title": "Risco",
          "concept": "Estime consequência e extensão com critérios documentados."
        },
        {
          "title": "Recorrência",
          "concept": "Histórico ajuda a indicar problema sistêmico."
        },
        {
          "title": "Prioridade",
          "concept": "Classifique considerando impacto, urgência e controles disponíveis."
        }
      ]
    },
    {
      "name": "Correção",
      "example": "Documento com data incorreta é substituído.",
      "topics": [
        {
          "title": "Correção",
          "concept": "Elimine a condição não conforme identificada."
        },
        {
          "title": "Disposição",
          "concept": "Defina encaminhamento segundo autorização e requisito."
        },
        {
          "title": "Concessão",
          "concept": "Não trate exceção como conformidade sem aprovação legítima."
        }
      ]
    },
    {
      "name": "Investigação",
      "example": "Mesmo erro aparece em três setores.",
      "topics": [
        {
          "title": "Causa",
          "concept": "Diferencie condição imediata de fatores de sistema."
        },
        {
          "title": "Dados",
          "concept": "Examine versões, responsáveis, interfaces e testes."
        },
        {
          "title": "Hipótese",
          "concept": "Verifique explicações concorrentes antes de concluir."
        }
      ]
    },
    {
      "name": "Plano de tratamento",
      "example": "Equipe propõe atualizar formulário e treinar usuários.",
      "topics": [
        {
          "title": "Ação",
          "concept": "Relacione medida à causa comprovada."
        },
        {
          "title": "Responsável",
          "concept": "Defina função, prazo, recursos e critério de entrega."
        },
        {
          "title": "Risco residual",
          "concept": "Avalie falhas possíveis da própria solução."
        }
      ]
    },
    {
      "name": "Verificação",
      "example": "Novo formulário foi divulgado há um mês.",
      "topics": [
        {
          "title": "Implementação",
          "concept": "Confirme evidência de execução, não somente declaração."
        },
        {
          "title": "Eficácia",
          "concept": "Compare frequência e qualidade dos resultados antes e depois."
        },
        {
          "title": "Amostra",
          "concept": "Escolha período e registros suficientes para a decisão."
        }
      ]
    },
    {
      "name": "Indicadores",
      "example": "Mês apresenta 12 ocorrências em 400 entregas.",
      "topics": [
        {
          "title": "Taxa",
          "concept": "12/400 corresponde a 3% das entregas afetadas neste exemplo."
        },
        {
          "title": "Estratificação",
          "concept": "Separe tipos e processos para priorizar."
        },
        {
          "title": "Tendência",
          "concept": "Observe volume e denominador antes de interpretar variação."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Simulação de não conformidade em compras.",
      "topics": [
        {
          "title": "Registro",
          "concept": "Formule requisito, evidência e tratamento."
        },
        {
          "title": "Plano",
          "concept": "Apresente causa testável e ações com critérios."
        },
        {
          "title": "Encerramento",
          "concept": "Justifique status, eficácia e pendências não resolvidas."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://www.iso.org/quality-management/principles"
    ]
  ]
},
  "qsms-051": {
  "title": "Ações Corretivas e Preventivas (CAPA)",
  "hours": 8,
  "modules": [
    {
      "name": "CAPA e prevenção",
      "example": "Retrabalho recorrente na emissão de relatórios.",
      "topics": [
        {
          "title": "Correção",
          "concept": "Repare o resultado específico que não atende ao requisito."
        },
        {
          "title": "Corretiva",
          "concept": "Elimine causa identificada para reduzir recorrência."
        },
        {
          "title": "Prevenção",
          "concept": "Trate riscos antes da falha; não confunda com correção posterior."
        }
      ]
    },
    {
      "name": "Gatilhos",
      "example": "Auditoria, reclamação e indicador revelam desvios distintos.",
      "topics": [
        {
          "title": "Entrada",
          "concept": "Classifique fonte e relevância de cada sinal."
        },
        {
          "title": "Triagem",
          "concept": "Defina necessidade de investigação proporcional ao risco."
        },
        {
          "title": "Critério",
          "concept": "Registre decisão e fundamento, mesmo quando não abrir CAPA."
        }
      ]
    },
    {
      "name": "Abertura",
      "example": "Três erros semelhantes aparecem em versões diferentes.",
      "topics": [
        {
          "title": "Escopo",
          "concept": "Determine processos, produtos e período afetados."
        },
        {
          "title": "Evidência",
          "concept": "Preserve dados originais e condições observadas."
        },
        {
          "title": "Equipe",
          "concept": "Inclua quem conhece processo e autoridade para mudar controles."
        }
      ]
    },
    {
      "name": "Análise causal",
      "example": "Revisões antigas permanecem em pastas paralelas.",
      "topics": [
        {
          "title": "Hipótese",
          "concept": "Diferencie mecanismo causal de associação temporal."
        },
        {
          "title": "Teste",
          "concept": "Verifique se remover a condição altera resultado esperado."
        },
        {
          "title": "Sistema",
          "concept": "Avalie desenho de fluxo, responsabilidade e controle de acesso."
        }
      ]
    },
    {
      "name": "Desenho da ação",
      "example": "Proposta de restringir modelos obsoletos.",
      "topics": [
        {
          "title": "Hierarquia",
          "concept": "Prefira modificar fonte do problema a depender só de lembretes."
        },
        {
          "title": "Interface",
          "concept": "Analise efeitos em setores que utilizam o documento."
        },
        {
          "title": "Critério",
          "concept": "Defina resultado mensurável e limite aceitável acordado."
        }
      ]
    },
    {
      "name": "Plano CAPA",
      "example": "Cinco ações têm prazos e responsáveis distintos.",
      "topics": [
        {
          "title": "Entrega",
          "concept": "Especifique artefato ou mudança observável."
        },
        {
          "title": "Recursos",
          "concept": "Valide disponibilidade antes de compromisso."
        },
        {
          "title": "Dependência",
          "concept": "Encaminhe bloqueios e ordene ações pré-requisito."
        }
      ]
    },
    {
      "name": "Implementação",
      "example": "Novo fluxo é testado por equipe piloto.",
      "topics": [
        {
          "title": "Teste",
          "concept": "Compare cenário normal e exceções antes da expansão."
        },
        {
          "title": "Comunicação",
          "concept": "Atualize instruções e evidências de transferência."
        },
        {
          "title": "Controle",
          "concept": "Mantenha trilha de versões e aprovação conforme governança."
        }
      ]
    },
    {
      "name": "Eficácia",
      "example": "Após alteração, 80 relatórios são examinados.",
      "topics": [
        {
          "title": "Amostragem",
          "concept": "Defina critério antes de recolher dados."
        },
        {
          "title": "Recorrência",
          "concept": "Verifique se assinatura causal deixou de aparecer."
        },
        {
          "title": "Efeito adverso",
          "concept": "Avalie atraso, duplicação ou novo erro criado."
        }
      ]
    },
    {
      "name": "Aprendizagem",
      "example": "Desvio semelhante surgiu em outra unidade.",
      "topics": [
        {
          "title": "Extensão",
          "concept": "Avalie aplicabilidade da solução sem impor cópia cega."
        },
        {
          "title": "Prevenção",
          "concept": "Atualize análise de risco e controles relacionados."
        },
        {
          "title": "Gestão",
          "concept": "Leve tendências e recursos à análise crítica."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Monte CAPA para erro fictício de cadastro.",
      "topics": [
        {
          "title": "Dossiê",
          "concept": "Reúna problema, evidência, causa e decisão."
        },
        {
          "title": "Plano",
          "concept": "Relacione ação, risco, responsável e critério."
        },
        {
          "title": "Encerramento",
          "concept": "Demonstre eficácia e registre limitações."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://asq.org/quality-press/display-item?item=H1610"
    ]
  ]
},
  "qsms-052": {
  "title": "Auditoria de Processos",
  "hours": 8,
  "modules": [
    {
      "name": "Auditoria de processo",
      "example": "Auditoria fictícia do recebimento de materiais administrativos.",
      "topics": [
        {
          "title": "Objetivo",
          "concept": "Defina o que se pretende avaliar, como cumprimento e eficácia do fluxo."
        },
        {
          "title": "Critérios",
          "concept": "Identifique requisitos internos, contratuais e aplicáveis."
        },
        {
          "title": "Escopo",
          "concept": "Delimite atividade, local, interfaces e período."
        }
      ]
    },
    {
      "name": "Programa",
      "example": "Há três setores e recursos limitados.",
      "topics": [
        {
          "title": "Prioridade",
          "concept": "Considere risco, mudanças, resultados anteriores e relevância."
        },
        {
          "title": "Independência",
          "concept": "Evite conflito de interesse e assegure imparcialidade."
        },
        {
          "title": "Competência",
          "concept": "Selecione equipe com conhecimento de auditoria e tema."
        }
      ]
    },
    {
      "name": "Planejamento",
      "example": "Auditor prepara agenda e documentos necessários.",
      "topics": [
        {
          "title": "Amostra",
          "concept": "Defina fontes e períodos representativos, reconhecendo limitações."
        },
        {
          "title": "Roteiro",
          "concept": "Organize questões por etapas e pontos de decisão."
        },
        {
          "title": "Comunicação",
          "concept": "Alinhe acesso, escopo e logística com responsáveis."
        }
      ]
    },
    {
      "name": "Abordagem de processo",
      "example": "Pedido passa por compras, recebimento e faturamento.",
      "topics": [
        {
          "title": "Entradas",
          "concept": "Confirme dados e recursos necessários."
        },
        {
          "title": "Transformação",
          "concept": "Observe controles e critérios de execução."
        },
        {
          "title": "Saídas",
          "concept": "Examine resultados, destinatários e interfaces."
        }
      ]
    },
    {
      "name": "Evidências",
      "example": "Entrevista indica rotina distinta do registro.",
      "topics": [
        {
          "title": "Entrevista",
          "concept": "Faça perguntas abertas e confirme entendimento."
        },
        {
          "title": "Observação",
          "concept": "Registre condição e contexto sem generalização indevida."
        },
        {
          "title": "Documento",
          "concept": "Compare fontes, versões e evidências para sustentar achado."
        }
      ]
    },
    {
      "name": "Constatações",
      "example": "Três de dez registros não incluem campo requerido.",
      "topics": [
        {
          "title": "Requisito",
          "concept": "Cite critério efetivamente aplicável."
        },
        {
          "title": "Evidência",
          "concept": "Descreva amostra e fato objetivo."
        },
        {
          "title": "Classificação",
          "concept": "Use regras aprovadas, não gravidade presumida."
        }
      ]
    },
    {
      "name": "Reuniões",
      "example": "Auditor identifica divergências durante a visita.",
      "topics": [
        {
          "title": "Abertura",
          "concept": "Confirme objetivo, equipe, horário e condições."
        },
        {
          "title": "Comunicação de risco",
          "concept": "Encaminhe situação crítica segundo procedimento existente."
        },
        {
          "title": "Encerramento",
          "concept": "Apresente achados e esclareça divergências factuais."
        }
      ]
    },
    {
      "name": "Relatório",
      "example": "Gestor precisa decidir prioridades após auditoria.",
      "topics": [
        {
          "title": "Resumo",
          "concept": "Informe escopo, critérios, método e limitações."
        },
        {
          "title": "Achado",
          "concept": "Relacione fato e requisito de forma rastreável."
        },
        {
          "title": "Conclusão",
          "concept": "Restrinja conclusões às evidências disponíveis."
        }
      ]
    },
    {
      "name": "Acompanhamento",
      "example": "Responsável apresenta plano de correção.",
      "topics": [
        {
          "title": "Causa",
          "concept": "Solicite análise proporcional ao problema."
        },
        {
          "title": "Eficácia",
          "concept": "Verifique resultados após implementação."
        },
        {
          "title": "Fechamento",
          "concept": "Registre decisão, evidência e itens pendentes."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Audite ficticiamente o controle de registros.",
      "topics": [
        {
          "title": "Plano",
          "concept": "Elabore amostra, agenda e perguntas."
        },
        {
          "title": "Relatório",
          "concept": "Registre dois achados hipotéticos com evidência e critério."
        },
        {
          "title": "Revisão",
          "concept": "Identifique vieses, limitações e ações de acompanhamento."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://www.iso.org/quality-management/principles"
    ]
  ]
},
  "qsms-053": {
  "title": "Gestão de Fornecedores e Qualificação",
  "hours": 8,
  "modules": [
    {
      "name": "Qualificação",
      "example": "Empresa seleciona fornecedor de materiais de escritório.",
      "topics": [
        {
          "title": "Requisito",
          "concept": "Traduza necessidades em especificação verificável."
        },
        {
          "title": "Risco",
          "concept": "Considere impacto de falhas e dependência do fornecedor."
        },
        {
          "title": "Capacidade",
          "concept": "Avalie evidências de recursos, competência e desempenho."
        }
      ]
    },
    {
      "name": "Critérios",
      "example": "Duas propostas diferem em qualidade e prazo.",
      "topics": [
        {
          "title": "Peso",
          "concept": "Defina critérios objetivos antes de comparar ofertas."
        },
        {
          "title": "Evidência",
          "concept": "Exija registros proporcionais à criticidade."
        },
        {
          "title": "Limite",
          "concept": "Documente critérios eliminatórios e de aprovação."
        }
      ]
    },
    {
      "name": "Homologação",
      "example": "Fornecedor apresenta cadastro e amostra inicial.",
      "topics": [
        {
          "title": "Documentos",
          "concept": "Confirme validade, escopo e autenticidade pertinente."
        },
        {
          "title": "Amostra",
          "concept": "Avalie conformidade com requisito e método acordado."
        },
        {
          "title": "Aprovação",
          "concept": "Registre autorização, validade e restrições."
        }
      ]
    },
    {
      "name": "Especificação",
      "example": "Pedido omite revisão da especificação.",
      "topics": [
        {
          "title": "Revisão",
          "concept": "Identifique versão contratual que o fornecedor deve utilizar."
        },
        {
          "title": "Comunicação",
          "concept": "Formalize critérios de aceitação e documentação."
        },
        {
          "title": "Alteração",
          "concept": "Controle mudanças para evitar fornecimento incompatível."
        }
      ]
    },
    {
      "name": "Recebimento",
      "example": "Lote fictício chega com registros incompletos.",
      "topics": [
        {
          "title": "Identificação",
          "concept": "Vincule pedido, lote, fornecedor e certificado."
        },
        {
          "title": "Inspeção",
          "concept": "Aplique método aprovado e proporcional ao risco."
        },
        {
          "title": "Disposição",
          "concept": "Segregue pendências até decisão autorizada."
        }
      ]
    },
    {
      "name": "Indicadores",
      "example": "De 100 entregas, 92 chegaram pontualmente.",
      "topics": [
        {
          "title": "OTD",
          "concept": "92/100 corresponde a 92% conforme definição aplicada."
        },
        {
          "title": "Qualidade",
          "concept": "Monitore proporção de lotes aceitos e retrabalho."
        },
        {
          "title": "Contexto",
          "concept": "Compare volumes e condições antes de punir fornecedor."
        }
      ]
    },
    {
      "name": "Auditoria",
      "example": "Histórico recente mostra falhas recorrentes.",
      "topics": [
        {
          "title": "Escopo",
          "concept": "Foque processos que afetam requisitos contratados."
        },
        {
          "title": "Evidência",
          "concept": "Combine registros, observação e entrevistas."
        },
        {
          "title": "Ação",
          "concept": "Solicite tratamento rastreável dos desvios comprovados."
        }
      ]
    },
    {
      "name": "Desenvolvimento",
      "example": "Fornecedor deseja reduzir devoluções.",
      "topics": [
        {
          "title": "Causa",
          "concept": "Investigue etapas compartilhadas e requisitos ambíguos."
        },
        {
          "title": "Plano",
          "concept": "Defina metas, recursos, ações e evidências."
        },
        {
          "title": "Reavaliação",
          "concept": "Compare resultados com linha de base."
        }
      ]
    },
    {
      "name": "Continuidade",
      "example": "Há fornecedor único para item relevante.",
      "topics": [
        {
          "title": "Dependência",
          "concept": "Analise concentração, prazo e alternativas."
        },
        {
          "title": "Contingência",
          "concept": "Planeje opção de abastecimento aprovada e compatível."
        },
        {
          "title": "Transição",
          "concept": "Valide fornecedor substituto antes de mudança real."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Construa matriz fictícia de três fornecedores.",
      "topics": [
        {
          "title": "Matriz",
          "concept": "Documente pesos, critérios e registros."
        },
        {
          "title": "Decisão",
          "concept": "Justifique aprovação ou restrição com base em evidência."
        },
        {
          "title": "Monitoramento",
          "concept": "Proponha frequência de avaliação e gatilhos de revisão."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://asq.org/quality-resources/supplier-quality"
    ]
  ]
},
  "qsms-054": {
  "title": "Inspeção e Controle da Qualidade",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Recebimento fictício de componentes de baixo risco.",
      "topics": [
        {
          "title": "Controle",
          "concept": "Verifica características do resultado diante de critérios definidos."
        },
        {
          "title": "Garantia",
          "concept": "Estrutura procedimentos que favorecem resultados consistentes."
        },
        {
          "title": "Requisito",
          "concept": "Identifique especificação aprovada antes de inspecionar."
        }
      ]
    },
    {
      "name": "Plano de inspeção",
      "example": "Projeto tem controles de entrada, processo e saída.",
      "topics": [
        {
          "title": "Ponto",
          "concept": "Defina etapa em que característica pode ser verificada."
        },
        {
          "title": "Método",
          "concept": "Escolha inspeção visual, dimensional ou documental pertinente."
        },
        {
          "title": "Critério",
          "concept": "Documente tolerância, amostra e regra de decisão."
        }
      ]
    },
    {
      "name": "Instrumentação",
      "example": "Inspetor usa medidor de largura de etiqueta.",
      "topics": [
        {
          "title": "Adequação",
          "concept": "Confirme resolução, faixa e condição metrológica."
        },
        {
          "title": "Referência",
          "concept": "Consulte identificação e requisitos do método."
        },
        {
          "title": "Registro",
          "concept": "Vincule instrumento e medição ao item inspecionado."
        }
      ]
    },
    {
      "name": "Inspeção visual",
      "example": "Embalagens têm padrões distintos de aparência.",
      "topics": [
        {
          "title": "Iluminação",
          "concept": "Use condição prevista no método aprovado."
        },
        {
          "title": "Padrão",
          "concept": "Defina exemplos e critérios objetivos de defeito."
        },
        {
          "title": "Consistência",
          "concept": "Avalie concordância entre inspetores."
        }
      ]
    },
    {
      "name": "Inspeção dimensional",
      "example": "Peças fictícias têm limite de 10,00 a 10,20 mm.",
      "topics": [
        {
          "title": "Medição",
          "concept": "Documente valor observado, unidade e condição."
        },
        {
          "title": "Resultado",
          "concept": "Compare com regra de decisão aplicável incluindo incerteza."
        },
        {
          "title": "Limites",
          "concept": "Diferencie especificação do cliente de controle estatístico."
        }
      ]
    },
    {
      "name": "Amostragem",
      "example": "Lote de 300 unidades exige plano conforme contrato.",
      "topics": [
        {
          "title": "Seleção",
          "concept": "Evite escolhas por conveniência ou aparência."
        },
        {
          "title": "Plano",
          "concept": "Use tabela autorizada e critério de aceitação documentado."
        },
        {
          "title": "Limitação",
          "concept": "Lote aceito não significa ausência total de defeitos."
        }
      ]
    },
    {
      "name": "Registros",
      "example": "Formulário possui campos faltantes.",
      "topics": [
        {
          "title": "Rastreabilidade",
          "concept": "Associe item, lote, requisito, inspetor e data."
        },
        {
          "title": "Integridade",
          "concept": "Preserve dados brutos e alteração identificada."
        },
        {
          "title": "Evidência",
          "concept": "Inclua anexos adequados para sustentar decisão."
        }
      ]
    },
    {
      "name": "Não conformidade",
      "example": "Duas peças apresentam divergência dimensional.",
      "topics": [
        {
          "title": "Segregação",
          "concept": "Evite envio ou utilização sem decisão autorizada."
        },
        {
          "title": "Notificação",
          "concept": "Descreva requisito e evidência sem inferir causa."
        },
        {
          "title": "Disposição",
          "concept": "Registre devolução, retrabalho ou outra medida aprovada."
        }
      ]
    },
    {
      "name": "Desempenho",
      "example": "Dentre 80 itens, quatro exigiram retrabalho.",
      "topics": [
        {
          "title": "Taxa",
          "concept": "4/80 representa 5% sob definição de unidade retrabalhada."
        },
        {
          "title": "Tendência",
          "concept": "Estratifique por origem e tipo de defeito."
        },
        {
          "title": "Melhoria",
          "concept": "Proponha controle baseado em causa demonstrada."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Elabore plano de inspeção de embalagem administrativa.",
      "topics": [
        {
          "title": "Plano",
          "concept": "Especifique método, critérios e registros."
        },
        {
          "title": "Simulação",
          "concept": "Classifique cinco casos usando requisitos fictícios."
        },
        {
          "title": "Relatório",
          "concept": "Justifique disposição, limitações e melhorias."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://asq.org/quality-resources/quality-assurance-vs-control"
    ]
  ]
},
  "qsms-055": {
  "title": "Gestão de Documentos e Registros",
  "hours": 8,
  "modules": [
    {
      "name": "Informação documentada",
      "example": "Setor utiliza três versões de um formulário.",
      "topics": [
        {
          "title": "Documento",
          "concept": "Orienta execução e deve ter revisão controlada."
        },
        {
          "title": "Registro",
          "concept": "Evidencia fato ou resultado já ocorrido."
        },
        {
          "title": "Responsável",
          "concept": "Defina autoridade para criar, revisar e aprovar."
        }
      ]
    },
    {
      "name": "Ciclo de vida",
      "example": "Procedimento passa por elaboração e revisão técnica.",
      "topics": [
        {
          "title": "Criação",
          "concept": "Identifique finalidade, escopo, usuários e requisito."
        },
        {
          "title": "Aprovação",
          "concept": "Confirme análise de adequação antes da distribuição."
        },
        {
          "title": "Obsolescência",
          "concept": "Retire versões substituídas dos pontos de uso."
        }
      ]
    },
    {
      "name": "Identificação",
      "example": "Dois procedimentos têm títulos iguais.",
      "topics": [
        {
          "title": "Código",
          "concept": "Use identificador único e regra consistente."
        },
        {
          "title": "Metadados",
          "concept": "Guarde revisão, data, área e situação."
        },
        {
          "title": "Relacionamento",
          "concept": "Vincule anexos, formulários e registros dependentes."
        }
      ]
    },
    {
      "name": "Controle de revisão",
      "example": "Mudança em formulário afeta cinco equipes.",
      "topics": [
        {
          "title": "Histórico",
          "concept": "Registre motivo, responsável e alterações relevantes."
        },
        {
          "title": "Distribuição",
          "concept": "Comunique o que mudou e onde acessar a versão oficial."
        },
        {
          "title": "Verificação",
          "concept": "Confirme retirada de versões antigas, quando aplicável."
        }
      ]
    },
    {
      "name": "Acesso",
      "example": "Pasta de registros inclui informações pessoais.",
      "topics": [
        {
          "title": "Permissões",
          "concept": "Restrinja acesso conforme função e necessidade legítima."
        },
        {
          "title": "Disponibilidade",
          "concept": "Garanta acesso ao usuário autorizado no ponto de uso."
        },
        {
          "title": "Confidencialidade",
          "concept": "Evite compartilhamentos e cópias não autorizados."
        }
      ]
    },
    {
      "name": "Registros",
      "example": "Planilha mensal sofre alteração após fechamento.",
      "topics": [
        {
          "title": "Integridade",
          "concept": "Mantenha rastro de mudança e autoria identificada."
        },
        {
          "title": "Correção",
          "concept": "Preserve dado original e justificativa conforme política."
        },
        {
          "title": "Legibilidade",
          "concept": "Assegure formatos acessíveis durante a retenção."
        }
      ]
    },
    {
      "name": "Arquivo e retenção",
      "example": "Equipe possui arquivos de períodos diferentes.",
      "topics": [
        {
          "title": "Tabela",
          "concept": "Defina retenção por requisito legal, contratual e operacional aplicável."
        },
        {
          "title": "Preservação",
          "concept": "Proteja documentos e suporte contra perda e corrupção."
        },
        {
          "title": "Descarte",
          "concept": "Utilize procedimento autorizado, observando retenção obrigatória."
        }
      ]
    },
    {
      "name": "Continuidade",
      "example": "Servidor fica indisponível durante fechamento mensal.",
      "topics": [
        {
          "title": "Backup",
          "concept": "Planeje cópias conforme objetivos de recuperação."
        },
        {
          "title": "Restauração",
          "concept": "Teste recuperação real e integridade periodicamente."
        },
        {
          "title": "Contingência",
          "concept": "Defina fluxo temporário sem comprometer registros."
        }
      ]
    },
    {
      "name": "Auditoria",
      "example": "Amostra revela dados sem responsável definido.",
      "topics": [
        {
          "title": "Amostra",
          "concept": "Examine documentos vigentes e registros recentes."
        },
        {
          "title": "Evidência",
          "concept": "Compare processo de revisão com critérios aprovados."
        },
        {
          "title": "Ação",
          "concept": "Corrija lacunas e teste eficácia do controle."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Modele biblioteca fictícia de dez registros e documentos.",
      "topics": [
        {
          "title": "Matriz",
          "concept": "Defina código, revisão, proprietário, acesso e retenção."
        },
        {
          "title": "Fluxo",
          "concept": "Desenhe aprovação, publicação e obsolescência."
        },
        {
          "title": "Teste",
          "concept": "Simule alteração e recuperação de cópia sem perder histórico."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://www.iso.org/quality-management/principles"
    ]
  ]
},
  "qsms-056": {
  "title": "Indicadores de Desempenho (KPIs) de QSMS",
  "hours": 8,
  "modules": [
    {
      "name": "Indicadores e objetivos",
      "example": "Gestor pretende reduzir falhas de documentação.",
      "topics": [
        {
          "title": "Objetivo",
          "concept": "Expresse resultado desejado com população e horizonte."
        },
        {
          "title": "Indicador",
          "concept": "Defina medida que representa o objetivo sem ambiguidade."
        },
        {
          "title": "Meta",
          "concept": "Estabeleça valor realista a partir de linha de base e recursos."
        }
      ]
    },
    {
      "name": "Ficha técnica",
      "example": "Equipe apresenta percentuais diferentes para a mesma atividade.",
      "topics": [
        {
          "title": "Numerador",
          "concept": "Defina eventos ou unidades que contam como ocorrência."
        },
        {
          "title": "Denominador",
          "concept": "Especifique população elegível e período."
        },
        {
          "title": "Fonte",
          "concept": "Registre origem, responsável, frequência e tratamento de ausência."
        }
      ]
    },
    {
      "name": "Qualidade dos dados",
      "example": "Uma planilha contém duplicidades e dias vazios.",
      "topics": [
        {
          "title": "Duplicidade",
          "concept": "Identifique chave única e critério antes de consolidar."
        },
        {
          "title": "Ausência",
          "concept": "Diferencie zero, desconhecido e não aplicável."
        },
        {
          "title": "Validação",
          "concept": "Reconcilie totais com fonte e registre correções."
        }
      ]
    },
    {
      "name": "Indicador de resultado",
      "example": "No mês ocorreram 9 registros divergentes em 300.",
      "topics": [
        {
          "title": "Proporção",
          "concept": "9/300 equivale a 3% sob definição adotada."
        },
        {
          "title": "Comparabilidade",
          "concept": "Use mesmo escopo, critério e denominador em série histórica."
        },
        {
          "title": "Sensibilidade",
          "concept": "Pequeno volume pode gerar grandes oscilações percentuais."
        }
      ]
    },
    {
      "name": "Indicador de processo",
      "example": "Setor monitora verificações e não somente falhas.",
      "topics": [
        {
          "title": "Antecedente",
          "concept": "Mede atividade que pode influenciar resultado."
        },
        {
          "title": "Resultado",
          "concept": "Mede consequência observada; não prova causalidade."
        },
        {
          "title": "Combinação",
          "concept": "Monitore processo e resultado para apoiar interpretação."
        }
      ]
    },
    {
      "name": "Taxas e exposição",
      "example": "Horas trabalhadas de dois contratos são diferentes.",
      "topics": [
        {
          "title": "Exposição",
          "concept": "Normalize eventos por base pertinente e consistente."
        },
        {
          "title": "Fator",
          "concept": "Utilize a constante definida no requisito aplicável."
        },
        {
          "title": "Limites",
          "concept": "Não confunda taxa contratual com outra definição de indicador."
        }
      ]
    },
    {
      "name": "Visualização",
      "example": "Dashboard mensal mostra cinco medidas e metas.",
      "topics": [
        {
          "title": "Série",
          "concept": "Use evolução temporal para detectar padrão e variação."
        },
        {
          "title": "Comparação",
          "concept": "Identifique meta e período sem distorcer escalas."
        },
        {
          "title": "Contexto",
          "concept": "Mostre denominador, fonte e última atualização."
        }
      ]
    },
    {
      "name": "Análise crítica",
      "example": "Meta foi atendida embora ocorrências tenham aumentado.",
      "topics": [
        {
          "title": "Estratificação",
          "concept": "Separe unidades e categorias para avaliar concentração."
        },
        {
          "title": "Causa",
          "concept": "Investigue hipótese usando dados adicionais."
        },
        {
          "title": "Decisão",
          "concept": "Não trate indicador isolado como garantia de segurança ou qualidade."
        }
      ]
    },
    {
      "name": "Plano de ação",
      "example": "Indicador de atraso piorou por três períodos.",
      "topics": [
        {
          "title": "Gatilho",
          "concept": "Defina condição para iniciar investigação."
        },
        {
          "title": "Ação",
          "concept": "Vincule causa, responsável, prazo e resultado esperado."
        },
        {
          "title": "Eficácia",
          "concept": "Compare períodos e condições equivalentes pós-ação."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Construa painel fictício de quatro indicadores QSMS.",
      "topics": [
        {
          "title": "Dicionário",
          "concept": "Descreva cada fórmula, unidade, fonte e limite."
        },
        {
          "title": "Painel",
          "concept": "Apresente evolução, meta e notas sobre dados."
        },
        {
          "title": "Análise",
          "concept": "Priorize medida com justificativa e plano de revisão."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://asq.org/quality-resources/metrics"
    ]
  ]
},
  "qsms-057": {
  "title": "Balanced Scorecard (BSC) aplicado ao SGI",
  "hours": 8,
  "modules": [
    {
      "name": "Estratégia e BSC",
      "example": "Organização busca reduzir perdas e fortalecer confiança.",
      "topics": [
        {
          "title": "Estratégia",
          "concept": "Descreva escolhas e objetivos que orientam decisões."
        },
        {
          "title": "BSC",
          "concept": "Combina medidas para traduzir objetivos em acompanhamento."
        },
        {
          "title": "Escopo",
          "concept": "Determine nível corporativo, contrato ou processo."
        }
      ]
    },
    {
      "name": "Perspectiva financeira",
      "example": "Retrabalho aumenta custo de operação.",
      "topics": [
        {
          "title": "Resultado",
          "concept": "Identifique custos evitáveis sem comprometer requisito."
        },
        {
          "title": "Medida",
          "concept": "Defina custo de falha, orçamento ou eficiência pertinente."
        },
        {
          "title": "Limite",
          "concept": "Não incentive economia à custa de segurança ou conformidade."
        }
      ]
    },
    {
      "name": "Clientes e partes interessadas",
      "example": "Cliente reclama de entregas atrasadas.",
      "topics": [
        {
          "title": "Valor",
          "concept": "Defina requisito de serviço e percepção relevante."
        },
        {
          "title": "Indicador",
          "concept": "Meça satisfação, prazo e tratamento de reclamações."
        },
        {
          "title": "Análise",
          "concept": "Separe percepção de evidência objetiva de atendimento."
        }
      ]
    },
    {
      "name": "Processos internos",
      "example": "Fluxo de avaliação possui gargalo.",
      "topics": [
        {
          "title": "Processo",
          "concept": "Identifique etapa crítica e requisitos de saída."
        },
        {
          "title": "Medida",
          "concept": "Observe tempo, conformidade e retrabalho."
        },
        {
          "title": "Prioridade",
          "concept": "Foque mudanças com impacto demonstrável."
        }
      ]
    },
    {
      "name": "Aprendizado e capacidade",
      "example": "Equipe apresenta resultados desiguais de treinamento.",
      "topics": [
        {
          "title": "Competência",
          "concept": "Relacione habilidade necessária com objetivo de processo."
        },
        {
          "title": "Evidência",
          "concept": "Avalie aplicação e não somente presença."
        },
        {
          "title": "Desenvolvimento",
          "concept": "Planeje lacunas, verificação e recursos."
        }
      ]
    },
    {
      "name": "Mapa estratégico",
      "example": "Objetivo de capacitação está associado à redução de erros.",
      "topics": [
        {
          "title": "Relação",
          "concept": "Formule hipótese de contribuição entre objetivos."
        },
        {
          "title": "Indicadores",
          "concept": "Associe resultado e fatores antecedentes."
        },
        {
          "title": "Validação",
          "concept": "Verifique relação com dados; não presuma causalidade."
        }
      ]
    },
    {
      "name": "Metas e indicadores",
      "example": "Qualidade e prazo têm linhas de base distintas.",
      "topics": [
        {
          "title": "Ficha",
          "concept": "Defina cálculo, fonte, responsável e revisão."
        },
        {
          "title": "Meta",
          "concept": "Considere desempenho anterior e restrições."
        },
        {
          "title": "Conflito",
          "concept": "Evite incentivos que favoreçam subnotificação ou atalhos."
        }
      ]
    },
    {
      "name": "Iniciativas",
      "example": "Três iniciativas competem pelo mesmo recurso.",
      "topics": [
        {
          "title": "Portfólio",
          "concept": "Priorize considerando contribuição, risco e viabilidade."
        },
        {
          "title": "Responsabilidade",
          "concept": "Vincule entregas e metas a funções autorizadas."
        },
        {
          "title": "Dependência",
          "concept": "Coordene recursos e interfaces entre iniciativas."
        }
      ]
    },
    {
      "name": "Governança",
      "example": "Reunião mensal revisa quadro de resultados.",
      "topics": [
        {
          "title": "Ritmo",
          "concept": "Defina periodicidade e fontes confiáveis."
        },
        {
          "title": "Análise",
          "concept": "Examine exceções, contexto e efeitos não pretendidos."
        },
        {
          "title": "Ajuste",
          "concept": "Registre decisão, responsável e revisão futura."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Desenvolva BSC fictício de contrato QSMS.",
      "topics": [
        {
          "title": "Mapa",
          "concept": "Defina objetivos e hipóteses de relação."
        },
        {
          "title": "Painel",
          "concept": "Inclua indicadores, metas e fontes por perspectiva."
        },
        {
          "title": "Revisão",
          "concept": "Proponha agendas e decisões alinhadas à estratégia."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://balancedscorecard.org/bsc-basics-/"
    ]
  ]
},
  "qsms-058": {
  "title": "Gestão de Competências e Matriz de Treinamentos",
  "hours": 8,
  "modules": [
    {
      "name": "Competência e função",
      "example": "Equipe administrativa possui atribuições distintas.",
      "topics": [
        {
          "title": "Competência",
          "concept": "Capacidade demonstrada de aplicar conhecimentos e habilidades."
        },
        {
          "title": "Função",
          "concept": "Identifique tarefas e requisitos de desempenho esperados."
        },
        {
          "title": "Evidência",
          "concept": "Diferencie comparecimento a curso de competência verificada."
        }
      ]
    },
    {
      "name": "Matriz de requisitos",
      "example": "Dois cargos compartilham alguns treinamentos.",
      "topics": [
        {
          "title": "Requisito",
          "concept": "Vincule competência ao cargo, atividade e condição."
        },
        {
          "title": "Fonte",
          "concept": "Registre norma, contrato ou procedimento aplicável quando existente."
        },
        {
          "title": "Vigência",
          "concept": "Use validade real definida pela fonte, sem inventar prazos."
        }
      ]
    },
    {
      "name": "Diagnóstico",
      "example": "Profissional novo tem experiência e lacunas específicas.",
      "topics": [
        {
          "title": "Avaliação",
          "concept": "Compare evidências disponíveis com requisitos da função."
        },
        {
          "title": "Lacuna",
          "concept": "Identifique diferença e impacto sobre desempenho."
        },
        {
          "title": "Prioridade",
          "concept": "Considere criticidade e recursos, sem autorizar atividade indevida."
        }
      ]
    },
    {
      "name": "Planejamento",
      "example": "Equipe precisa de capacitação em procedimento atualizado.",
      "topics": [
        {
          "title": "Objetivo",
          "concept": "Defina comportamento verificável esperado após a aprendizagem."
        },
        {
          "title": "Método",
          "concept": "Escolha leitura, instrução, prática supervisionada ou avaliação adequada."
        },
        {
          "title": "Recursos",
          "concept": "Garanta instrutor competente e condições necessárias."
        }
      ]
    },
    {
      "name": "Treinamento",
      "example": "Participantes recebem aula sobre controle de registros.",
      "topics": [
        {
          "title": "Conteúdo",
          "concept": "Relacione tema a tarefas efetivas e exemplos."
        },
        {
          "title": "Acessibilidade",
          "concept": "Adapte comunicação a necessidades e linguagem."
        },
        {
          "title": "Registro",
          "concept": "Documente participação, conteúdo, data e responsável."
        }
      ]
    },
    {
      "name": "Avaliação",
      "example": "Aluno responde corretamente, mas erra ao preencher formulário.",
      "topics": [
        {
          "title": "Teoria",
          "concept": "Verifique compreensão por critérios predefinidos."
        },
        {
          "title": "Prática",
          "concept": "Observe execução simulada com rubrica pertinente."
        },
        {
          "title": "Decisão",
          "concept": "Registre resultado e necessidades de reforço; não presuma habilitação legal."
        }
      ]
    },
    {
      "name": "Vencimentos",
      "example": "Três evidências apresentam datas de renovação diferentes.",
      "topics": [
        {
          "title": "Controle",
          "concept": "Calcule prazo conforme condição específica de cada requisito."
        },
        {
          "title": "Alerta",
          "concept": "Avise antes de vencimento e encaminhe pendência."
        },
        {
          "title": "Restrição",
          "concept": "Aplique política de autorização e validação de competência."
        }
      ]
    },
    {
      "name": "Tutor e supervisão",
      "example": "Novo empregado acompanha profissional experiente.",
      "topics": [
        {
          "title": "Plano",
          "concept": "Defina objetivos, duração, observações e limites de atuação."
        },
        {
          "title": "Tutor",
          "concept": "Confirme competência e responsabilidade pelo acompanhamento."
        },
        {
          "title": "Liberação",
          "concept": "Exija evidência e decisão autorizada conforme regras reais."
        }
      ]
    },
    {
      "name": "Indicadores",
      "example": "De 50 requisitos elegíveis, 45 têm evidência válida.",
      "topics": [
        {
          "title": "Cobertura",
          "concept": "45/50 equivale a 90% neste exemplo."
        },
        {
          "title": "Lacunas",
          "concept": "Priorize requisitos críticos além do percentual global."
        },
        {
          "title": "Eficácia",
          "concept": "Observe aplicação e resultados, não somente taxa de presença."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Modele matriz fictícia de três funções e seis competências.",
      "topics": [
        {
          "title": "Cadastro",
          "concept": "Registre requisitos, evidências e situação individual fictícia."
        },
        {
          "title": "Plano",
          "concept": "Proponha ações por lacuna e responsável."
        },
        {
          "title": "Controle",
          "concept": "Defina indicadores, verificação e governança."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://www.hse.gov.uk/humanfactors/topics/competence.htm"
    ]
  ]
}
,
  "qsms-059": {
  "title": "Gestão de Mudanças (MOC)",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos de MOC",
      "example": "Uma equipe pretende modificar o fluxo de aprovação de um documento.",
      "topics": [
        {
          "title": "Mudança",
          "concept": "Diferencie alteração proposta de manutenção equivalente segundo procedimento aplicável."
        },
        {
          "title": "Escopo",
          "concept": "Considere tecnologia, organização, procedimentos, materiais e interfaces."
        },
        {
          "title": "Finalidade",
          "concept": "Avalie efeitos e obtenha autorização antes da implementação real."
        }
      ]
    },
    {
      "name": "Identificação",
      "example": "Novo formulário altera campos e responsáveis.",
      "topics": [
        {
          "title": "Descrição",
          "concept": "Registre situação atual e proposta com justificativa."
        },
        {
          "title": "Fronteira",
          "concept": "Identifique processos, documentos e pessoas afetados."
        },
        {
          "title": "Duração",
          "concept": "Classifique mudança temporária ou permanente conforme regra vigente."
        }
      ]
    },
    {
      "name": "Triagem",
      "example": "Alterações propostas apresentam impactos diferentes.",
      "topics": [
        {
          "title": "Criticidade",
          "concept": "Avalie consequências plausíveis e necessidade de análise especializada."
        },
        {
          "title": "Critério",
          "concept": "Use procedimento aprovado para determinar nível de análise."
        },
        {
          "title": "Controle",
          "concept": "Não classifique alteração como equivalente sem evidência."
        }
      ]
    },
    {
      "name": "Análise de impacto",
      "example": "Mudança de sistema afeta transferência de registros.",
      "topics": [
        {
          "title": "Interfaces",
          "concept": "Verifique dependências e responsabilidades entre equipes."
        },
        {
          "title": "Riscos",
          "concept": "Identifique efeitos novos, agravados e diminuídos."
        },
        {
          "title": "Requisitos",
          "concept": "Consulte fontes contratuais e técnicas aplicáveis."
        }
      ]
    },
    {
      "name": "Participação",
      "example": "Mudança envolve operação, qualidade e tecnologia.",
      "topics": [
        {
          "title": "Equipe",
          "concept": "Inclua funções afetadas e pessoas competentes para avaliar riscos."
        },
        {
          "title": "Comunicação",
          "concept": "Registre questões, decisões e informações faltantes."
        },
        {
          "title": "Conflito",
          "concept": "Escale divergências que comprometam critérios de aprovação."
        }
      ]
    },
    {
      "name": "Planejamento",
      "example": "Projeto requer revisão de procedimento e treinamento.",
      "topics": [
        {
          "title": "Ações",
          "concept": "Relacione controle, responsável, evidência e prazo."
        },
        {
          "title": "Dependências",
          "concept": "Identifique condições que devem preceder ativação."
        },
        {
          "title": "Contingência",
          "concept": "Prepare plano autorizado para falhas de implantação."
        }
      ]
    },
    {
      "name": "Autorização",
      "example": "Proposta está pronta para decisão de gestor competente.",
      "topics": [
        {
          "title": "Evidência",
          "concept": "Reúna análise, controles, testes e pendências."
        },
        {
          "title": "Condição",
          "concept": "Não implementar antes das liberações exigidas."
        },
        {
          "title": "Registro",
          "concept": "Documente aprovadores, restrições e versão autorizada."
        }
      ]
    },
    {
      "name": "Implantação",
      "example": "Novo processo é introduzido em ambiente de teste.",
      "topics": [
        {
          "title": "Validação",
          "concept": "Teste casos normais e exceções previstos."
        },
        {
          "title": "Comunicação",
          "concept": "Atualize documentos e evidências de competência."
        },
        {
          "title": "Acompanhamento",
          "concept": "Monitorize desvios e encaminhe problemas pelo procedimento."
        }
      ]
    },
    {
      "name": "Mudança temporária",
      "example": "Um fluxo provisório tem prazo definido.",
      "topics": [
        {
          "title": "Prazo",
          "concept": "Registre condição, vigência e responsável."
        },
        {
          "title": "Revisão",
          "concept": "Reavalie antes de prorrogar conforme autoridade definida."
        },
        {
          "title": "Retorno",
          "concept": "Confirme restauração ou conversão formal, sem prolongamento informal."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Simule mudança de software administrativo.",
      "topics": [
        {
          "title": "Dossiê",
          "concept": "Apresente descrição, interfaces e análise de impactos."
        },
        {
          "title": "Plano",
          "concept": "Especifique ações, testes e critérios de decisão."
        },
        {
          "title": "Encerramento",
          "concept": "Registre evidências e limitações sem autorizar mudança operacional real."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://www.osha.gov/sites/default/files/publications/OSHA3132.pdf"
    ]
  ]
},
  "qsms-060": {
  "title": "Gestão de Barreiras (Bow-Tie)",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Arquivo fictício pode ser disponibilizado a destinatário incorreto.",
      "topics": [
        {
          "title": "Perigo",
          "concept": "Fonte ou condição com potencial de dano, conforme escopo."
        },
        {
          "title": "Evento topo",
          "concept": "Perda de controle definida, distinta de causa ou consequência."
        },
        {
          "title": "Bow-Tie",
          "concept": "Relaciona ameaças, evento, consequências e controles."
        }
      ]
    },
    {
      "name": "Delimitação",
      "example": "Equipe avalia perda de controle sobre informação de acesso restrito.",
      "topics": [
        {
          "title": "Escopo",
          "concept": "Defina sistema, fronteira e condição analisada."
        },
        {
          "title": "Evento",
          "concept": "Formule transição observável sem confundir com dano final."
        },
        {
          "title": "Premissa",
          "concept": "Registre contexto e informações faltantes."
        }
      ]
    },
    {
      "name": "Ameaças",
      "example": "Falha de cadastro e erro de seleção podem levar ao evento.",
      "topics": [
        {
          "title": "Ameaça",
          "concept": "Caminho plausível que pode iniciar perda de controle."
        },
        {
          "title": "Evidência",
          "concept": "Use dados e conhecimento do processo para justificar caminhos."
        },
        {
          "title": "Distinção",
          "concept": "Não classifique ausência de barreira como causa sem explicar mecanismo."
        }
      ]
    },
    {
      "name": "Consequências",
      "example": "Divulgação indevida pode gerar retrabalho e exposição indesejada.",
      "topics": [
        {
          "title": "Consequência",
          "concept": "Resultado possível após evento topo."
        },
        {
          "title": "Abrangência",
          "concept": "Separe tipos de impacto conforme análise de contexto."
        },
        {
          "title": "Incerteza",
          "concept": "Não declare magnitude sem base verificável."
        }
      ]
    },
    {
      "name": "Barreiras preventivas",
      "example": "Validação de destinatário é avaliada em simulação.",
      "topics": [
        {
          "title": "Função",
          "concept": "Defina como controle interrompe caminho antes do evento."
        },
        {
          "title": "Independência",
          "concept": "Investigue dependência entre controles."
        },
        {
          "title": "Desempenho",
          "concept": "Especifique critério verificável, não apenas existência nominal."
        }
      ]
    },
    {
      "name": "Barreiras mitigadoras",
      "example": "Fluxo de contenção é definido para envio indevido fictício.",
      "topics": [
        {
          "title": "Função",
          "concept": "Limite consequência depois do evento, conforme procedimento."
        },
        {
          "title": "Tempo",
          "concept": "Avalie requisito de resposta e capacidade sem assumir eficácia."
        },
        {
          "title": "Evidência",
          "concept": "Verifique desempenho com exercício aprovado."
        }
      ]
    },
    {
      "name": "Degradação",
      "example": "Mudança de cadastro enfraquece verificação automatizada.",
      "topics": [
        {
          "title": "Fator",
          "concept": "Identifique condição que reduz eficácia de barreira."
        },
        {
          "title": "Controle",
          "concept": "Defina ação que administra a degradação."
        },
        {
          "title": "Limitação",
          "concept": "Evite listar todos os procedimentos como barreiras independentes."
        }
      ]
    },
    {
      "name": "Gestão de barreiras",
      "example": "Um controle não tem proprietário formal.",
      "topics": [
        {
          "title": "Responsabilidade",
          "concept": "Atribua função que verifica e mantém o controle."
        },
        {
          "title": "Teste",
          "concept": "Defina evidência e frequência conforme criticidade e procedimento."
        },
        {
          "title": "Estado",
          "concept": "Registre indisponibilidade e encaminhe decisão autorizada."
        }
      ]
    },
    {
      "name": "Comunicação",
      "example": "Equipe precisa compreender diagrama sem linguagem excessiva.",
      "topics": [
        {
          "title": "Visual",
          "concept": "Posicione ameaças à esquerda e consequências à direita."
        },
        {
          "title": "Rastreabilidade",
          "concept": "Vincule elementos a requisitos e evidências."
        },
        {
          "title": "Revisão",
          "concept": "Atualize após mudanças e aprendizagem de incidentes."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Desenvolva Bow-Tie fictício para perda de controle documental.",
      "topics": [
        {
          "title": "Diagrama",
          "concept": "Separe evento, ameaças, consequências e controles."
        },
        {
          "title": "Matriz",
          "concept": "Registre função, proprietário e evidência de cada barreira."
        },
        {
          "title": "Validação",
          "concept": "Declare lacunas e necessidade de análise competente para aplicação real."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://www.iogp.org/pubs/476.pdf"
    ]
  ]
},
  "qsms-061": {
  "title": "LOPA – Análise de Camadas de Proteção",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos da LOPA",
      "example": "Simulação de falha de aprovação de documento, sem instalação real.",
      "topics": [
        {
          "title": "Cenário",
          "concept": "Defina evento iniciador, consequência específica e condições."
        },
        {
          "title": "Camada",
          "concept": "Controle capaz de reduzir frequência ou probabilidade do cenário."
        },
        {
          "title": "Limite",
          "concept": "Método semiquantitativo não substitui análise detalhada quando requerida."
        }
      ]
    },
    {
      "name": "Identificação",
      "example": "Erro de cadastro pode iniciar um caminho de perda de controle.",
      "topics": [
        {
          "title": "Iniciador",
          "concept": "Evento definido a partir do qual cenário é analisado."
        },
        {
          "title": "Frequência",
          "concept": "Utilize dados representativos e justifique unidades."
        },
        {
          "title": "Incerteza",
          "concept": "Sem dados, mantenha hipótese explícita e não invente taxa real."
        }
      ]
    },
    {
      "name": "Consequência",
      "example": "Documento inadequado pode receber aceite indevido.",
      "topics": [
        {
          "title": "Severidade",
          "concept": "Defina categorias usando metodologia aprovada."
        },
        {
          "title": "Escopo",
          "concept": "Separe consequências distintas e premissas."
        },
        {
          "title": "Critério",
          "concept": "Não adote tolerabilidade genérica como regra operacional."
        }
      ]
    },
    {
      "name": "Independência",
      "example": "Dois controles usam o mesmo cadastro e lógica de validação.",
      "topics": [
        {
          "title": "Dependência",
          "concept": "Uma causa comum pode comprometer ambos."
        },
        {
          "title": "Crédito",
          "concept": "Não contabilize controles dependentes como camadas independentes."
        },
        {
          "title": "Justificativa",
          "concept": "Registre evidência de independência funcional e organizacional."
        }
      ]
    },
    {
      "name": "Confiabilidade",
      "example": "Camada fictícia tem probabilidade de falha sob demanda hipotética.",
      "topics": [
        {
          "title": "PFD",
          "concept": "Probabilidade de não cumprir função quando solicitada, sob premissas definidas."
        },
        {
          "title": "Evidência",
          "concept": "Estimativa exige fonte, testes e análise apropriada."
        },
        {
          "title": "Limite",
          "concept": "Não arbitre valores para justificar aceitação de cenário real."
        }
      ]
    },
    {
      "name": "Raciocínio quantitativo",
      "example": "Exercício abstrato adota frequência 0,1/ano e duas camadas hipotéticas independentes de PFD 0,1.",
      "topics": [
        {
          "title": "Produto",
          "concept": "Multiplicação resulta em 0,001/ano no modelo simplificado."
        },
        {
          "title": "Unidades",
          "concept": "PFD é adimensional, resultado conserva unidade da frequência."
        },
        {
          "title": "Premissas",
          "concept": "Não extrapole valores fictícios para decisões de segurança de processo."
        }
      ]
    },
    {
      "name": "Condições e modificadores",
      "example": "Um cenário pode depender de condição específica de exposição.",
      "topics": [
        {
          "title": "Condição",
          "concept": "Identifique quando cenário é fisicamente possível."
        },
        {
          "title": "Modificador",
          "concept": "Justifique fator adicional sem dupla contagem."
        },
        {
          "title": "Dependência",
          "concept": "Considere correlação com iniciador e controles."
        }
      ]
    },
    {
      "name": "Comparação e decisões",
      "example": "Resultado fictício necessita avaliação por responsável competente.",
      "topics": [
        {
          "title": "Critério",
          "concept": "Use referência de risco definida pela organização e requisitos aplicáveis."
        },
        {
          "title": "Lacuna",
          "concept": "Identifique evidências que faltam para decisão."
        },
        {
          "title": "Autoridade",
          "concept": "Não interprete cálculo de estudo como aprovação de operação."
        }
      ]
    },
    {
      "name": "Documentação",
      "example": "Equipe registra cenário e hipóteses de cálculo.",
      "topics": [
        {
          "title": "Rastreabilidade",
          "concept": "Vincule fontes, versão e responsáveis técnicos."
        },
        {
          "title": "Revisão",
          "concept": "Registre alternativas, sensibilidade e limitações."
        },
        {
          "title": "Governança",
          "concept": "Encaminhe alterações a processo de mudança autorizado."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Construa modelo acadêmico de cenário documental abstrato.",
      "topics": [
        {
          "title": "Planilha",
          "concept": "Registre hipóteses, unidades e cálculo demonstrativo."
        },
        {
          "title": "Discussão",
          "concept": "Mostre efeito da perda de independência sem aplicação industrial."
        },
        {
          "title": "Conclusão",
          "concept": "Delimite estudo e necessidade de avaliação especializada em uso real."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://www.hse.gov.uk/offshore/assets/docs/functional-safety-inspection-guide.pdf"
    ]
  ]
},
  "qsms-062": {
  "title": "Análise de Árvore de Falhas (FTA)",
  "hours": 8,
  "modules": [
    {
      "name": "Introdução à FTA",
      "example": "Sistema fictício de relatórios deixa de entregar documento.",
      "topics": [
        {
          "title": "Evento topo",
          "concept": "Resultado indesejado específico definido para análise."
        },
        {
          "title": "Dedução",
          "concept": "Investigue combinações lógicas que podem explicá-lo."
        },
        {
          "title": "Escopo",
          "concept": "Delimite sistema, período e condições analisadas."
        }
      ]
    },
    {
      "name": "Estrutura",
      "example": "Entrega depende de geração e envio do relatório.",
      "topics": [
        {
          "title": "Evento intermediário",
          "concept": "Resultado de outros eventos representados na árvore."
        },
        {
          "title": "Evento básico",
          "concept": "Limite de decomposição conforme finalidade e dados disponíveis."
        },
        {
          "title": "Evento não desenvolvido",
          "concept": "Registre lacuna em vez de preencher por especulação."
        }
      ]
    },
    {
      "name": "Porta OU",
      "example": "Relatório não sai se geração ou envio falhar.",
      "topics": [
        {
          "title": "Lógica",
          "concept": "Qualquer entrada verdadeira torna saída verdadeira."
        },
        {
          "title": "Exemplo",
          "concept": "A ou B representa alternativas suficientes no modelo."
        },
        {
          "title": "Limitação",
          "concept": "Verifique se alternativas são realmente suficientes para evento pai."
        }
      ]
    },
    {
      "name": "Porta E",
      "example": "Dois canais fictícios precisam falhar para perder comunicação.",
      "topics": [
        {
          "title": "Lógica",
          "concept": "Todas as entradas precisam ocorrer simultaneamente na definição."
        },
        {
          "title": "Exemplo",
          "concept": "A e B representam combinação necessária."
        },
        {
          "title": "Dependência",
          "concept": "Porta E não demonstra independência estatística."
        }
      ]
    },
    {
      "name": "Construção",
      "example": "Equipe diferencia falha de aplicativo e cadastro.",
      "topics": [
        {
          "title": "Hierarquia",
          "concept": "Desdobre eventos segundo relações causais e lógicas."
        },
        {
          "title": "Consistência",
          "concept": "Use termos observáveis e evite ciclos."
        },
        {
          "title": "Cobertura",
          "concept": "Revise exclusões, fronteiras e caminhos omitidos."
        }
      ]
    },
    {
      "name": "Conjuntos mínimos",
      "example": "Modelo abstrato representa A ou (B e C).",
      "topics": [
        {
          "title": "Conjunto",
          "concept": "A e combinação B,C são conjuntos mínimos deste modelo."
        },
        {
          "title": "Minimalidade",
          "concept": "Retirar evento de conjunto impede suficiência lógica."
        },
        {
          "title": "Prioridade",
          "concept": "Identifique caminhos que merecem investigação, sem confundir com probabilidade."
        }
      ]
    },
    {
      "name": "Probabilidade",
      "example": "A e B são eventos fictícios independentes com 0,1 cada.",
      "topics": [
        {
          "title": "E",
          "concept": "Probabilidade conjunta é 0,01 sob independência."
        },
        {
          "title": "OU",
          "concept": "Probabilidade da união é 0,19 neste exemplo."
        },
        {
          "title": "Premissa",
          "concept": "Dependência exige modelo apropriado; não multiplique automaticamente."
        }
      ]
    },
    {
      "name": "Causas comuns",
      "example": "Dois canais fictícios usam a mesma fonte de dados.",
      "topics": [
        {
          "title": "Causa comum",
          "concept": "Uma condição pode afetar múltiplos elementos."
        },
        {
          "title": "Modelo",
          "concept": "Represente dependência explicitamente quando houver evidência."
        },
        {
          "title": "Sensibilidade",
          "concept": "Explore impacto de hipótese sem declarar confiabilidade real."
        }
      ]
    },
    {
      "name": "Revisão",
      "example": "Equipe encontra eventos duplicados e ambiguidades.",
      "topics": [
        {
          "title": "Verificação",
          "concept": "Confira lógica de cada porta e repetição de eventos."
        },
        {
          "title": "Validação",
          "concept": "Compare com arquitetura e conhecimento de especialistas."
        },
        {
          "title": "Limites",
          "concept": "Registre incertezas e dados necessários."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Monte árvore de falhas de emissão administrativa simulada.",
      "topics": [
        {
          "title": "Árvore",
          "concept": "Inclua evento topo, entradas e portas justificadas."
        },
        {
          "title": "Análise",
          "concept": "Derive conjuntos mínimos do exemplo e declare hipóteses."
        },
        {
          "title": "Entrega",
          "concept": "Apresente documento rastreável, sem uso em decisões operacionais reais."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://s3vi.ndc.nasa.gov/ssri-kb/static/resources/Fault%20Tree%20Handbook_NASA.pdf"
    ]
  ]
},
  "qsms-063": {
  "title": "Análise de Árvore de Eventos (ETA)",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos da ETA",
      "example": "Evento fictício: formulário é enviado com dado incorreto.",
      "topics": [
        {
          "title": "Iniciador",
          "concept": "Defina ocorrência que inicia sequência analisada."
        },
        {
          "title": "Indução",
          "concept": "Explore caminhos possíveis a partir do iniciador."
        },
        {
          "title": "Resultado",
          "concept": "Classifique estados finais sem confundir causa e consequência."
        }
      ]
    },
    {
      "name": "Sequência",
      "example": "Após erro, uma revisão pode detectar falha.",
      "topics": [
        {
          "title": "Função",
          "concept": "Escolha eventos posteriores que alteram trajetória."
        },
        {
          "title": "Ordem",
          "concept": "Organize sequência segundo dependência lógica e temporal do modelo."
        },
        {
          "title": "Escopo",
          "concept": "Não extrapole para procedimentos reais sem análise competente."
        }
      ]
    },
    {
      "name": "Ramos",
      "example": "Revisão detecta ou não detecta divergência.",
      "topics": [
        {
          "title": "Ramo",
          "concept": "Representa estado mutuamente exclusivo do evento considerado."
        },
        {
          "title": "Cobertura",
          "concept": "Verifique se alternativas cobrem estados relevantes."
        },
        {
          "title": "Condição",
          "concept": "Defina estado dado o caminho anterior."
        }
      ]
    },
    {
      "name": "Estados finais",
      "example": "Documento pode ser corrigido ou permanecer divergente.",
      "topics": [
        {
          "title": "Resultado",
          "concept": "Descreva efeito observável em cada sequência."
        },
        {
          "title": "Agrupamento",
          "concept": "Combine caminhos somente quando efeitos forem equivalentes."
        },
        {
          "title": "Rastreabilidade",
          "concept": "Mantenha relação do resultado com trajetória original."
        }
      ]
    },
    {
      "name": "Probabilidades condicionais",
      "example": "Revisão fictícia detecta a falha em 80% dos casos de exercício.",
      "topics": [
        {
          "title": "Condicional",
          "concept": "Probabilidade deve considerar condições da sequência anterior."
        },
        {
          "title": "Complemento",
          "concept": "Em evento binário completo, não detectar é 20% neste exemplo."
        },
        {
          "title": "Fonte",
          "concept": "Não utilize percentual de exercício como dado operacional."
        }
      ]
    },
    {
      "name": "Cálculo",
      "example": "Iniciador fictício 0,2/ano e chance condicional de não detectar 0,2.",
      "topics": [
        {
          "title": "Sequência",
          "concept": "Frequência do caminho é 0,04/ano sob hipóteses do exemplo."
        },
        {
          "title": "Soma",
          "concept": "Some caminhos exclusivos que representem o mesmo estado final."
        },
        {
          "title": "Unidade",
          "concept": "Distinga frequência anual e probabilidade adimensional."
        }
      ]
    },
    {
      "name": "Dependências",
      "example": "Revisão e comunicação compartilham dados.",
      "topics": [
        {
          "title": "Dependência",
          "concept": "Probabilidades podem mudar conforme caminho já ocorrido."
        },
        {
          "title": "Modelo",
          "concept": "Utilize condicionais justificadas ou análise complementar."
        },
        {
          "title": "Lacuna",
          "concept": "Declare falta de dados em vez de presumir independência."
        }
      ]
    },
    {
      "name": "Barreiras",
      "example": "Controle fictício de correção atua após detecção.",
      "topics": [
        {
          "title": "Função",
          "concept": "Defina resultado esperado de cada controle posterior."
        },
        {
          "title": "Evidência",
          "concept": "Valide capacidade e critérios de sucesso no cenário."
        },
        {
          "title": "Limite",
          "concept": "Não use diagrama como garantia de disponibilidade real."
        }
      ]
    },
    {
      "name": "Revisão",
      "example": "Equipe percebe ramo ausente para correção não concluída.",
      "topics": [
        {
          "title": "Completude",
          "concept": "Avalie estados possíveis e limites do modelo."
        },
        {
          "title": "Sensibilidade",
          "concept": "Investigue consequências de hipóteses alternativas."
        },
        {
          "title": "Documentação",
          "concept": "Registre fonte, versão e responsáveis técnicos."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Elabore árvore de eventos fictícia de registro incorreto.",
      "topics": [
        {
          "title": "Árvore",
          "concept": "Inclua iniciador, funções, ramos e estados finais."
        },
        {
          "title": "Cálculo",
          "concept": "Verifique somas e unidades para números hipotéticos."
        },
        {
          "title": "Conclusão",
          "concept": "Apresente incertezas e requisitos de validação especializada."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://ntrs.nasa.gov/api/citations/19980004058/downloads/19980004058.pdf"
    ]
  ]
}
,
  "qsms-064": {
  "title": "Investigação de Incidentes e Acidentes",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Caso fictício de queda de objeto sem lesão em almoxarifado.",
      "topics": [
        {
          "title": "Incidente",
          "concept": "Evento que ocasionou ou poderia ocasionar dano."
        },
        {
          "title": "Objetivo",
          "concept": "Aprender e prevenir recorrência, não presumir culpa."
        },
        {
          "title": "Escopo",
          "concept": "Defina ocorrência, local, circunstâncias e critérios de investigação."
        }
      ]
    },
    {
      "name": "Resposta inicial",
      "example": "Equipe comunica ocorrência e preserva área conforme procedimento.",
      "topics": [
        {
          "title": "Prioridade",
          "concept": "Atendimento e controle de risco antecedem coleta de dados."
        },
        {
          "title": "Notificação",
          "concept": "Siga fluxos aplicáveis e pessoas autorizadas."
        },
        {
          "title": "Preservação",
          "concept": "Evite alterações desnecessárias de evidência, sem prejudicar segurança."
        }
      ]
    },
    {
      "name": "Planejamento",
      "example": "Investigação precisa analisar documentação e relatos.",
      "topics": [
        {
          "title": "Equipe",
          "concept": "Inclua competências pertinentes e declare conflitos."
        },
        {
          "title": "Escopo",
          "concept": "Delimite perguntas, fontes e prazo."
        },
        {
          "title": "Plano",
          "concept": "Organize coleta, análise e revisão com responsáveis."
        }
      ]
    },
    {
      "name": "Evidências",
      "example": "Há foto, registro e relato sobre condição de armazenamento.",
      "topics": [
        {
          "title": "Origem",
          "concept": "Registre data, autoria e vínculo com ocorrência."
        },
        {
          "title": "Observação",
          "concept": "Separe o que foi visto de inferências."
        },
        {
          "title": "Integridade",
          "concept": "Preserve original, controle acesso e alterações."
        }
      ]
    },
    {
      "name": "Entrevistas",
      "example": "Dois trabalhadores lembram aspectos diferentes.",
      "topics": [
        {
          "title": "Perguntas",
          "concept": "Use questões abertas e não indutivas."
        },
        {
          "title": "Contexto",
          "concept": "Procure entender condições reais de execução."
        },
        {
          "title": "Consistência",
          "concept": "Compare relatos sem transformar divergência em acusação."
        }
      ]
    },
    {
      "name": "Cronologia",
      "example": "Registros têm horários aproximados e lacunas.",
      "topics": [
        {
          "title": "Sequência",
          "concept": "Organize fatos com fontes e grau de certeza."
        },
        {
          "title": "Lacuna",
          "concept": "Identifique informação ausente sem inventar."
        },
        {
          "title": "Evento",
          "concept": "Distinga condição anterior, ocorrência e resposta."
        }
      ]
    },
    {
      "name": "Análise causal",
      "example": "Armazenamento tem falhas de método e inspeção.",
      "topics": [
        {
          "title": "Imediata",
          "concept": "Identifique mecanismos verificáveis associados ao evento."
        },
        {
          "title": "Subjacente",
          "concept": "Examine organização, projeto, recursos e supervisão."
        },
        {
          "title": "Validação",
          "concept": "Teste hipóteses contra evidências e alternativas."
        }
      ]
    },
    {
      "name": "Recomendações",
      "example": "Relatório aponta falha de controle de armazenamento.",
      "topics": [
        {
          "title": "Controle",
          "concept": "Priorize medidas que atuem na causa e reduzam exposição."
        },
        {
          "title": "Plano",
          "concept": "Defina responsável, prazo, recurso e evidência."
        },
        {
          "title": "Extensão",
          "concept": "Avalie situações semelhantes sem copiar solução inadequada."
        }
      ]
    },
    {
      "name": "Relatório e aprendizagem",
      "example": "Gestor recebe proposta de encerramento.",
      "topics": [
        {
          "title": "Relatório",
          "concept": "Registre fatos, análise, limitações e recomendações."
        },
        {
          "title": "Eficácia",
          "concept": "Verifique implantação e resultados ao longo do tempo."
        },
        {
          "title": "Aprendizagem",
          "concept": "Comunique lições respeitando privacidade e contexto."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Simule investigação do caso fictício de objeto.",
      "topics": [
        {
          "title": "Dossiê",
          "concept": "Organize fontes, cronologia e hipóteses."
        },
        {
          "title": "Plano",
          "concept": "Vincule recomendações a causas demonstradas."
        },
        {
          "title": "Revisão",
          "concept": "Identifique questões abertas e validação especializada para casos reais."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://www.hse.gov.uk/pubns/books/hsg245.htm"
    ]
  ]
},
  "qsms-065": {
  "title": "Fatores Humanos e Organizacionais",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Equipe administrativa relata erros em horários de pico.",
      "topics": [
        {
          "title": "Fatores humanos",
          "concept": "Abrangem contexto da tarefa, organização e características relevantes."
        },
        {
          "title": "Sistema",
          "concept": "Desempenho emerge da interação entre pessoas, ferramentas e condições."
        },
        {
          "title": "Limite",
          "concept": "Não reduza problema complexo a desatenção individual."
        }
      ]
    },
    {
      "name": "Tarefa e interface",
      "example": "Tela de aprovação mostra campos semelhantes.",
      "topics": [
        {
          "title": "Usabilidade",
          "concept": "Avalie clareza, feedback e propensão a erros."
        },
        {
          "title": "Carga cognitiva",
          "concept": "Examine quantidade de decisões e informações simultâneas."
        },
        {
          "title": "Padronização",
          "concept": "Teste desenho de interface com usuários reais autorizados."
        }
      ]
    },
    {
      "name": "Erros e aprendizagem",
      "example": "Duas opções de sistema têm nomes parecidos.",
      "topics": [
        {
          "title": "Deslize",
          "concept": "Ação diverge da intenção em tarefa familiar."
        },
        {
          "title": "Equívoco",
          "concept": "Plano ou interpretação adotada é inadequada ao contexto."
        },
        {
          "title": "Investigação",
          "concept": "Identifique condições que favorecem erros; não assuma intenção."
        }
      ]
    },
    {
      "name": "Organização do trabalho",
      "example": "Há atraso de entrega e sobreposição de demandas.",
      "topics": [
        {
          "title": "Pressão",
          "concept": "Avalie conflito entre metas, recursos e tempo."
        },
        {
          "title": "Coordenação",
          "concept": "Identifique interfaces e transferências de informação."
        },
        {
          "title": "Prioridade",
          "concept": "Ajuste condições organizacionais conforme avaliação e decisão autorizada."
        }
      ]
    },
    {
      "name": "Fadiga",
      "example": "Equipe relata dificuldade de concentração após jornada exigente.",
      "topics": [
        {
          "title": "Risco",
          "concept": "Fadiga pode reduzir atenção e desempenho; procure avaliação competente."
        },
        {
          "title": "Fatores",
          "concept": "Considere jornada, recuperação, deslocamento e demanda sem presumir causa."
        },
        {
          "title": "Gestão",
          "concept": "Encaminhe preocupação pelo programa aplicável, sem prescrever escala."
        }
      ]
    },
    {
      "name": "Comunicação",
      "example": "Mudança de procedimento chega incompleta a uma equipe.",
      "topics": [
        {
          "title": "Clareza",
          "concept": "Identifique informação essencial e destinatário."
        },
        {
          "title": "Confirmação",
          "concept": "Verifique entendimento antes de confiar em comunicação crítica."
        },
        {
          "title": "Canal",
          "concept": "Use recursos adequados e permitidos ao contexto."
        }
      ]
    },
    {
      "name": "Competência",
      "example": "Profissional conhece teoria mas não domina nova ferramenta.",
      "topics": [
        {
          "title": "Conhecimento",
          "concept": "Avalie conceitos relevantes à tarefa."
        },
        {
          "title": "Habilidade",
          "concept": "Observe execução em ambiente controlado."
        },
        {
          "title": "Apoio",
          "concept": "Planeje supervisão, instrução e condições de desempenho."
        }
      ]
    },
    {
      "name": "Organização e cultura",
      "example": "Gestores recebem relatos de dificuldades recorrentes.",
      "topics": [
        {
          "title": "Sinais",
          "concept": "Procure diferenças entre trabalho prescrito e realizado."
        },
        {
          "title": "Confiança",
          "concept": "Favoreça relatos sem punição injustificada."
        },
        {
          "title": "Resposta",
          "concept": "Mostre tratamento e retorno, não apenas contagem de relatos."
        }
      ]
    },
    {
      "name": "Análise e desenho",
      "example": "Sistema exige repetição manual de dados.",
      "topics": [
        {
          "title": "Redução",
          "concept": "Investigue eliminação de etapas desnecessárias."
        },
        {
          "title": "Teste",
          "concept": "Compare resultados antes e depois de mudanças autorizadas."
        },
        {
          "title": "Limite",
          "concept": "Mantenha controles críticos e não automatize decisões sem validação."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Avalie processo fictício de registro com erros repetidos.",
      "topics": [
        {
          "title": "Diagnóstico",
          "concept": "Relacione tarefa, ambiente e organização."
        },
        {
          "title": "Melhoria",
          "concept": "Proponha mudança sistêmica e teste controlado."
        },
        {
          "title": "Evidência",
          "concept": "Documente efeitos e limitações sem diagnóstico individual."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://www.hse.gov.uk/humanfactors/introduction.htm"
    ]
  ]
},
  "qsms-066": {
  "title": "Cultura de Segurança e Liderança",
  "hours": 8,
  "modules": [
    {
      "name": "Cultura de segurança",
      "example": "Unidade tem bons indicadores mas relatos de problemas são raros.",
      "topics": [
        {
          "title": "Cultura",
          "concept": "Padrões compartilhados de prioridades e práticas influenciam comportamento."
        },
        {
          "title": "Clima",
          "concept": "Percepções em momento específico, não equivalentes à cultura inteira."
        },
        {
          "title": "Evidências",
          "concept": "Compare relatos, decisões, recursos e resultados."
        }
      ]
    },
    {
      "name": "Liderança",
      "example": "Supervisor recebe alerta de condição não prevista.",
      "topics": [
        {
          "title": "Exemplo",
          "concept": "Decisões observáveis demonstram prioridades."
        },
        {
          "title": "Escuta",
          "concept": "Investigue obstáculos sem pressupor má-fé."
        },
        {
          "title": "Coerência",
          "concept": "Alinhe mensagens, recursos e critérios de decisão."
        }
      ]
    },
    {
      "name": "Participação",
      "example": "Equipe discute melhorias em reunião de rotina.",
      "topics": [
        {
          "title": "Consulta",
          "concept": "Inclua quem conhece o trabalho realizado."
        },
        {
          "title": "Retorno",
          "concept": "Informe andamento e fundamento das decisões."
        },
        {
          "title": "Acessibilidade",
          "concept": "Garanta canais apropriados a diferentes funções e turnos."
        }
      ]
    },
    {
      "name": "Cultura justa",
      "example": "Erro não intencional gera retrabalho e preocupação.",
      "topics": [
        {
          "title": "Justiça",
          "concept": "Diferencie condições sistêmicas, erro e violação conforme processo imparcial."
        },
        {
          "title": "Aprendizagem",
          "concept": "Examine ambiente e desenho do trabalho."
        },
        {
          "title": "Confidencialidade",
          "concept": "Respeite privacidade e tratamento autorizado."
        }
      ]
    },
    {
      "name": "Autoridade e parada",
      "example": "Trabalhador relata dúvida sobre condição de tarefa.",
      "topics": [
        {
          "title": "Princípio",
          "concept": "Preveja canal de interrupção e escalonamento segundo política vigente."
        },
        {
          "title": "Resposta",
          "concept": "Avalie situação com pessoas competentes antes de retomada."
        },
        {
          "title": "Apoio",
          "concept": "Não penalize relato de boa-fé conforme regras aplicáveis."
        }
      ]
    },
    {
      "name": "Comunicação",
      "example": "Campanha tem alta presença mas baixa compreensão.",
      "topics": [
        {
          "title": "Diálogo",
          "concept": "Utilize questões abertas e exemplos adequados ao trabalho."
        },
        {
          "title": "Assimilação",
          "concept": "Verifique compreensão por evidência apropriada."
        },
        {
          "title": "Melhoria",
          "concept": "Ajuste conteúdo com base em dificuldades observadas."
        }
      ]
    },
    {
      "name": "Indicadores",
      "example": "Relatos aumentam após melhoria de canal.",
      "topics": [
        {
          "title": "Interpretação",
          "concept": "Mais relatos podem refletir confiança ou maior exposição; investigue."
        },
        {
          "title": "Combinação",
          "concept": "Acompanhe qualidade de tratamento, ações e condições observadas."
        },
        {
          "title": "Evitar meta perversa",
          "concept": "Não use indicador isolado para incentivar silêncio."
        }
      ]
    },
    {
      "name": "Aprendizagem",
      "example": "Ocorrência semelhante aparece em duas equipes.",
      "topics": [
        {
          "title": "Compartilhamento",
          "concept": "Transmita mecanismo e lições sem expor dados pessoais."
        },
        {
          "title": "Ação",
          "concept": "Adapte aprendizagem ao contexto de cada unidade."
        },
        {
          "title": "Eficácia",
          "concept": "Verifique mudança real e recorrência."
        }
      ]
    },
    {
      "name": "Governança",
      "example": "Reunião de liderança discute orçamento e riscos.",
      "topics": [
        {
          "title": "Prioridade",
          "concept": "Considere riscos e requisitos em decisões de recursos."
        },
        {
          "title": "Responsabilização",
          "concept": "Acompanhe ações, obstáculos e resultados."
        },
        {
          "title": "Revisão",
          "concept": "Ajuste estratégias a partir de evidências."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Planeje melhoria cultural em unidade fictícia.",
      "topics": [
        {
          "title": "Diagnóstico",
          "concept": "Combine fontes e hipóteses com limites."
        },
        {
          "title": "Plano",
          "concept": "Defina comportamentos de liderança e participação."
        },
        {
          "title": "Avaliação",
          "concept": "Proponha indicadores que não incentivem subnotificação."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://www.hse.gov.uk/humanfactors/topics/culture.htm"
    ]
  ]
},
  "qsms-067": {
  "title": "Observação Comportamental e Aprendizagem",
  "hours": 8,
  "modules": [
    {
      "name": "Observação e propósito",
      "example": "Equipe deseja aprender sobre dificuldades no fluxo de trabalho.",
      "topics": [
        {
          "title": "Objetivo",
          "concept": "Compreender práticas e condições para melhorar sistema."
        },
        {
          "title": "Escopo",
          "concept": "Defina comportamento observável e situação autorizada."
        },
        {
          "title": "Limites",
          "concept": "Não substitua análise de risco nem inspeção técnica por observação."
        }
      ]
    },
    {
      "name": "Preparação",
      "example": "Observador acompanha atividade administrativa fictícia.",
      "topics": [
        {
          "title": "Critério",
          "concept": "Baseie roteiro em requisitos e práticas pertinentes."
        },
        {
          "title": "Consentimento",
          "concept": "Utilize procedimento e comunicação apropriados."
        },
        {
          "title": "Contexto",
          "concept": "Identifique atividade, condições e fatores que influenciam desempenho."
        }
      ]
    },
    {
      "name": "Registro factual",
      "example": "Campo de formulário não é preenchido em uma etapa.",
      "topics": [
        {
          "title": "Observação",
          "concept": "Descreva fato sem julgamento de personalidade."
        },
        {
          "title": "Contexto",
          "concept": "Registre demanda e recursos disponíveis."
        },
        {
          "title": "Inferência",
          "concept": "Separe hipótese de causa e fato observado."
        }
      ]
    },
    {
      "name": "Conversa de aprendizagem",
      "example": "Trabalhador explica dificuldade em localizar modelo atualizado.",
      "topics": [
        {
          "title": "Pergunta aberta",
          "concept": "Explore como trabalho é realizado e obstáculos."
        },
        {
          "title": "Escuta",
          "concept": "Confirme entendimento sem constranger participante."
        },
        {
          "title": "Acordo",
          "concept": "Identifique oportunidade de melhoria com responsabilidades legítimas."
        }
      ]
    },
    {
      "name": "Condições organizacionais",
      "example": "Sistema lento influencia execução de tarefa.",
      "topics": [
        {
          "title": "Recursos",
          "concept": "Avalie disponibilidade e adequação das ferramentas."
        },
        {
          "title": "Metas",
          "concept": "Investigue conflitos entre produtividade e critérios de qualidade."
        },
        {
          "title": "Interface",
          "concept": "Observe transferências e ambiguidades de responsabilidade."
        }
      ]
    },
    {
      "name": "Feedback",
      "example": "Observador identifica prática eficaz de conferência.",
      "topics": [
        {
          "title": "Reconhecimento",
          "concept": "Valorize contribuição concreta sem artificialidade."
        },
        {
          "title": "Correção",
          "concept": "Discuta desvio em relação a requisito e contexto."
        },
        {
          "title": "Escalonamento",
          "concept": "Encaminhe condição de risco pelo procedimento apropriado."
        }
      ]
    },
    {
      "name": "Dados e privacidade",
      "example": "Relatórios incluem comentários dos participantes.",
      "topics": [
        {
          "title": "Minimização",
          "concept": "Registre apenas informações necessárias e autorizadas."
        },
        {
          "title": "Anonimização",
          "concept": "Use consolidação quando identidade não é necessária."
        },
        {
          "title": "Acesso",
          "concept": "Controle divulgação e retenção conforme política."
        }
      ]
    },
    {
      "name": "Tendências",
      "example": "De 30 registros, oito mencionam mesma dificuldade.",
      "topics": [
        {
          "title": "Frequência",
          "concept": "Use definição e denominador consistentes."
        },
        {
          "title": "Causa",
          "concept": "Tendência indica hipótese, não prova causa."
        },
        {
          "title": "Priorização",
          "concept": "Considere relevância e risco, não somente volume."
        }
      ]
    },
    {
      "name": "Ações",
      "example": "Equipe propõe melhorar instrução e interface.",
      "topics": [
        {
          "title": "Medida",
          "concept": "Atue nas condições demonstradas e não apenas em pessoas."
        },
        {
          "title": "Responsável",
          "concept": "Defina ação, prazo e evidência."
        },
        {
          "title": "Eficácia",
          "concept": "Observe novamente e compare condições."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Elabore programa fictício de observação de processo.",
      "topics": [
        {
          "title": "Roteiro",
          "concept": "Inclua objetivos, perguntas e registro factual."
        },
        {
          "title": "Análise",
          "concept": "Consolide evidências sem identificação indevida."
        },
        {
          "title": "Melhoria",
          "concept": "Proponha ação sistêmica e revisão de resultados."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://www.hse.gov.uk/humanfactors/introduction.htm"
    ]
  ]
},
  "qsms-068": {
  "title": "Permissão de Trabalho (PT) – Gestão e Interfaces",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Simulação de serviço que depende de autorização formal.",
      "topics": [
        {
          "title": "PT",
          "concept": "Instrumento de controle e comunicação de trabalho autorizado conforme procedimento."
        },
        {
          "title": "Limite",
          "concept": "Documento não elimina perigos nem substitui controles físicos e análise de risco."
        },
        {
          "title": "Aplicabilidade",
          "concept": "Consulte sistema vigente e requisitos locais."
        }
      ]
    },
    {
      "name": "Escopo e interfaces",
      "example": "Duas equipes têm tarefas interdependentes.",
      "topics": [
        {
          "title": "Descrição",
          "concept": "Delimite atividade, local, limites e condições autorizadas."
        },
        {
          "title": "Interfaces",
          "concept": "Identifique atividades que podem interferir umas nas outras."
        },
        {
          "title": "Documentação",
          "concept": "Vincule referências válidas e responsabilidades."
        }
      ]
    },
    {
      "name": "Papéis",
      "example": "Fluxo inclui requisitante, autorizador e executantes.",
      "topics": [
        {
          "title": "Competência",
          "concept": "Determine requisitos reais de cada papel."
        },
        {
          "title": "Autoridade",
          "concept": "Respeite limites e aprovações definidos localmente."
        },
        {
          "title": "Comunicação",
          "concept": "Garanta que participantes compreendam escopo e restrições."
        }
      ]
    },
    {
      "name": "Análise de risco",
      "example": "Mudança nas condições é identificada antes de tarefa simulada.",
      "topics": [
        {
          "title": "Perigo",
          "concept": "Identifique condição relevante ao cenário e encaminhe avaliação competente."
        },
        {
          "title": "Controle",
          "concept": "Registre requisito de barreiras conforme análise aprovada."
        },
        {
          "title": "Verificação",
          "concept": "Exija evidência prevista pelo sistema antes de decisão."
        }
      ]
    },
    {
      "name": "Autorização",
      "example": "Pedido apresenta campo obrigatório incompleto.",
      "topics": [
        {
          "title": "Completude",
          "concept": "Confirme documentos, condições e assinaturas exigidos."
        },
        {
          "title": "Incompatibilidade",
          "concept": "Encaminhe conflitos entre permissões ao responsável."
        },
        {
          "title": "Limite",
          "concept": "Não aceite autoestudo ou formulário genérico como autorização."
        }
      ]
    },
    {
      "name": "Comunicação",
      "example": "Equipe recebe instrução atualizada antes do serviço.",
      "topics": [
        {
          "title": "Assimilação",
          "concept": "Verifique entendimento com método apropriado."
        },
        {
          "title": "Transferência",
          "concept": "Registre informações relevantes para troca de turno."
        },
        {
          "title": "Alteração",
          "concept": "Reavalie condições modificadas conforme procedimento vigente."
        }
      ]
    },
    {
      "name": "Suspensão",
      "example": "Condição de trabalho difere do escopo autorizado.",
      "topics": [
        {
          "title": "Critério",
          "concept": "Interrompa e encaminhe conforme regras locais de segurança."
        },
        {
          "title": "Registro",
          "concept": "Documente motivo, situação e autoridade responsável."
        },
        {
          "title": "Retomada",
          "concept": "Somente mediante condições e autorizações exigidas."
        }
      ]
    },
    {
      "name": "Encerramento",
      "example": "Trabalho fictício é declarado finalizado.",
      "topics": [
        {
          "title": "Condição",
          "concept": "Compare estado final com requisitos do procedimento."
        },
        {
          "title": "Pendências",
          "concept": "Confirme encaminhamento de condições abertas."
        },
        {
          "title": "Registro",
          "concept": "Preserve rastreabilidade e evidências de devolução."
        }
      ]
    },
    {
      "name": "Auditoria",
      "example": "Dez permissões são revisadas por equipe competente.",
      "topics": [
        {
          "title": "Amostra",
          "concept": "Selecione registros considerando criticidade e mudanças."
        },
        {
          "title": "Eficácia",
          "concept": "Observe qualidade da comunicação e controles, não só campos preenchidos."
        },
        {
          "title": "Melhoria",
          "concept": "Trate lacunas sistêmicas conforme evidência."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Modele fluxo documental fictício de PT.",
      "topics": [
        {
          "title": "Fluxo",
          "concept": "Represente papéis, decisões e pontos de validação."
        },
        {
          "title": "Caso",
          "concept": "Analise solicitação incompleta sem emitir permissão real."
        },
        {
          "title": "Limite",
          "concept": "Curso não habilita a emitir ou executar PT; valide localmente com especialistas."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://www.hse.gov.uk/humanfactors/topics/ptw.htm"
    ]
  ]
},
  "qsms-069": {
  "title": "Gestão de Trabalhos Simultâneos (SIMOPS)",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Duas equipes fictícias planejam atividades no mesmo setor.",
      "topics": [
        {
          "title": "SIMOPS",
          "concept": "Trabalhos concorrentes ou interdependentes que podem interferir."
        },
        {
          "title": "Interface",
          "concept": "Risco pode emergir da combinação, mesmo quando tarefas isoladas parecem controladas."
        },
        {
          "title": "Escopo",
          "concept": "Delimite espaço, período e operações envolvidas."
        }
      ]
    },
    {
      "name": "Mapeamento",
      "example": "Cronograma contém quatro frentes simultâneas.",
      "topics": [
        {
          "title": "Inventário",
          "concept": "Liste tarefas, áreas, dependências e responsáveis."
        },
        {
          "title": "Sobreposição",
          "concept": "Verifique coincidências espaciais e temporais."
        },
        {
          "title": "Incerteza",
          "concept": "Identifique atividades não confirmadas e atualização necessária."
        }
      ]
    },
    {
      "name": "Análise de interfaces",
      "example": "Duas frentes compartilham acesso e recursos.",
      "topics": [
        {
          "title": "Interferência",
          "concept": "Identifique mecanismos plausíveis de interação."
        },
        {
          "title": "Controle",
          "concept": "Avalie compatibilidade conforme análise e procedimento aprovados."
        },
        {
          "title": "Escalonamento",
          "concept": "Encaminhe conflito a autoridade competente sem improvisar."
        }
      ]
    },
    {
      "name": "Matriz SIMOPS",
      "example": "Equipe compara atividades fictícias A, B e C.",
      "topics": [
        {
          "title": "Par",
          "concept": "Considere combinações de atividades e condições."
        },
        {
          "title": "Critério",
          "concept": "Defina categorias conforme metodologia local."
        },
        {
          "title": "Governança",
          "concept": "Classificação requer avaliação real e não constitui autorização por si só."
        }
      ]
    },
    {
      "name": "Coordenação",
      "example": "Plano reúne responsáveis de diferentes contratadas.",
      "topics": [
        {
          "title": "Papel",
          "concept": "Defina autoridade e canal de coordenação conforme sistema."
        },
        {
          "title": "Comunicação",
          "concept": "Compartilhe escopo, restrições e mudanças relevantes."
        },
        {
          "title": "Registro",
          "concept": "Documente decisões, responsáveis e premissas."
        }
      ]
    },
    {
      "name": "Planejamento",
      "example": "Um serviço depende de liberação de outro.",
      "topics": [
        {
          "title": "Dependência",
          "concept": "Identifique marcos, recursos e interfaces."
        },
        {
          "title": "Sequência",
          "concept": "Avalie alternativas de programação com pessoas competentes."
        },
        {
          "title": "Conflito",
          "concept": "Não priorize cronograma sobre condições seguras."
        }
      ]
    },
    {
      "name": "Integração de permissões",
      "example": "Duas solicitações referem mesma área fictícia.",
      "topics": [
        {
          "title": "Vínculo",
          "concept": "Identifique permissões relacionadas e incompatibilidades."
        },
        {
          "title": "Revisão",
          "concept": "Confirme controles e critérios do sistema local."
        },
        {
          "title": "Autorização",
          "concept": "Não use matriz acadêmica para liberar trabalho real."
        }
      ]
    },
    {
      "name": "Mudanças",
      "example": "Uma frente altera horário e escopo.",
      "topics": [
        {
          "title": "Reavaliação",
          "concept": "Verifique impacto sobre interfaces e premissas."
        },
        {
          "title": "Comunicação",
          "concept": "Atualize equipes afetadas e registro de decisão."
        },
        {
          "title": "Suspensão",
          "concept": "Trate condição não autorizada conforme procedimento local."
        }
      ]
    },
    {
      "name": "Monitoramento",
      "example": "Coordenação revisa atividades ao longo do período previsto.",
      "topics": [
        {
          "title": "Visibilidade",
          "concept": "Mantenha visão atualizada de frentes e estados."
        },
        {
          "title": "Desvio",
          "concept": "Registre incompatibilidades e encaminhe a responsável."
        },
        {
          "title": "Aprendizagem",
          "concept": "Analise falhas de interface e melhorias de coordenação."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Construa matriz hipotética para três serviços administrativos.",
      "topics": [
        {
          "title": "Tabela",
          "concept": "Compare interfaces, restrições e dados faltantes."
        },
        {
          "title": "Plano",
          "concept": "Liste responsáveis de revisão e comunicação."
        },
        {
          "title": "Limite",
          "concept": "Não emitir liberação real; aplicação exige processo e análise competente."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://www.iogp.org/wp-content/uploads/2018/11/11SimultaneousOps_IOGP577version1.2.pdf"
    ]
  ]
},
  "qsms-070": {
  "title": "Gestão de Emergências e Simulados",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Unidade fictícia prepara exercício de mesa para alerta de emergência.",
      "topics": [
        {
          "title": "Emergência",
          "concept": "Situação que exige resposta coordenada conforme plano local."
        },
        {
          "title": "Objetivo",
          "concept": "Proteger pessoas, ambiente e continuidade sem improvisação."
        },
        {
          "title": "Limite",
          "concept": "Conteúdo não substitui plano específico nem capacitação obrigatória."
        }
      ]
    },
    {
      "name": "Cenários",
      "example": "Gestão considera diferentes situações hipotéticas.",
      "topics": [
        {
          "title": "Identificação",
          "concept": "Use análise de risco e histórico pertinentes."
        },
        {
          "title": "Abrangência",
          "concept": "Defina áreas, pessoas potencialmente afetadas e interfaces."
        },
        {
          "title": "Premissas",
          "concept": "Registre recursos e condições consideradas."
        }
      ]
    },
    {
      "name": "Plano de resposta",
      "example": "Equipe revisa documento de emergência fictício.",
      "topics": [
        {
          "title": "Papéis",
          "concept": "Defina responsabilidades e autoridades conforme plano aprovado."
        },
        {
          "title": "Comunicação",
          "concept": "Identifique canais oficiais e referências de contato."
        },
        {
          "title": "Recursos",
          "concept": "Verifique disponibilidade e compatibilidade com cenários avaliados."
        }
      ]
    },
    {
      "name": "Acessibilidade",
      "example": "Exercício considera pessoas com necessidades distintas.",
      "topics": [
        {
          "title": "Participação",
          "concept": "Inclua necessidades de mobilidade e comunicação na avaliação."
        },
        {
          "title": "Apoio",
          "concept": "Planeje assistência conforme avaliação competente e autorização."
        },
        {
          "title": "Confidencialidade",
          "concept": "Respeite informações pessoais ao planejar suporte."
        }
      ]
    },
    {
      "name": "Comunicação de emergência",
      "example": "Informação inicial do exercício é incompleta.",
      "topics": [
        {
          "title": "Mensagem",
          "concept": "Use informações verificadas e apropriadas ao canal oficial."
        },
        {
          "title": "Confirmação",
          "concept": "Verifique entendimento segundo procedimento adotado."
        },
        {
          "title": "Escalonamento",
          "concept": "Encaminhe lacunas e atualização ao comando responsável."
        }
      ]
    },
    {
      "name": "Planejamento de simulados",
      "example": "Gestor organiza exercício de mesa com equipes.",
      "topics": [
        {
          "title": "Objetivos",
          "concept": "Defina competências e elementos do plano a testar."
        },
        {
          "title": "Controle",
          "concept": "Prepare condições seguras e autorização do exercício."
        },
        {
          "title": "Observadores",
          "concept": "Defina funções e critérios de registro."
        }
      ]
    },
    {
      "name": "Avaliação",
      "example": "Observadores identificam falha na confirmação de comunicação.",
      "topics": [
        {
          "title": "Evidência",
          "concept": "Registre fatos e condições do exercício."
        },
        {
          "title": "Critério",
          "concept": "Compare desempenho com objetivos e plano autorizado."
        },
        {
          "title": "Limite",
          "concept": "Não conclua preparo integral a partir de um único exercício."
        }
      ]
    },
    {
      "name": "Debriefing",
      "example": "Participantes discutem aspectos eficazes e lacunas.",
      "topics": [
        {
          "title": "Aprendizado",
          "concept": "Escute diferentes funções e preserve contexto."
        },
        {
          "title": "Ações",
          "concept": "Defina melhoria, responsável, prazo e evidência."
        },
        {
          "title": "Prioridade",
          "concept": "Encaminhe lacunas críticas a autoridade competente."
        }
      ]
    },
    {
      "name": "Manutenção do plano",
      "example": "Mudança de equipe exige atualização documental.",
      "topics": [
        {
          "title": "Revisão",
          "concept": "Examine alterações de recursos, riscos e interfaces."
        },
        {
          "title": "Treinamento",
          "concept": "Atualize competência conforme funções e requisitos locais."
        },
        {
          "title": "Verificação",
          "concept": "Teste melhorias em condições autorizadas."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Elabore roteiro de exercício de mesa fictício.",
      "topics": [
        {
          "title": "Plano",
          "concept": "Defina cenário, objetivos, papéis e critérios."
        },
        {
          "title": "Avaliação",
          "concept": "Produza lista de evidências e plano de ações."
        },
        {
          "title": "Limite",
          "concept": "Não realize simulado operacional com este material sem planejamento especializado e autorização."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio",
      "https://www.osha.gov/etools/evacuation-plans-procedures/eap/"
    ]
  ]
}
,
  "qsms-071": {
  "title": "Gestão de Riscos Ocupacionais (GRO/PGR)",
  "hours": 8,
  "modules": [
    {
      "name": "GRO e PGR",
      "example": "Empresa fictícia organiza cadastro de perigos por setor.",
      "topics": [
        {
          "title": "GRO",
          "concept": "Processo de gerenciar riscos ocupacionais de maneira contínua."
        },
        {
          "title": "PGR",
          "concept": "Instrumento que reúne informações e ações previstas na regulamentação aplicável."
        },
        {
          "title": "Vigência",
          "concept": "Consulte texto oficial vigente e requisitos específicos antes de implementar."
        }
      ]
    },
    {
      "name": "Contexto",
      "example": "Duas equipes atuam em locais e condições distintos.",
      "topics": [
        {
          "title": "Atividade",
          "concept": "Descreva tarefas, ambientes e grupos expostos."
        },
        {
          "title": "Interfaces",
          "concept": "Inclua serviços contratados e atividades interdependentes conforme aplicabilidade."
        },
        {
          "title": "Mudanças",
          "concept": "Identifique alterações de processo e organização relevantes."
        }
      ]
    },
    {
      "name": "Identificação de perigos",
      "example": "Escritório fictício tem problemas de circulação e organização.",
      "topics": [
        {
          "title": "Perigo",
          "concept": "Fonte ou situação com potencial de causar dano."
        },
        {
          "title": "Exposição",
          "concept": "Examine quem pode ser afetado e circunstâncias pertinentes."
        },
        {
          "title": "Dados",
          "concept": "Consulte trabalhadores, registros e avaliação competente."
        }
      ]
    },
    {
      "name": "Avaliação dos riscos",
      "example": "Equipe compara situações por critérios definidos.",
      "topics": [
        {
          "title": "Probabilidade",
          "concept": "Avalie possibilidade conforme metodologia documentada."
        },
        {
          "title": "Severidade",
          "concept": "Considere consequências plausíveis e pessoas afetadas."
        },
        {
          "title": "Critério",
          "concept": "Use escalas justificadas e requisitos aplicáveis, não valores genéricos."
        }
      ]
    },
    {
      "name": "Inventário",
      "example": "Lista fictícia inclui tarefas administrativas e movimentação de materiais.",
      "topics": [
        {
          "title": "Descrição",
          "concept": "Registre atividade, perigos, possíveis danos e controles existentes."
        },
        {
          "title": "Classificação",
          "concept": "Documente resultado, método e premissas."
        },
        {
          "title": "Rastreabilidade",
          "concept": "Vincule riscos, evidências, grupos expostos e revisão."
        }
      ]
    },
    {
      "name": "Plano de ação",
      "example": "Inventário indica melhoria de organização e comunicação.",
      "topics": [
        {
          "title": "Medida",
          "concept": "Selecione prevenção considerando hierarquia de controles e requisitos aplicáveis."
        },
        {
          "title": "Responsabilidade",
          "concept": "Defina ação, responsável, prazo e evidência."
        },
        {
          "title": "Acompanhamento",
          "concept": "Verifique execução e eficácia, não apenas fechamento."
        }
      ]
    },
    {
      "name": "Fatores psicossociais",
      "example": "Equipe relata conflito de demandas e recursos insuficientes.",
      "topics": [
        {
          "title": "Contexto",
          "concept": "Avalie fatores associados à organização do trabalho."
        },
        {
          "title": "Participação",
          "concept": "Consulte trabalhadores sem expor informações pessoais desnecessárias."
        },
        {
          "title": "Prevenção",
          "concept": "Priorize medidas organizacionais fundamentadas em avaliação competente."
        }
      ]
    },
    {
      "name": "Monitoramento",
      "example": "Plano possui ações em execução e mudanças de tarefa.",
      "topics": [
        {
          "title": "Indicadores",
          "concept": "Combine acompanhamento de controles e resultados."
        },
        {
          "title": "Reavaliação",
          "concept": "Revise riscos conforme gatilhos e exigências vigentes."
        },
        {
          "title": "Registros",
          "concept": "Preserve histórico e justificativa das decisões."
        }
      ]
    },
    {
      "name": "Integração",
      "example": "Programa se relaciona com processos de saúde e emergência.",
      "topics": [
        {
          "title": "Interface",
          "concept": "Coordene informações com responsáveis pelos programas aplicáveis."
        },
        {
          "title": "Comunicação",
          "concept": "Disponibilize informações pertinentes aos trabalhadores."
        },
        {
          "title": "Confidencialidade",
          "concept": "Proteja dados pessoais e clínicos conforme regras vigentes."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Construa inventário e plano fictícios para área administrativa.",
      "topics": [
        {
          "title": "Inventário",
          "concept": "Registre fontes, perigos, classificação e limitações."
        },
        {
          "title": "Plano",
          "concept": "Proponha controles e critérios de eficácia."
        },
        {
          "title": "Limite",
          "concept": "Não substitui PGR real, avaliação profissional ou análise normativa vigente."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/nr-01-atualizada-2024-ii.pdf"
    ]
  ]
},
  "qsms-072": {
  "title": "Higiene Ocupacional – Fundamentos",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Equipe deseja compreender exposição a ruído em ambiente fictício.",
      "topics": [
        {
          "title": "Higiene",
          "concept": "Reconhecimento, avaliação e controle de exposições ocupacionais."
        },
        {
          "title": "Agente",
          "concept": "Diferencie natureza física, química e biológica conforme cenário."
        },
        {
          "title": "Objetivo",
          "concept": "Estimar exposição e fundamentar prevenção com avaliação competente."
        }
      ]
    },
    {
      "name": "Reconhecimento",
      "example": "Setor tem fontes sonoras e tarefas variáveis.",
      "topics": [
        {
          "title": "Fonte",
          "concept": "Identifique origem, propagação e condições de exposição."
        },
        {
          "title": "Grupo",
          "concept": "Considere trabalhadores com perfis de exposição semelhantes."
        },
        {
          "title": "Tempo",
          "concept": "Registre atividade, duração e variabilidade pertinentes."
        }
      ]
    },
    {
      "name": "Estratégia de avaliação",
      "example": "Tarefas mudam ao longo da semana.",
      "topics": [
        {
          "title": "Representatividade",
          "concept": "Planeje medições que reflitam condições relevantes."
        },
        {
          "title": "Método",
          "concept": "Selecione referência técnica adequada e vigente."
        },
        {
          "title": "Competência",
          "concept": "Avaliação exige profissionais e instrumentos apropriados."
        }
      ]
    },
    {
      "name": "Ruído",
      "example": "Dados simulados apresentam níveis diferentes em tarefas distintas.",
      "topics": [
        {
          "title": "Decibel",
          "concept": "Escala logarítmica; não some níveis diretamente como valores lineares."
        },
        {
          "title": "Exposição",
          "concept": "Considere duração e método de avaliação aplicável."
        },
        {
          "title": "Controle",
          "concept": "Priorize redução na fonte e medidas coletivas conforme análise técnica."
        }
      ]
    },
    {
      "name": "Calor",
      "example": "Ambiente fictício apresenta variação térmica ao longo do dia.",
      "topics": [
        {
          "title": "Fatores",
          "concept": "Considere condições térmicas, atividade e vestimentas pertinentes."
        },
        {
          "title": "Método",
          "concept": "Utilize procedimento e índices aplicáveis para avaliação profissional."
        },
        {
          "title": "Limite",
          "concept": "Não determine tempo seguro de exposição a partir de exemplo didático."
        }
      ]
    },
    {
      "name": "Agentes químicos",
      "example": "Laboratório fictício possui produtos com propriedades distintas.",
      "topics": [
        {
          "title": "Reconhecimento",
          "concept": "Consulte identificação, FDS e processos associados."
        },
        {
          "title": "Amostragem",
          "concept": "Escolha método validado para agente e objetivo específicos."
        },
        {
          "title": "Comparação",
          "concept": "Utilize limite aplicável, unidade, período e avaliação competente."
        }
      ]
    },
    {
      "name": "Agentes biológicos",
      "example": "Atividade envolve materiais de origem diversa.",
      "topics": [
        {
          "title": "Fonte",
          "concept": "Avalie reservatório, vias e condições possíveis de exposição."
        },
        {
          "title": "Controle",
          "concept": "Considere medidas técnicas, organizacionais e higiene adequadas."
        },
        {
          "title": "Limite",
          "concept": "Não deduza risco clínico ou seleção de proteção sem avaliação específica."
        }
      ]
    },
    {
      "name": "Incerteza e qualidade",
      "example": "Dois resultados simulados diferem perto de critério.",
      "topics": [
        {
          "title": "Qualidade",
          "concept": "Confirme calibração, método, ambiente e dados brutos."
        },
        {
          "title": "Incerteza",
          "concept": "Considere limitações e variabilidade na interpretação."
        },
        {
          "title": "Registro",
          "concept": "Informe fonte, unidade, período e condições de avaliação."
        }
      ]
    },
    {
      "name": "Controle e verificação",
      "example": "Equipe implementa melhoria de fonte após avaliação profissional.",
      "topics": [
        {
          "title": "Hierarquia",
          "concept": "Priorize eliminar ou reduzir exposição por medidas técnicas e coletivas."
        },
        {
          "title": "Verificação",
          "concept": "Compare avaliações representativas antes e depois."
        },
        {
          "title": "Revisão",
          "concept": "Reavalie diante de alteração ou evidência de controle insuficiente."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Planeje avaliação hipotética sem medir exposição real.",
      "topics": [
        {
          "title": "Plano",
          "concept": "Registre agentes, atividades, dados requeridos e referências."
        },
        {
          "title": "Relatório",
          "concept": "Descreva método, limitações e responsabilidades."
        },
        {
          "title": "Limite",
          "concept": "Não autoriza trabalho, seleciona EPI ou determina exposição segura."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.gov.br/fundacentro/pt-br/centrais-de-conteudo/biblioteca/nhos"
    ]
  ]
},
  "qsms-073": {
  "title": "Ergonomia e Organização do Trabalho",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Equipe administrativa executa tarefas com demandas variadas.",
      "topics": [
        {
          "title": "Ergonomia",
          "concept": "Adequação do trabalho às características humanas, considerando sistema e contexto."
        },
        {
          "title": "Dimensões",
          "concept": "Integre fatores físicos, cognitivos e organizacionais."
        },
        {
          "title": "Requisito",
          "concept": "Consulte NR-17 vigente e demais critérios aplicáveis."
        }
      ]
    },
    {
      "name": "Análise da atividade",
      "example": "Procedimento descreve tarefa diferente da prática observada.",
      "topics": [
        {
          "title": "Tarefa",
          "concept": "Identifique trabalho prescrito, objetivo e meios previstos."
        },
        {
          "title": "Atividade",
          "concept": "Observe como trabalho é realizado e variabilidade real."
        },
        {
          "title": "Participação",
          "concept": "Ouça trabalhadores sem inferir diagnóstico ou culpabilidade."
        }
      ]
    },
    {
      "name": "Exigências físicas",
      "example": "Posto fictício exige repetição de movimentos e alcance variável.",
      "topics": [
        {
          "title": "Demanda",
          "concept": "Considere frequência, intensidade, duração e postura."
        },
        {
          "title": "Contexto",
          "concept": "Observe ferramentas, espaço, ritmo e pausas organizacionais."
        },
        {
          "title": "Avaliação",
          "concept": "Encaminhe situações complexas a profissional competente."
        }
      ]
    },
    {
      "name": "Organização do trabalho",
      "example": "Equipe precisa cumprir múltiplos prazos concorrentes.",
      "topics": [
        {
          "title": "Ritmo",
          "concept": "Avalie demanda, autonomia, recursos e variabilidade."
        },
        {
          "title": "Recuperação",
          "concept": "Considere organização de pausas conforme análise e requisitos."
        },
        {
          "title": "Coordenação",
          "concept": "Analise interfaces e interrupções que afetam trabalho."
        }
      ]
    },
    {
      "name": "Fatores cognitivos",
      "example": "Sistema exige alternância frequente entre telas.",
      "topics": [
        {
          "title": "Informação",
          "concept": "Avalie legibilidade e consistência de campos."
        },
        {
          "title": "Decisão",
          "concept": "Identifique carga de atenção e ambiguidades."
        },
        {
          "title": "Feedback",
          "concept": "Projete confirmação compreensível e redução de erros previsíveis."
        }
      ]
    },
    {
      "name": "Posto e ferramentas",
      "example": "Mesa fictícia tem ajuste limitado para usuários distintos.",
      "topics": [
        {
          "title": "Variabilidade",
          "concept": "Considere diversidade antropométrica e necessidades de adaptação."
        },
        {
          "title": "Ajuste",
          "concept": "Avalie compatibilidade entre posto, pessoa e tarefa."
        },
        {
          "title": "Limite",
          "concept": "Não prescreva ajustes clínicos ou universais sem avaliação individual."
        }
      ]
    },
    {
      "name": "Avaliação ergonômica",
      "example": "Equipe identifica queixas e dificuldades na execução.",
      "topics": [
        {
          "title": "Triagem",
          "concept": "Levante condições e evidências sem diagnosticar trabalhadores."
        },
        {
          "title": "Aprofundamento",
          "concept": "Defina análise especializada quando requerida."
        },
        {
          "title": "Documentação",
          "concept": "Registre método, participação, limitações e recomendações."
        }
      ]
    },
    {
      "name": "Intervenção",
      "example": "Novo fluxo pretende reduzir retrabalho e demanda simultânea.",
      "topics": [
        {
          "title": "Projeto",
          "concept": "Priorize alterações de sistema e organização do trabalho."
        },
        {
          "title": "Teste",
          "concept": "Avalie efeitos com participação dos trabalhadores."
        },
        {
          "title": "Risco novo",
          "concept": "Verifique impactos não pretendidos antes de expansão."
        }
      ]
    },
    {
      "name": "Monitoramento",
      "example": "Após mudança, equipe relata melhora em alguns aspectos.",
      "topics": [
        {
          "title": "Indicadores",
          "concept": "Combine percepção, observação e dados de processo."
        },
        {
          "title": "Comparação",
          "concept": "Considere mudanças de demanda e composição da equipe."
        },
        {
          "title": "Revisão",
          "concept": "Ajuste ação com evidência e validação pertinente."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Analise posto administrativo fictício de cadastro.",
      "topics": [
        {
          "title": "Diagnóstico",
          "concept": "Descreva atividade e demandas observáveis."
        },
        {
          "title": "Proposta",
          "concept": "Apresente melhorias e critérios de verificação."
        },
        {
          "title": "Limite",
          "concept": "Não substitui avaliação ergonômica ou orientação clínica profissional."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/arquivos/normas-regulamentadoras/nr-17.pdf/@@download/file"
    ]
  ]
},
  "qsms-074": {
  "title": "Gestão de EPIs e EPCs",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Setor fictício revisa sua estratégia de proteção.",
      "topics": [
        {
          "title": "EPI",
          "concept": "Recurso de proteção individual selecionado para risco específico conforme requisitos."
        },
        {
          "title": "EPC",
          "concept": "Medida de proteção coletiva que atua sobre fontes ou exposição de pessoas."
        },
        {
          "title": "Hierarquia",
          "concept": "Priorize eliminação e medidas coletivas conforme avaliação e normas aplicáveis."
        }
      ]
    },
    {
      "name": "Seleção",
      "example": "Atividades fictícias apresentam exposições diferentes.",
      "topics": [
        {
          "title": "Risco",
          "concept": "Identifique perigos, condições e requisitos por avaliação profissional."
        },
        {
          "title": "Adequação",
          "concept": "Considere proteção, compatibilidade, usuário e ambiente."
        },
        {
          "title": "Validação",
          "concept": "Utilize especificações e aprovações exigidas, não indicação genérica."
        }
      ]
    },
    {
      "name": "Documentação",
      "example": "Cadastro possui equipamentos de modelos diferentes.",
      "topics": [
        {
          "title": "Identificação",
          "concept": "Registre modelo e demais dados necessários à rastreabilidade."
        },
        {
          "title": "CA",
          "concept": "Verifique certificação aplicável na fonte oficial e critérios de validade."
        },
        {
          "title": "Requisito",
          "concept": "Consulte instruções do fabricante e normas vigentes."
        }
      ]
    },
    {
      "name": "Entrega",
      "example": "Empregados recebem itens de proteção conforme função.",
      "topics": [
        {
          "title": "Registro",
          "concept": "Documente fornecimento e identificação conforme regras da organização e legislação."
        },
        {
          "title": "Orientação",
          "concept": "Assegure compreensão de uso, limites e cuidados."
        },
        {
          "title": "Substituição",
          "concept": "Encaminhe dano ou inadequação ao responsável conforme procedimento."
        }
      ]
    },
    {
      "name": "Uso e conservação",
      "example": "Item fictício apresenta desgaste visível.",
      "topics": [
        {
          "title": "Inspeção",
          "concept": "Compare condição com critérios do fabricante e procedimento aprovado."
        },
        {
          "title": "Higiene",
          "concept": "Observe método apropriado sem improvisar produtos incompatíveis."
        },
        {
          "title": "Segregação",
          "concept": "Retire de uso item considerado inadequado segundo fluxo autorizado."
        }
      ]
    },
    {
      "name": "Compatibilidade",
      "example": "Tarefa pode exigir diferentes tipos de proteção.",
      "topics": [
        {
          "title": "Interação",
          "concept": "Avalie se uso conjunto compromete ajuste ou desempenho."
        },
        {
          "title": "Limites",
          "concept": "Não presuma que equipamentos são compatíveis apenas por certificação isolada."
        },
        {
          "title": "Competência",
          "concept": "Obtenha avaliação técnica e verificação requerida."
        }
      ]
    },
    {
      "name": "Proteção coletiva",
      "example": "Ambiente fictício depende de barreira de isolamento.",
      "topics": [
        {
          "title": "Função",
          "concept": "Defina como medida coletiva reduz exposição."
        },
        {
          "title": "Disponibilidade",
          "concept": "Verifique condição e desempenho conforme projeto e procedimento."
        },
        {
          "title": "Falha",
          "concept": "Comunique indisponibilidade e trate conforme análise competente."
        }
      ]
    },
    {
      "name": "Matriz e estoques",
      "example": "Cadastro possui itens por função e movimentação de estoque.",
      "topics": [
        {
          "title": "Matriz",
          "concept": "Vincule proteção à avaliação de risco e requisitos aplicáveis."
        },
        {
          "title": "Rastreabilidade",
          "concept": "Controle produto, entrega, validade pertinente e reposição."
        },
        {
          "title": "Mudança",
          "concept": "Reavalie quando tarefa, exposição ou equipamento mudar."
        }
      ]
    },
    {
      "name": "Auditoria",
      "example": "Amostra de registros mostra itens sem evidência de orientação.",
      "topics": [
        {
          "title": "Evidência",
          "concept": "Compare entrega, adequação e compreensão com requisitos reais."
        },
        {
          "title": "Eficácia",
          "concept": "Observe proteção em contexto autorizado e avalie lacunas."
        },
        {
          "title": "Ação",
          "concept": "Trate causas do desvio sem transferir toda responsabilidade ao usuário."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Modelar matriz fictícia de controle de EPI/EPC.",
      "topics": [
        {
          "title": "Cadastro",
          "concept": "Defina campos e critérios documentais sem selecionar proteção para risco real."
        },
        {
          "title": "Fluxo",
          "concept": "Simule entrega, verificação, retirada e reposição."
        },
        {
          "title": "Limite",
          "concept": "Não substitui seleção por profissional competente nem capacitação obrigatória."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras-vigentes/norma-regulamentadora-no-6-nr-6"
    ]
  ]
},
  "qsms-075": {
  "title": "Segurança de Processos – Fundamentos",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Simulação abstrata de perda de controle de um processo industrial.",
      "topics": [
        {
          "title": "Segurança de processos",
          "concept": "Gerencia riscos de eventos decorrentes de perda de controle de processos perigosos."
        },
        {
          "title": "Distinção",
          "concept": "Indicadores de SST pessoal não demonstram sozinhos integridade de processo."
        },
        {
          "title": "Escopo",
          "concept": "Identifique instalações, operações e requisitos aplicáveis."
        }
      ]
    },
    {
      "name": "Informações de processo",
      "example": "Documentos fictícios apresentam versões divergentes.",
      "topics": [
        {
          "title": "Informação",
          "concept": "Controle dados de processo, projeto e equipamentos pertinentes."
        },
        {
          "title": "Qualidade",
          "concept": "Verifique consistência, validade e disponibilidade."
        },
        {
          "title": "Autoridade",
          "concept": "Alterações técnicas exigem avaliação e aprovação competentes."
        }
      ]
    },
    {
      "name": "Identificação de perigos",
      "example": "Equipe realiza discussão acadêmica de cenário abstrato.",
      "topics": [
        {
          "title": "Cenário",
          "concept": "Identifique ameaça, perda de controle e consequência possível."
        },
        {
          "title": "Método",
          "concept": "Selecione técnica conforme risco, objetivo e requisito aplicável."
        },
        {
          "title": "Limite",
          "concept": "Não trate exercício como estudo operacional."
        }
      ]
    },
    {
      "name": "Barreiras",
      "example": "Modelo fictício contém controles preventivos e mitigadores.",
      "topics": [
        {
          "title": "Função",
          "concept": "Diferencie prevenir evento de reduzir consequência."
        },
        {
          "title": "Desempenho",
          "concept": "Estabeleça evidências verificáveis conforme análise e projeto."
        },
        {
          "title": "Dependência",
          "concept": "Considere causas comuns que comprometam controles."
        }
      ]
    },
    {
      "name": "Gestão de mudanças",
      "example": "Proposta altera interface de processo simulada.",
      "topics": [
        {
          "title": "Avaliação",
          "concept": "Identifique impactos antes da implementação."
        },
        {
          "title": "Controle",
          "concept": "Atualize informações, procedimentos e treinamento conforme processo aprovado."
        },
        {
          "title": "Liberação",
          "concept": "Obtenha autorização competente; estudo não constitui aprovação."
        }
      ]
    },
    {
      "name": "Integridade mecânica",
      "example": "Registro de equipamento fictício apresenta inspeção atrasada.",
      "topics": [
        {
          "title": "Base",
          "concept": "Considere função, mecanismos de degradação e requisitos aplicáveis."
        },
        {
          "title": "Evidência",
          "concept": "Acompanhe inspeção, manutenção e testes autorizados."
        },
        {
          "title": "Desvio",
          "concept": "Encaminhe condição a decisão técnica conforme procedimento local."
        }
      ]
    },
    {
      "name": "Competência e operação",
      "example": "Equipe nova revisa documentos de um processo.",
      "topics": [
        {
          "title": "Treinamento",
          "concept": "Vincule competência à função e riscos pertinentes."
        },
        {
          "title": "Procedimentos",
          "concept": "Controle versões, limites e condições de aplicação autorizadas."
        },
        {
          "title": "Verificação",
          "concept": "Avalie capacidade antes de liberação por responsável."
        }
      ]
    },
    {
      "name": "Eventos e aprendizagem",
      "example": "Desvio fictício não gerou consequência final.",
      "topics": [
        {
          "title": "Notificação",
          "concept": "Registre perda de controle e precursores conforme critérios."
        },
        {
          "title": "Investigação",
          "concept": "Analise causas, condições e barreiras."
        },
        {
          "title": "Ação",
          "concept": "Verifique efeito de melhorias e compartilhe lições apropriadas."
        }
      ]
    },
    {
      "name": "Indicadores e governança",
      "example": "Relatório acompanha controles e eventos.",
      "topics": [
        {
          "title": "Antecedentes",
          "concept": "Avalie estado e desempenho de barreiras conforme critérios definidos."
        },
        {
          "title": "Resultados",
          "concept": "Use definições confiáveis de ocorrências e exposição."
        },
        {
          "title": "Decisão",
          "concept": "Não utilize ausência de incidentes como prova isolada de segurança."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Crie estudo abstrato sobre governança de processo fictício.",
      "topics": [
        {
          "title": "Modelo",
          "concept": "Relacione contexto, informação, riscos e barreiras."
        },
        {
          "title": "Plano",
          "concept": "Defina responsabilidades de acompanhamento e evidências."
        },
        {
          "title": "Limite",
          "concept": "Material introdutório não habilita decisões operacionais ou de engenharia."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.osha.gov/process-safety-management"
    ]
  ]
},
  "qsms-076": {
  "title": "Integridade de Ativos e Inspeção Baseada em Risco",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Ativos fictícios possuem funções e criticidades distintas.",
      "topics": [
        {
          "title": "Integridade",
          "concept": "Capacidade de manter função conforme condições e requisitos aplicáveis."
        },
        {
          "title": "RBI",
          "concept": "Abordagem para planejar inspeção considerando risco."
        },
        {
          "title": "Limite",
          "concept": "Decisões reais exigem dados, normas aplicáveis e especialistas."
        }
      ]
    },
    {
      "name": "Inventário",
      "example": "Cadastro contém três equipamentos abstratos e registros incompletos.",
      "topics": [
        {
          "title": "Identificação",
          "concept": "Registre função, local e identificação rastreável."
        },
        {
          "title": "Informação",
          "concept": "Reúna projeto, operação, intervenções e histórico pertinentes."
        },
        {
          "title": "Lacunas",
          "concept": "Declare informações ausentes e necessidade de verificação."
        }
      ]
    },
    {
      "name": "Mecanismos de degradação",
      "example": "Equipamento fictício sofre alteração de condições de serviço.",
      "topics": [
        {
          "title": "Mecanismo",
          "concept": "Processo físico ou químico que pode deteriorar capacidade."
        },
        {
          "title": "Evidência",
          "concept": "Relacione hipótese a material, condições e histórico."
        },
        {
          "title": "Avaliação",
          "concept": "Exija análise técnica competente, sem assumir taxa genérica."
        }
      ]
    },
    {
      "name": "Probabilidade de falha",
      "example": "Dois ativos fictícios apresentam condições diferentes.",
      "topics": [
        {
          "title": "Fatores",
          "concept": "Considere degradação, evidências e incerteza."
        },
        {
          "title": "Método",
          "concept": "Use metodologia aprovada e hipóteses rastreáveis."
        },
        {
          "title": "Limite",
          "concept": "Não invente probabilidade para justificar intervalo real."
        }
      ]
    },
    {
      "name": "Consequência de falha",
      "example": "Ativo abstrato tem interfaces com outros processos.",
      "topics": [
        {
          "title": "Conseqüência",
          "concept": "Avalie efeitos plausíveis sobre pessoas, ambiente e operação."
        },
        {
          "title": "Escopo",
          "concept": "Defina fronteira e condições relevantes."
        },
        {
          "title": "Incerteza",
          "concept": "Encaminhe magnitude desconhecida para avaliação especializada."
        }
      ]
    },
    {
      "name": "Priorização baseada em risco",
      "example": "Comitê classifica ativos simulados por critérios fictícios.",
      "topics": [
        {
          "title": "Risco",
          "concept": "Relacione probabilidade e consequência segundo metodologia."
        },
        {
          "title": "Comparação",
          "concept": "Considere qualidade dos dados e sensibilidade da classificação."
        },
        {
          "title": "Critério",
          "concept": "Não utilize matriz didática para prorrogar inspeção real."
        }
      ]
    },
    {
      "name": "Métodos de inspeção",
      "example": "Equipe avalia opções de detecção em estudo conceitual.",
      "topics": [
        {
          "title": "Capacidade",
          "concept": "Método deve responder ao mecanismo e tipo de indicação esperado."
        },
        {
          "title": "Limitação",
          "concept": "Considere cobertura, sensibilidade e condições de aplicação."
        },
        {
          "title": "Qualificação",
          "concept": "Requer procedimento aprovado, instrumentos e pessoal competente."
        }
      ]
    },
    {
      "name": "Plano de inspeção",
      "example": "Ativo fictício possui data de revisão e dados incompletos.",
      "topics": [
        {
          "title": "Escopo",
          "concept": "Defina finalidade, elementos a avaliar e requisitos aplicáveis."
        },
        {
          "title": "Intervalo",
          "concept": "Somente decisão técnica fundamentada e autorizada define periodicidade real."
        },
        {
          "title": "Registro",
          "concept": "Documente evidências, limitações e encaminhamentos."
        }
      ]
    },
    {
      "name": "Reavaliação",
      "example": "Mudança de serviço altera hipóteses do estudo.",
      "topics": [
        {
          "title": "Gatilho",
          "concept": "Revise após mudanças, resultados inesperados e condições previstas."
        },
        {
          "title": "Condição",
          "concept": "Encaminhe desvios de integridade conforme procedimento autorizado."
        },
        {
          "title": "Histórico",
          "concept": "Preserve decisões anteriores, dados e atualizações."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Simule cadastro de criticidade de três ativos abstratos.",
      "topics": [
        {
          "title": "Matriz",
          "concept": "Documente critérios fictícios e evidências necessárias."
        },
        {
          "title": "Plano",
          "concept": "Liste perguntas para especialistas e controle documental."
        },
        {
          "title": "Limite",
          "concept": "Não autoriza operação, prorrogação de inspeção ou decisão de engenharia."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.hse.gov.uk/comah/sragtech/techmeasndt.htm"
    ]
  ]
}
,
  "qsms-077": {
  "title": "Gestão de Aspectos e Impactos Ambientais",
  "hours": 8,
  "modules": [
    {
      "name": "Conceitos",
      "example": "Escritório utiliza papel e energia.",
      "topics": [
        {
          "title": "Aspecto",
          "concept": "Elemento da atividade que interage ou pode interagir com ambiente."
        },
        {
          "title": "Impacto",
          "concept": "Alteração ambiental associada a aspecto, benéfica ou adversa."
        },
        {
          "title": "Escopo",
          "concept": "Delimite atividades, produtos e serviços."
        }
      ]
    },
    {
      "name": "Inventário",
      "example": "Mapeamento inclui compras, uso e descarte.",
      "topics": [
        {
          "title": "Entradas",
          "concept": "Identifique recursos, energia e materiais."
        },
        {
          "title": "Saídas",
          "concept": "Identifique emissões, resíduos e outras interações."
        },
        {
          "title": "Interface",
          "concept": "Considere etapas controladas ou influenciáveis."
        }
      ]
    },
    {
      "name": "Condições",
      "example": "Atividade possui rotinas e situações não usuais.",
      "topics": [
        {
          "title": "Normal",
          "concept": "Avalie condições típicas."
        },
        {
          "title": "Anormal",
          "concept": "Considere variações e desvios previsíveis."
        },
        {
          "title": "Emergência",
          "concept": "Inclua cenários plausíveis conforme análise competente."
        }
      ]
    },
    {
      "name": "Ciclo de vida",
      "example": "Compra de embalagem afeta uso e destinação.",
      "topics": [
        {
          "title": "Aquisição",
          "concept": "Avalie possibilidade de influenciar especificação."
        },
        {
          "title": "Uso",
          "concept": "Considere consumo e desempenho."
        },
        {
          "title": "Destino",
          "concept": "Examine reutilização, recuperação ou descarte conforme requisitos."
        }
      ]
    },
    {
      "name": "Significância",
      "example": "Aspectos apresentam características distintas.",
      "topics": [
        {
          "title": "Critério",
          "concept": "Defina metodologia consistente com contexto e requisitos."
        },
        {
          "title": "Magnitude",
          "concept": "Considere extensão, duração e receptores afetados."
        },
        {
          "title": "Incerteza",
          "concept": "Documente dados faltantes, sem inventar classificação."
        }
      ]
    },
    {
      "name": "Controle",
      "example": "Consumo de material aumentou após mudança.",
      "topics": [
        {
          "title": "Prevenção",
          "concept": "Reduza impacto na origem quando viável."
        },
        {
          "title": "Controle",
          "concept": "Defina requisitos operacionais e responsabilidades."
        },
        {
          "title": "Verificação",
          "concept": "Observe condições e resultado das medidas."
        }
      ]
    },
    {
      "name": "Obrigações",
      "example": "Contrato inclui metas ambientais fictícias.",
      "topics": [
        {
          "title": "Fonte",
          "concept": "Identifique obrigações aplicáveis e versões oficiais."
        },
        {
          "title": "Vínculo",
          "concept": "Relacione requisitos a aspectos específicos."
        },
        {
          "title": "Reavaliação",
          "concept": "Acompanhe alterações e responsabilidades."
        }
      ]
    },
    {
      "name": "Objetivos",
      "example": "Organização deseja reduzir desperdício.",
      "topics": [
        {
          "title": "Linha de base",
          "concept": "Defina referência e unidade comparável."
        },
        {
          "title": "Meta",
          "concept": "Estabeleça resultado mensurável e recursos."
        },
        {
          "title": "Plano",
          "concept": "Vincule responsáveis e prazo a verificação."
        }
      ]
    },
    {
      "name": "Monitoramento",
      "example": "Dados de resíduos e energia são mensais.",
      "topics": [
        {
          "title": "Indicador",
          "concept": "Escolha medida relevante a aspecto significativo."
        },
        {
          "title": "Normalização",
          "concept": "Considere volume de atividade e períodos."
        },
        {
          "title": "Revisão",
          "concept": "Avalie tendências e eficácia de controles."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Modele matriz fictícia de aspectos e impactos.",
      "topics": [
        {
          "title": "Matriz",
          "concept": "Registre atividades, condições, critérios e impactos."
        },
        {
          "title": "Plano",
          "concept": "Identifique controles e evidências."
        },
        {
          "title": "Limite",
          "concept": "Avaliação real exige contexto, requisitos vigentes e competência."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://committee.iso.org/cms/live/live/en/sites/isoorg/home/insights-news/resources/iso-14001-explained.html"
    ]
  ]
},
  "qsms-078": {
  "title": "Gestão de Resíduos Sólidos",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Unidade fictícia gera papel e embalagens.",
      "topics": [
        {
          "title": "Resíduo",
          "concept": "Material descartado com destinação a avaliar conforme legislação."
        },
        {
          "title": "Rejeito",
          "concept": "Parcela sem alternativa viável de tratamento ou recuperação segundo critérios aplicáveis."
        },
        {
          "title": "Hierarquia",
          "concept": "Priorize evitar geração e reduzir, conforme requisitos vigentes."
        }
      ]
    },
    {
      "name": "Inventário",
      "example": "Três setores geram materiais distintos.",
      "topics": [
        {
          "title": "Origem",
          "concept": "Identifique atividade geradora."
        },
        {
          "title": "Quantidade",
          "concept": "Registre massa ou volume com unidade consistente."
        },
        {
          "title": "Características",
          "concept": "Identifique composição, condição e informação técnica."
        }
      ]
    },
    {
      "name": "Classificação",
      "example": "Recipientes apresentam conteúdo de origem desconhecida.",
      "topics": [
        {
          "title": "Identificação",
          "concept": "Não classifique apenas pela aparência."
        },
        {
          "title": "Critério",
          "concept": "Consulte normas e requisitos aplicáveis com especialista."
        },
        {
          "title": "Incerteza",
          "concept": "Segregue e encaminhe material desconhecido segundo procedimento."
        }
      ]
    },
    {
      "name": "Segregação",
      "example": "Papel limpo e outros resíduos chegam ao mesmo ponto.",
      "topics": [
        {
          "title": "Compatibilidade",
          "concept": "Evite misturas que comprometem segurança ou recuperação."
        },
        {
          "title": "Identificação",
          "concept": "Use recipientes e identificação adequados ao controle local."
        },
        {
          "title": "Treinamento",
          "concept": "Verifique compreensão dos fluxos existentes."
        }
      ]
    },
    {
      "name": "Armazenamento",
      "example": "Área fictícia possui registros de entrada e saída.",
      "topics": [
        {
          "title": "Controle",
          "concept": "Considere condições e requisitos específicos por classe."
        },
        {
          "title": "Rastreabilidade",
          "concept": "Vincule lote, origem, quantidade e período."
        },
        {
          "title": "Inspeção",
          "concept": "Registre desvios e encaminhe ação competente."
        }
      ]
    },
    {
      "name": "Transporte",
      "example": "Fornecedor retira material para destinação.",
      "topics": [
        {
          "title": "Habilitação",
          "concept": "Confirme requisitos e autorizações aplicáveis."
        },
        {
          "title": "Documento",
          "concept": "Verifique registros de transferência exigidos."
        },
        {
          "title": "Destino",
          "concept": "Confira recebedor e compatibilidade com tipo de resíduo."
        }
      ]
    },
    {
      "name": "Destinação",
      "example": "Organização pretende aumentar recuperação de materiais.",
      "topics": [
        {
          "title": "Alternativas",
          "concept": "Avalie redução, reutilização, reciclagem e tratamento viáveis."
        },
        {
          "title": "Evidência",
          "concept": "Obtenha comprovação idônea do recebimento e destino."
        },
        {
          "title": "Limite",
          "concept": "Não confunda promessa de reciclagem com comprovação."
        }
      ]
    },
    {
      "name": "Logística reversa",
      "example": "Compra fictícia inclui itens sujeitos a devolução.",
      "topics": [
        {
          "title": "Aplicabilidade",
          "concept": "Identifique sistemas e requisitos pertinentes ao produto."
        },
        {
          "title": "Responsabilidade",
          "concept": "Registre papéis das partes conforme fonte aplicável."
        },
        {
          "title": "Controle",
          "concept": "Preserve evidência de devolução ou encaminhamento."
        }
      ]
    },
    {
      "name": "Indicadores",
      "example": "Produção aumentou e resíduos totais também.",
      "topics": [
        {
          "title": "Intensidade",
          "concept": "Compare resíduos por unidade de atividade pertinente."
        },
        {
          "title": "Recuperação",
          "concept": "Defina cálculo e documentação de destino."
        },
        {
          "title": "Tendência",
          "concept": "Separe classes e origens ao analisar resultado."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Crie inventário e fluxo fictícios de resíduos.",
      "topics": [
        {
          "title": "Cadastro",
          "concept": "Registre tipo, origem, quantidade e critérios."
        },
        {
          "title": "Fluxo",
          "concept": "Relacione segregação, transferência e evidências."
        },
        {
          "title": "Limite",
          "concept": "Não substitui plano legal, classificação ou autorização real."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.sinir.gov.br/informacoes/sobre/"
    ]
  ]
},
  "qsms-079": {
  "title": "Gestão de Produtos Químicos e FDS",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Empresa fictícia possui produtos com fichas distintas.",
      "topics": [
        {
          "title": "Perigo",
          "concept": "Propriedade com potencial de causar dano."
        },
        {
          "title": "Risco",
          "concept": "Relaciona perigo a condições de exposição e controles."
        },
        {
          "title": "Identificação",
          "concept": "Consulte produto e documentação legítima."
        }
      ]
    },
    {
      "name": "Inventário",
      "example": "Três setores armazenam materiais identificados.",
      "topics": [
        {
          "title": "Cadastro",
          "concept": "Registre produto, fornecedor, uso e local autorizado."
        },
        {
          "title": "Versão",
          "concept": "Controle revisão da FDS aplicável."
        },
        {
          "title": "Mudança",
          "concept": "Reavalie antes de introduzir novo produto."
        }
      ]
    },
    {
      "name": "FDS",
      "example": "Equipe recebe ficha técnica de segurança.",
      "topics": [
        {
          "title": "Finalidade",
          "concept": "FDS comunica perigos, precauções e dados relevantes à gestão segura."
        },
        {
          "title": "Seções",
          "concept": "Localize informações de identificação, perigos e controles na ficha vigente."
        },
        {
          "title": "Limite",
          "concept": "FDS não substitui análise de risco específica."
        }
      ]
    },
    {
      "name": "Rotulagem",
      "example": "Recipiente fictício apresenta identificação incompleta.",
      "topics": [
        {
          "title": "Identidade",
          "concept": "Verifique correspondência com produto e documentação."
        },
        {
          "title": "Comunicação",
          "concept": "Considere elementos de perigo exigidos conforme classificação aplicável."
        },
        {
          "title": "Incerteza",
          "concept": "Encaminhe recipiente desconhecido segundo procedimento autorizado."
        }
      ]
    },
    {
      "name": "Exposição",
      "example": "Tarefas fictícias têm condições de uso diferentes.",
      "topics": [
        {
          "title": "Vias",
          "concept": "Considere inalação, contato e outras vias pertinentes."
        },
        {
          "title": "Avaliação",
          "concept": "Encaminhe identificação e medição a profissional competente."
        },
        {
          "title": "Controles",
          "concept": "Priorize redução de exposição na origem conforme análise."
        }
      ]
    },
    {
      "name": "Compatibilidade",
      "example": "Produtos possuem propriedades distintas.",
      "topics": [
        {
          "title": "Segregação",
          "concept": "Avalie incompatibilidades com documentação e especialista."
        },
        {
          "title": "Armazenamento",
          "concept": "Utilize requisitos do produto, projeto e regras aplicáveis."
        },
        {
          "title": "Limite",
          "concept": "Não presuma compatibilidade com base em nome ou embalagem."
        }
      ]
    },
    {
      "name": "Proteção",
      "example": "Equipe consulta FDS antes de planejamento fictício.",
      "topics": [
        {
          "title": "Medidas",
          "concept": "Avalie controles coletivos e organizacionais antes de proteção individual."
        },
        {
          "title": "Seleção",
          "concept": "Requer análise de risco e especificações adequadas."
        },
        {
          "title": "Verificação",
          "concept": "Confirme evidências exigidas antes do uso real."
        }
      ]
    },
    {
      "name": "Emergências",
      "example": "Exercício de mesa simula condição inesperada.",
      "topics": [
        {
          "title": "Informação",
          "concept": "Localize orientações e canais oficiais do plano vigente."
        },
        {
          "title": "Resposta",
          "concept": "Acione equipe competente segundo procedimento local."
        },
        {
          "title": "Limite",
          "concept": "Não improvise neutralização, limpeza ou primeiros socorros."
        }
      ]
    },
    {
      "name": "Treinamento",
      "example": "Dois usuários interpretam rótulo de forma distinta.",
      "topics": [
        {
          "title": "Compreensão",
          "concept": "Verifique entendimento da identificação e limites de atuação."
        },
        {
          "title": "Acesso",
          "concept": "Disponibilize documentação pertinente em linguagem acessível."
        },
        {
          "title": "Revisão",
          "concept": "Atualize após mudanças de produtos e procedimentos."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Monte cadastro fictício e checklist de revisão de FDS.",
      "topics": [
        {
          "title": "Cadastro",
          "concept": "Inclua identificação, fonte, revisão e pendências."
        },
        {
          "title": "Análise",
          "concept": "Relacione informações necessárias à avaliação profissional."
        },
        {
          "title": "Limite",
          "concept": "Não autoriza armazenamento, mistura, uso ou resposta real."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.gov.br/trabalho-e-emprego/pt-br/assuntos/inspecao-do-trabalho/seguranca-e-saude-no-trabalho/sst-portarias/2022/portaria-mtp-n-o-2-770-nova-nr-26.pdf/@@download/file"
    ]
  ]
},
  "qsms-080": {
  "title": "Gestão de Efluentes e Recursos Hídricos",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Unidade fictícia utiliza água em atividades administrativas.",
      "topics": [
        {
          "title": "Recurso",
          "concept": "Água possui usos concorrentes e disponibilidade variável."
        },
        {
          "title": "Efluente",
          "concept": "Corrente de saída cuja composição e destino exigem avaliação."
        },
        {
          "title": "Escopo",
          "concept": "Identifique fontes, usos, retornos e limites do sistema."
        }
      ]
    },
    {
      "name": "Balanço hídrico",
      "example": "Unidade recebe 100 m³ e registra saídas de 75 m³.",
      "topics": [
        {
          "title": "Entrada",
          "concept": "Registre origem e volume no período."
        },
        {
          "title": "Saída",
          "concept": "Identifique descargas, consumo e variação de armazenamento."
        },
        {
          "title": "Balanço",
          "concept": "Investigue diferença de 25 m³ sem presumir perda ou vazamento."
        }
      ]
    },
    {
      "name": "Captação",
      "example": "Projeto avalia fonte de abastecimento.",
      "topics": [
        {
          "title": "Origem",
          "concept": "Diferencie fornecimento contratado e captação própria."
        },
        {
          "title": "Requisito",
          "concept": "Consulte autoridade competente sobre autorizações pertinentes."
        },
        {
          "title": "Medição",
          "concept": "Defina pontos de registro e verificação."
        }
      ]
    },
    {
      "name": "Caracterização de efluentes",
      "example": "Correntes fictícias possuem origens distintas.",
      "topics": [
        {
          "title": "Parâmetro",
          "concept": "Selecione características relevantes com especialista."
        },
        {
          "title": "Amostragem",
          "concept": "Use método e frequência aprovados para finalidade."
        },
        {
          "title": "Limite",
          "concept": "Não determine conformidade com base em amostra inadequada."
        }
      ]
    },
    {
      "name": "Tratamento",
      "example": "Equipe avalia opções conceituais para correntes distintas.",
      "topics": [
        {
          "title": "Função",
          "concept": "Tratamento visa atingir qualidade requerida para destino."
        },
        {
          "title": "Seleção",
          "concept": "Depende de composição, vazão, projeto e requisitos."
        },
        {
          "title": "Operação",
          "concept": "Exige procedimento e competência; não use aula como instrução de operação."
        }
      ]
    },
    {
      "name": "Descarga e reúso",
      "example": "Unidade discute alternativas de aproveitamento.",
      "topics": [
        {
          "title": "Destino",
          "concept": "Identifique receptor e requisitos efetivamente aplicáveis."
        },
        {
          "title": "Reúso",
          "concept": "Avalie adequação à finalidade e restrições de qualidade."
        },
        {
          "title": "Autorização",
          "concept": "Não presuma permissão a partir de benefício ambiental."
        }
      ]
    },
    {
      "name": "Controle de rotina",
      "example": "Relatório apresenta parâmetros sem unidade.",
      "topics": [
        {
          "title": "Registro",
          "concept": "Informe data, amostra, método, valor e unidade."
        },
        {
          "title": "Qualidade",
          "concept": "Verifique laboratório e dados conforme critérios."
        },
        {
          "title": "Desvio",
          "concept": "Encaminhe resultado fora do critério a responsável competente."
        }
      ]
    },
    {
      "name": "Prevenção",
      "example": "Consumo de água aumentou após mudança.",
      "topics": [
        {
          "title": "Eficiência",
          "concept": "Identifique usos e oportunidades com dados."
        },
        {
          "title": "Segregação",
          "concept": "Avalie separação de correntes para evitar complicações."
        },
        {
          "title": "Mudança",
          "concept": "Analise impactos antes de modificar instalações."
        }
      ]
    },
    {
      "name": "Indicadores",
      "example": "Consumo mensal varia com número de usuários.",
      "topics": [
        {
          "title": "Intensidade",
          "concept": "Normalize por população ou atividade justificável."
        },
        {
          "title": "Tendência",
          "concept": "Compare períodos equivalentes."
        },
        {
          "title": "Eficácia",
          "concept": "Avalie economia junto à qualidade e conformidade."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Elabore balanço hídrico fictício e plano de monitoramento.",
      "topics": [
        {
          "title": "Balanço",
          "concept": "Demonstre entradas, saídas e lacunas."
        },
        {
          "title": "Plano",
          "concept": "Defina fontes, parâmetros a avaliar e responsáveis."
        },
        {
          "title": "Limite",
          "concept": "Não constitui outorga, licença, projeto ou autorização de descarga."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.gov.br/ana/pt-br/todos-os-documentos-do-portal/documentos-sre/manual-de-outorga.pdf/@@download/file"
    ]
  ]
},
  "qsms-081": {
  "title": "Emissões Atmosféricas e Inventário de GEE",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Organização fictícia quer conhecer emissões de suas atividades.",
      "topics": [
        {
          "title": "Emissão",
          "concept": "Liberação de substância ao ambiente conforme contexto."
        },
        {
          "title": "GEE",
          "concept": "Gases associados ao efeito estufa, com equivalência definida por método."
        },
        {
          "title": "Inventário",
          "concept": "Quantificação organizada em período e fronteira definidos."
        }
      ]
    },
    {
      "name": "Limites",
      "example": "Empresa tem filiais, contratos e operações distintas.",
      "topics": [
        {
          "title": "Organizacional",
          "concept": "Defina método de consolidação pertinente."
        },
        {
          "title": "Operacional",
          "concept": "Identifique fontes dentro das fronteiras."
        },
        {
          "title": "Período",
          "concept": "Estabeleça ano de referência e regras de inclusão."
        }
      ]
    },
    {
      "name": "Escopo 1",
      "example": "Veículo próprio e equipamento hipotético consomem combustível.",
      "topics": [
        {
          "title": "Direta",
          "concept": "Emissões de fontes controladas conforme abordagem selecionada."
        },
        {
          "title": "Dados",
          "concept": "Registre consumo e tipo de combustível."
        },
        {
          "title": "Fator",
          "concept": "Use fonte, unidade e vigência adequadas."
        }
      ]
    },
    {
      "name": "Escopo 2",
      "example": "Escritório compra eletricidade.",
      "topics": [
        {
          "title": "Indireta",
          "concept": "Emissões associadas à energia adquirida nas condições do padrão."
        },
        {
          "title": "Dados",
          "concept": "Utilize consumo documentado em unidade consistente."
        },
        {
          "title": "Método",
          "concept": "Declare abordagem e fatores relevantes."
        }
      ]
    },
    {
      "name": "Escopo 3",
      "example": "Fornecedores e transporte contratado integram cadeia de valor.",
      "topics": [
        {
          "title": "Categorias",
          "concept": "Identifique fontes indiretas fora dos escopos 1 e 2."
        },
        {
          "title": "Relevância",
          "concept": "Priorize dados conforme critérios do padrão."
        },
        {
          "title": "Limite",
          "concept": "Evite dupla contagem dentro do inventário."
        }
      ]
    },
    {
      "name": "Quantificação",
      "example": "Exercício usa 100 unidades e fator fictício 2 kg CO₂e/unidade.",
      "topics": [
        {
          "title": "Cálculo",
          "concept": "100 × 2 resulta em 200 kg CO₂e no exercício."
        },
        {
          "title": "Conversão",
          "concept": "200 kg equivalem a 0,2 tonelada."
        },
        {
          "title": "Fator",
          "concept": "Valor é didático e não deve ser usado em inventário real."
        }
      ]
    },
    {
      "name": "Emissões atmosféricas",
      "example": "Fonte industrial abstrata emite poluentes monitorados.",
      "topics": [
        {
          "title": "Distinção",
          "concept": "Poluentes locais e GEE têm indicadores e requisitos diferentes."
        },
        {
          "title": "Medição",
          "concept": "Use método apropriado e autoridade competente."
        },
        {
          "title": "Conformidade",
          "concept": "Compare com critérios específicos efetivamente aplicáveis."
        }
      ]
    },
    {
      "name": "Qualidade de dados",
      "example": "Duas estimativas têm fontes e precisão diferentes.",
      "topics": [
        {
          "title": "Hierarquia",
          "concept": "Priorize dados representativos e documentados."
        },
        {
          "title": "Incerteza",
          "concept": "Declare fatores, hipóteses e lacunas."
        },
        {
          "title": "Verificação",
          "concept": "Faça reconciliação e revisão independente quando exigida."
        }
      ]
    },
    {
      "name": "Metas e redução",
      "example": "Organização pretende reduzir emissão por unidade produzida.",
      "topics": [
        {
          "title": "Linha de base",
          "concept": "Defina ano e critérios de recálculo."
        },
        {
          "title": "Meta",
          "concept": "Diferencie valor absoluto de intensidade."
        },
        {
          "title": "Eficácia",
          "concept": "Verifique redução real, evitando atribuições sem evidência."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Monte inventário fictício com três fontes.",
      "topics": [
        {
          "title": "Planilha",
          "concept": "Registre fronteira, atividade, fator, fonte e cálculo."
        },
        {
          "title": "Relatório",
          "concept": "Distinga emissões diretas e indiretas."
        },
        {
          "title": "Limite",
          "concept": "Não equivale a inventário auditado ou declaração de conformidade."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://ghgprotocol.org/corporate-standard"
    ]
  ]
},
  "qsms-082": {
  "title": "Gestão de Energia e Eficiência Energética",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Unidade fictícia monitora consumo de energia.",
      "topics": [
        {
          "title": "Energia",
          "concept": "Quantifique consumo em unidade apropriada."
        },
        {
          "title": "Eficiência",
          "concept": "Compare serviço útil ou produção com energia requerida."
        },
        {
          "title": "Gestão",
          "concept": "Estruture melhoria contínua com critérios e responsabilidades."
        }
      ]
    },
    {
      "name": "Revisão energética",
      "example": "Escritório possui iluminação, climatização e equipamentos.",
      "topics": [
        {
          "title": "Fontes",
          "concept": "Identifique tipos e origens de energia."
        },
        {
          "title": "Usos",
          "concept": "Mapeie equipamentos e atividades consumidoras."
        },
        {
          "title": "Significância",
          "concept": "Priorize usos com consumo ou potencial relevante."
        }
      ]
    },
    {
      "name": "Dados e medição",
      "example": "Faturas possuem períodos de leitura diferentes.",
      "topics": [
        {
          "title": "Unidade",
          "concept": "Converta grandezas de modo consistente."
        },
        {
          "title": "Frequência",
          "concept": "Defina período e fonte de medição."
        },
        {
          "title": "Qualidade",
          "concept": "Registre lacunas e reconcilie leituras."
        }
      ]
    },
    {
      "name": "Linha de base",
      "example": "Consumo varia com ocupação e temperatura.",
      "topics": [
        {
          "title": "Referência",
          "concept": "Estabeleça período representativo."
        },
        {
          "title": "Variáveis",
          "concept": "Identifique fatores que influenciam desempenho."
        },
        {
          "title": "Ajuste",
          "concept": "Documente método e premissas de comparação."
        }
      ]
    },
    {
      "name": "Indicadores",
      "example": "Unidade usa 600 kWh em 300 atendimentos.",
      "topics": [
        {
          "title": "Intensidade",
          "concept": "600/300 resulta em 2 kWh por atendimento no exemplo."
        },
        {
          "title": "Normalização",
          "concept": "Avalie mudança de volume e condições."
        },
        {
          "title": "Limite",
          "concept": "Indicador isolado pode ocultar consumo absoluto."
        }
      ]
    },
    {
      "name": "Oportunidades",
      "example": "Equipamentos ficam ativos fora do período necessário.",
      "topics": [
        {
          "title": "Diagnóstico",
          "concept": "Investigue causas de consumo evitável."
        },
        {
          "title": "Ação",
          "concept": "Compare opções e impactos sem comprometer requisitos."
        },
        {
          "title": "Validação",
          "concept": "Teste economia com dados representativos."
        }
      ]
    },
    {
      "name": "Planejamento",
      "example": "Duas melhorias competem por investimento.",
      "topics": [
        {
          "title": "Prioridade",
          "concept": "Considere economia, risco, custo e viabilidade."
        },
        {
          "title": "Meta",
          "concept": "Defina resultado verificável e prazo."
        },
        {
          "title": "Responsabilidade",
          "concept": "Estabeleça dono da ação e evidência."
        }
      ]
    },
    {
      "name": "Operação e aquisição",
      "example": "Equipe compra equipamentos para setor fictício.",
      "topics": [
        {
          "title": "Especificação",
          "concept": "Inclua desempenho energético quando pertinente."
        },
        {
          "title": "Operação",
          "concept": "Avalie condições e procedimentos aprovados."
        },
        {
          "title": "Mudanças",
          "concept": "Verifique efeitos sobre segurança e qualidade."
        }
      ]
    },
    {
      "name": "Monitoramento",
      "example": "Resultado do trimestre mostra redução de consumo.",
      "topics": [
        {
          "title": "Comparação",
          "concept": "Controle diferenças de atividade e condições."
        },
        {
          "title": "Eficácia",
          "concept": "Confirme mudança sustentada e custos reais."
        },
        {
          "title": "Revisão",
          "concept": "Atualize ações conforme evidências."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Desenvolva plano energético fictício.",
      "topics": [
        {
          "title": "Diagnóstico",
          "concept": "Mapeie usos, dados e linha de base."
        },
        {
          "title": "Painel",
          "concept": "Proponha indicadores e metas justificadas."
        },
        {
          "title": "Limite",
          "concept": "Não substitui projeto elétrico, auditoria ou certificação."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.iso.org/standard/69426.html"
    ]
  ]
},
  "qsms-083": {
  "title": "Licenciamento Ambiental e Gestão de Condicionantes",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Projeto fictício considera implantação de atividade nova.",
      "topics": [
        {
          "title": "Licenciamento",
          "concept": "Processo administrativo sujeito a competências e requisitos aplicáveis."
        },
        {
          "title": "Autoridade",
          "concept": "Identifique órgão competente conforme atividade e localização."
        },
        {
          "title": "Limite",
          "concept": "Não presuma modalidade, dispensa ou autorização."
        }
      ]
    },
    {
      "name": "Enquadramento",
      "example": "Empreendimento tem escopo e porte ainda em definição.",
      "topics": [
        {
          "title": "Caracterização",
          "concept": "Registre localização, atividades e potenciais impactos."
        },
        {
          "title": "Fonte",
          "concept": "Consulte legislação e orientação oficial vigentes."
        },
        {
          "title": "Decisão",
          "concept": "Solicite análise competente antes de concluir enquadramento."
        }
      ]
    },
    {
      "name": "Estudos ambientais",
      "example": "Projeto demanda avaliação de informações ambientais.",
      "topics": [
        {
          "title": "Escopo",
          "concept": "Observe termo de referência efetivamente aplicável."
        },
        {
          "title": "Dados",
          "concept": "Reúna informações confiáveis e declare limitações."
        },
        {
          "title": "Responsabilidade",
          "concept": "Estudos reais exigem equipe qualificada conforme requisitos."
        }
      ]
    },
    {
      "name": "Documentação",
      "example": "Processo reúne requerimentos e versões de estudos.",
      "topics": [
        {
          "title": "Cadastro",
          "concept": "Organize identificação, responsáveis e protocolos."
        },
        {
          "title": "Versão",
          "concept": "Preserve documentos enviados e respostas do órgão."
        },
        {
          "title": "Pendência",
          "concept": "Registre solicitação, prazo e comprovação."
        }
      ]
    },
    {
      "name": "Licença e condições",
      "example": "Documento fictício contém obrigações com prazos distintos.",
      "topics": [
        {
          "title": "Leitura",
          "concept": "Identifique texto, prazo, escopo e vinculação de cada condição."
        },
        {
          "title": "Responsável",
          "concept": "Atribua acompanhamento da obrigação conforme governança."
        },
        {
          "title": "Evidência",
          "concept": "Confirme forma de comprovação exigida."
        }
      ]
    },
    {
      "name": "Matriz de condicionantes",
      "example": "Equipe acompanha quatro condições hipotéticas.",
      "topics": [
        {
          "title": "Campos",
          "concept": "Registre número, requisito, prazo, responsável e status."
        },
        {
          "title": "Gatilhos",
          "concept": "Identifique eventos que iniciam prazos conforme documento."
        },
        {
          "title": "Alerta",
          "concept": "Antecipe verificação e encaminhe riscos de atraso."
        }
      ]
    },
    {
      "name": "Monitoramento",
      "example": "Relatório periódico tem informação incompleta.",
      "topics": [
        {
          "title": "Dados",
          "concept": "Utilize método e fonte requeridos."
        },
        {
          "title": "Evidência",
          "concept": "Preserve resultados, protocolos e comunicação oficial."
        },
        {
          "title": "Desvio",
          "concept": "Encaminhe lacunas a responsável competente."
        }
      ]
    },
    {
      "name": "Alterações",
      "example": "Projeto propõe mudança de capacidade e localização.",
      "topics": [
        {
          "title": "Análise",
          "concept": "Verifique impacto sobre escopo e títulos existentes."
        },
        {
          "title": "Consulta",
          "concept": "Obtenha orientação e autorização quando exigidas."
        },
        {
          "title": "Limite",
          "concept": "Não presuma que licença anterior cubra alteração."
        }
      ]
    },
    {
      "name": "Auditoria",
      "example": "Gestor verifica cumprimento de condições no período.",
      "topics": [
        {
          "title": "Amostra",
          "concept": "Examine documentos e registros pertinentes."
        },
        {
          "title": "Conformidade",
          "concept": "Diferencie ação executada, protocolada e aceita quando aplicável."
        },
        {
          "title": "Plano",
          "concept": "Trate pendências e controle rastreabilidade."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Crie matriz fictícia de quatro condicionantes.",
      "topics": [
        {
          "title": "Cadastro",
          "concept": "Defina fonte, prazo, evidência e responsáveis."
        },
        {
          "title": "Controle",
          "concept": "Simule acompanhamento sem protocolar documentação real."
        },
        {
          "title": "Limite",
          "concept": "Não constitui parecer legal, licença ou aprovação ambiental."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.gov.br/ibama/pt-br/assuntos/laf/sobre"
    ]
  ]
},
  "qsms-084": {
  "title": "Avaliação de Conformidade Legal em QSMS",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Contrato fictício precisa mapear obrigações QSMS.",
      "topics": [
        {
          "title": "Obrigação",
          "concept": "Requisito legal ou outro compromisso aplicável ao contexto."
        },
        {
          "title": "Aplicabilidade",
          "concept": "Depende de atividade, localização, competência e circunstâncias."
        },
        {
          "title": "Limite",
          "concept": "Avaliação didática não constitui parecer legal."
        }
      ]
    },
    {
      "name": "Fontes",
      "example": "Equipe consulta documentos de várias origens.",
      "topics": [
        {
          "title": "Oficial",
          "concept": "Priorize diário oficial, órgão competente e texto consolidado autorizado."
        },
        {
          "title": "Vigência",
          "concept": "Confira data, alteração e eventual transição."
        },
        {
          "title": "Rastreabilidade",
          "concept": "Registre link, referência e revisão."
        }
      ]
    },
    {
      "name": "Cadastro",
      "example": "Organização monta matriz de requisitos.",
      "topics": [
        {
          "title": "Identificação",
          "concept": "Registre dispositivo, fonte, tema e versão."
        },
        {
          "title": "Escopo",
          "concept": "Vincule unidade, atividade e condição de aplicação."
        },
        {
          "title": "Responsável",
          "concept": "Defina função autorizada para acompanhar requisito."
        }
      ]
    },
    {
      "name": "Interpretação",
      "example": "Dois requisitos parecem semelhantes, mas têm escopos distintos.",
      "topics": [
        {
          "title": "Contexto",
          "concept": "Leia definições, exceções e condições do dispositivo."
        },
        {
          "title": "Dúvida",
          "concept": "Encaminhe interpretação complexa a responsável jurídico ou técnico."
        },
        {
          "title": "Registro",
          "concept": "Documente fundamento sem presumir conclusão."
        }
      ]
    },
    {
      "name": "Desdobramento",
      "example": "Obrigação fictícia exige comprovação periódica.",
      "topics": [
        {
          "title": "Ação",
          "concept": "Traduza requisito em controle verificável."
        },
        {
          "title": "Evidência",
          "concept": "Identifique documento, registro ou condição pertinente."
        },
        {
          "title": "Prazo",
          "concept": "Use periodicidade efetivamente prevista, não estimativa genérica."
        }
      ]
    },
    {
      "name": "Avaliação",
      "example": "Amostra revela documentos atualizados e alguns ausentes.",
      "topics": [
        {
          "title": "Critério",
          "concept": "Compare fato com requisito específico aplicável."
        },
        {
          "title": "Classificação",
          "concept": "Diferencie atendido, não atendido, não aplicável e não avaliado."
        },
        {
          "title": "Limitação",
          "concept": "Ausência de evidência pode exigir investigação; não invente conformidade."
        }
      ]
    },
    {
      "name": "Tratamento",
      "example": "Uma obrigação está pendente de validação.",
      "topics": [
        {
          "title": "Contenção",
          "concept": "Encaminhe situação a autoridade conforme risco e procedimento."
        },
        {
          "title": "Plano",
          "concept": "Defina responsável, prazo e evidência."
        },
        {
          "title": "Eficácia",
          "concept": "Confirme adequação após implementação."
        }
      ]
    },
    {
      "name": "Atualização normativa",
      "example": "Fonte oficial publica nova revisão.",
      "topics": [
        {
          "title": "Monitoramento",
          "concept": "Identifique alterações e vigência."
        },
        {
          "title": "Impacto",
          "concept": "Avalie controles, documentos e treinamento afetados."
        },
        {
          "title": "Transição",
          "concept": "Planeje adequação conforme prazos reais."
        }
      ]
    },
    {
      "name": "Gestão e indicadores",
      "example": "Matriz possui 20 requisitos, 15 avaliados.",
      "topics": [
        {
          "title": "Cobertura",
          "concept": "15/20 = 75% avaliados, não percentual de conformidade."
        },
        {
          "title": "Conformidade",
          "concept": "Calcule apenas com categorias e denominador definidos."
        },
        {
          "title": "Revisão",
          "concept": "Apresente lacunas, riscos e decisões de recursos."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Monte matriz hipotética de obrigações QSMS.",
      "topics": [
        {
          "title": "Cadastro",
          "concept": "Registre fonte, aplicação, controle e evidência."
        },
        {
          "title": "Relatório",
          "concept": "Diferencie status e questões para análise especializada."
        },
        {
          "title": "Limite",
          "concept": "Não substitui avaliação jurídica, técnica ou inspeção oficial."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.gov.br/trabalho-e-emprego/pt-br/acesso-a-informacao/participacao-social/conselhos-e-orgaos-colegiados/comissao-tripartite-partitaria-permanente/normas-regulamentadora/normas-regulamentadoras/"
    ]
  ]
}
,
  "qsms-085": {
  "title": "ISO 9001 – Interpretação e Implementação do SGQ",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Empresa fictícia quer melhorar consistência das entregas.",
      "topics": [
        {
          "title": "SGQ",
          "concept": "Sistema de gestão voltado a resultados de qualidade e requisitos aplicáveis."
        },
        {
          "title": "Edição",
          "concept": "Consulte ISO 9001:2026 e adoção ABNT aplicável, sem presumir transição."
        },
        {
          "title": "Limite",
          "concept": "Estudo introdutório não substitui texto licenciado ou certificação."
        }
      ]
    },
    {
      "name": "Contexto",
      "example": "Organização atende diferentes contratos.",
      "topics": [
        {
          "title": "Questões",
          "concept": "Identifique fatores internos e externos relevantes."
        },
        {
          "title": "Partes",
          "concept": "Entenda necessidades pertinentes de clientes e interessados."
        },
        {
          "title": "Escopo",
          "concept": "Delimite processos e limites com justificativas."
        }
      ]
    },
    {
      "name": "Liderança",
      "example": "Direção define prioridades de qualidade.",
      "topics": [
        {
          "title": "Política",
          "concept": "Deve orientar decisões relacionadas ao propósito e requisitos."
        },
        {
          "title": "Responsabilidade",
          "concept": "Defina papéis, autoridades e comunicação."
        },
        {
          "title": "Compromisso",
          "concept": "Demonstre recursos e decisões, além de declarações."
        }
      ]
    },
    {
      "name": "Processos",
      "example": "Pedido passa por elaboração, inspeção e entrega.",
      "topics": [
        {
          "title": "Entrada",
          "concept": "Identifique recursos e requisitos."
        },
        {
          "title": "Saída",
          "concept": "Defina resultados e destinatários."
        },
        {
          "title": "Controle",
          "concept": "Estabeleça critérios, responsabilidades e medidas."
        }
      ]
    },
    {
      "name": "Planejamento",
      "example": "Empresa identifica risco de revisão documental incorreta.",
      "topics": [
        {
          "title": "Risco e oportunidade",
          "concept": "Avalie fatores que podem afetar resultados."
        },
        {
          "title": "Objetivo",
          "concept": "Estabeleça meta verificável e plano."
        },
        {
          "title": "Mudança",
          "concept": "Avalie impactos antes de alterar processo."
        }
      ]
    },
    {
      "name": "Apoio",
      "example": "Equipe integra ferramentas e conhecimento técnico.",
      "topics": [
        {
          "title": "Recurso",
          "concept": "Garanta meios adequados ao processo."
        },
        {
          "title": "Competência",
          "concept": "Demonstre capacidade de execução, não só presença."
        },
        {
          "title": "Informação",
          "concept": "Controle versões, acesso e evidências."
        }
      ]
    },
    {
      "name": "Operação",
      "example": "Cliente altera especificação durante execução.",
      "topics": [
        {
          "title": "Requisito",
          "concept": "Confirme entendimento e capacidade antes do compromisso."
        },
        {
          "title": "Controle",
          "concept": "Verifique resultados e interfaces de fornecimento."
        },
        {
          "title": "Mudança",
          "concept": "Registre alteração e adequação de controles."
        }
      ]
    },
    {
      "name": "Avaliação",
      "example": "Resultados mensais indicam falha recorrente.",
      "topics": [
        {
          "title": "Monitoramento",
          "concept": "Vincule medidas a objetivos e requisitos."
        },
        {
          "title": "Auditoria",
          "concept": "Colete evidências de adequação e eficácia."
        },
        {
          "title": "Análise crítica",
          "concept": "Utilize dados para decisões da direção."
        }
      ]
    },
    {
      "name": "Melhoria",
      "example": "Problema de qualidade reaparece em outra unidade.",
      "topics": [
        {
          "title": "Correção",
          "concept": "Trate resultado não conforme."
        },
        {
          "title": "Corretiva",
          "concept": "Investigue causa e verifique eficácia."
        },
        {
          "title": "Aprendizagem",
          "concept": "Integre resultados a planejamento e processos."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Desenhe SGQ fictício de serviço administrativo.",
      "topics": [
        {
          "title": "Mapa",
          "concept": "Identifique escopo, processos, riscos e responsáveis."
        },
        {
          "title": "Plano",
          "concept": "Proponha controles, indicadores e avaliação."
        },
        {
          "title": "Validação",
          "concept": "Compare com edição licenciada e requisitos reais antes de uso."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.iso.org/standard/9001"
    ]
  ]
},
  "qsms-086": {
  "title": "ISO 14001 – Interpretação e Implementação do SGA",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Organização fictícia quer estruturar gestão ambiental.",
      "topics": [
        {
          "title": "SGA",
          "concept": "Sistema para gerir aspectos ambientais e desempenho associado."
        },
        {
          "title": "Edição",
          "concept": "Consulte ISO 14001:2026 e adoção ABNT pertinente."
        },
        {
          "title": "Limite",
          "concept": "Não substitui texto licenciado, análise legal ou auditoria."
        }
      ]
    },
    {
      "name": "Contexto",
      "example": "Unidade atua em área com diferentes receptores ambientais.",
      "topics": [
        {
          "title": "Questões",
          "concept": "Avalie contexto e condições ambientais relevantes."
        },
        {
          "title": "Partes",
          "concept": "Identifique necessidades e obrigações pertinentes."
        },
        {
          "title": "Escopo",
          "concept": "Defina atividades, fronteiras e justificativas."
        }
      ]
    },
    {
      "name": "Liderança",
      "example": "Direção discute prioridades ambientais.",
      "topics": [
        {
          "title": "Política",
          "concept": "Oriente compromissos e decisões conforme contexto."
        },
        {
          "title": "Integração",
          "concept": "Incorpore gestão ambiental aos processos relevantes."
        },
        {
          "title": "Responsáveis",
          "concept": "Defina papéis e autoridade de acompanhamento."
        }
      ]
    },
    {
      "name": "Aspectos e impactos",
      "example": "Unidade consome recursos e gera resíduos.",
      "topics": [
        {
          "title": "Inventário",
          "concept": "Identifique interações sob condições relevantes."
        },
        {
          "title": "Significância",
          "concept": "Use critério consistente e documentado."
        },
        {
          "title": "Ciclo de vida",
          "concept": "Avalie etapas controladas e influenciáveis."
        }
      ]
    },
    {
      "name": "Planejamento",
      "example": "Aspecto significativo envolve consumo de água.",
      "topics": [
        {
          "title": "Obrigações",
          "concept": "Identifique fontes aplicáveis e avaliação necessária."
        },
        {
          "title": "Riscos",
          "concept": "Considere efeitos que podem afetar resultados do SGA."
        },
        {
          "title": "Objetivo",
          "concept": "Estabeleça meta, recursos, prazos e indicadores."
        }
      ]
    },
    {
      "name": "Apoio",
      "example": "Equipes precisam compreender controles ambientais.",
      "topics": [
        {
          "title": "Competência",
          "concept": "Avalie capacidade de aplicar requisitos pertinentes."
        },
        {
          "title": "Comunicação",
          "concept": "Defina informações, destinatários e canais."
        },
        {
          "title": "Documentação",
          "concept": "Controle versões e evidências."
        }
      ]
    },
    {
      "name": "Operação",
      "example": "Fornecedor realiza atividade com potencial impacto.",
      "topics": [
        {
          "title": "Controle",
          "concept": "Estabeleça critérios operacionais verificáveis."
        },
        {
          "title": "Terceiros",
          "concept": "Comunique requisitos ambientais pertinentes."
        },
        {
          "title": "Mudança",
          "concept": "Avalie efeitos e atualize controles."
        }
      ]
    },
    {
      "name": "Emergências",
      "example": "Projeto realiza exercício de mesa fictício.",
      "topics": [
        {
          "title": "Preparação",
          "concept": "Relacione cenários a planos locais autorizados."
        },
        {
          "title": "Resposta",
          "concept": "Use papéis e recursos definidos em plano competente."
        },
        {
          "title": "Aprendizagem",
          "concept": "Revise exercícios e ações com evidências."
        }
      ]
    },
    {
      "name": "Avaliação e melhoria",
      "example": "Indicadores revelam aumento de geração de resíduos.",
      "topics": [
        {
          "title": "Monitoramento",
          "concept": "Compare resultados com linha de base e requisitos."
        },
        {
          "title": "Auditoria",
          "concept": "Examine evidências e eficácia do SGA."
        },
        {
          "title": "Melhoria",
          "concept": "Trate causas e reavalie controles com direção."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Modele SGA fictício de unidade administrativa.",
      "topics": [
        {
          "title": "Matriz",
          "concept": "Relacione aspectos, obrigações, controles e indicadores."
        },
        {
          "title": "Plano",
          "concept": "Defina ações, responsabilidades e revisão."
        },
        {
          "title": "Validação",
          "concept": "Compare com edição licenciada e requisitos ambientais vigentes."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.iso.org/standard/14001"
    ]
  ]
},
  "qsms-087": {
  "title": "ISO 45001 – Interpretação e Implementação do SGSST",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Unidade fictícia pretende organizar gestão de SST.",
      "topics": [
        {
          "title": "SGSST",
          "concept": "Sistema voltado à prevenção de lesões e agravos relacionados ao trabalho."
        },
        {
          "title": "Edição",
          "concept": "Consulte ISO 45001:2018, alterações e adoção nacional aplicável."
        },
        {
          "title": "Limite",
          "concept": "Estudo não substitui norma licenciada, legislação ou avaliação competente."
        }
      ]
    },
    {
      "name": "Contexto",
      "example": "Trabalho envolve equipes próprias e prestadores.",
      "topics": [
        {
          "title": "Partes",
          "concept": "Identifique trabalhadores e demais interessados pertinentes."
        },
        {
          "title": "Escopo",
          "concept": "Delimite atividades e interfaces relevantes."
        },
        {
          "title": "Contexto",
          "concept": "Considere condições internas e externas."
        }
      ]
    },
    {
      "name": "Liderança e participação",
      "example": "Gestores recebem informações sobre condições reais.",
      "topics": [
        {
          "title": "Liderança",
          "concept": "Evidencie compromisso por decisões e recursos."
        },
        {
          "title": "Participação",
          "concept": "Considere contribuição dos trabalhadores conforme sistema."
        },
        {
          "title": "Comunicação",
          "concept": "Garanta canal apropriado e retorno."
        }
      ]
    },
    {
      "name": "Perigos e riscos",
      "example": "Atividades apresentam condições variáveis.",
      "topics": [
        {
          "title": "Identificação",
          "concept": "Reconheça perigos conforme método aprovado."
        },
        {
          "title": "Avaliação",
          "concept": "Utilize critérios e profissionais pertinentes."
        },
        {
          "title": "Prevenção",
          "concept": "Identifique oportunidade de eliminar ou reduzir risco."
        }
      ]
    },
    {
      "name": "Planejamento",
      "example": "Equipe revisa requisitos de SST.",
      "topics": [
        {
          "title": "Obrigações",
          "concept": "Identifique fontes legais e outros requisitos aplicáveis."
        },
        {
          "title": "Objetivos",
          "concept": "Defina metas, indicadores e plano de acompanhamento."
        },
        {
          "title": "Mudanças",
          "concept": "Analise efeitos antes de alterações."
        }
      ]
    },
    {
      "name": "Suporte",
      "example": "Equipe necessita compreender procedimentos e responsabilidades.",
      "topics": [
        {
          "title": "Recursos",
          "concept": "Garanta condições e competência exigidas."
        },
        {
          "title": "Consciência",
          "concept": "Verifique entendimento de riscos e controles."
        },
        {
          "title": "Documentação",
          "concept": "Preserve informação pertinente e acesso autorizado."
        }
      ]
    },
    {
      "name": "Controles operacionais",
      "example": "Processo fictício envolve contratação de serviço.",
      "topics": [
        {
          "title": "Hierarquia",
          "concept": "Priorize eliminação e controles coletivos conforme análise."
        },
        {
          "title": "Contratados",
          "concept": "Coordene riscos e responsabilidades entre organizações."
        },
        {
          "title": "Mudança",
          "concept": "Verifique controles e autorizações conforme processo real."
        }
      ]
    },
    {
      "name": "Preparação e resposta",
      "example": "Exercício de mesa identifica dúvida sobre comunicação.",
      "topics": [
        {
          "title": "Plano",
          "concept": "Defina cenários, papéis e comunicação com especialistas."
        },
        {
          "title": "Exercício",
          "concept": "Teste objetivos em condições autorizadas."
        },
        {
          "title": "Melhoria",
          "concept": "Atualize ações a partir de evidências."
        }
      ]
    },
    {
      "name": "Avaliação",
      "example": "Indicadores mostram relatos e ações de tratamento.",
      "topics": [
        {
          "title": "Monitoramento",
          "concept": "Examine condições e desempenho, não só frequência de incidentes."
        },
        {
          "title": "Auditoria",
          "concept": "Avalie requisitos e eficácia do sistema."
        },
        {
          "title": "Melhoria",
          "concept": "Investigue causas e acompanhe ações."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Desenvolva mapa fictício de SGSST.",
      "topics": [
        {
          "title": "Mapa",
          "concept": "Integre perigos, requisitos, participação e controles."
        },
        {
          "title": "Plano",
          "concept": "Proponha indicadores e revisão."
        },
        {
          "title": "Limite",
          "concept": "Não equivale a implementação validada ou certificação ISO."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.iso.org/standard/45001"
    ]
  ]
},
  "qsms-088": {
  "title": "Integração dos Sistemas ISO 9001, 14001 e 45001",
  "hours": 8,
  "modules": [
    {
      "name": "Integração",
      "example": "Empresa fictícia possui três sistemas com documentos separados.",
      "topics": [
        {
          "title": "SGI",
          "concept": "Integra processos de gestão preservando requisitos específicos."
        },
        {
          "title": "Compatibilidade",
          "concept": "Estruturas comuns facilitam coordenação."
        },
        {
          "title": "Limite",
          "concept": "Integração não torna normas intercambiáveis."
        }
      ]
    },
    {
      "name": "Contexto",
      "example": "Três áreas mapeiam interessados e escopo.",
      "topics": [
        {
          "title": "Mapa",
          "concept": "Considere interesses de cada disciplina."
        },
        {
          "title": "Escopo",
          "concept": "Identifique limites comuns e diferenças necessárias."
        },
        {
          "title": "Requisitos",
          "concept": "Mantenha rastreabilidade de aplicabilidade."
        }
      ]
    },
    {
      "name": "Liderança",
      "example": "Direção recebe metas de qualidade, ambiente e SST.",
      "topics": [
        {
          "title": "Coerência",
          "concept": "Alinhe políticas e objetivos sem reduzir proteção."
        },
        {
          "title": "Responsabilidades",
          "concept": "Defina governança e interfaces."
        },
        {
          "title": "Recursos",
          "concept": "Priorize necessidades justificadas de cada sistema."
        }
      ]
    },
    {
      "name": "Planejamento",
      "example": "Gestão analisa riscos de atraso, desperdício e exposição.",
      "topics": [
        {
          "title": "Método",
          "concept": "Integre cadastro quando útil, respeitando critérios próprios."
        },
        {
          "title": "Aspectos e perigos",
          "concept": "Preserve distinções ambientais e ocupacionais."
        },
        {
          "title": "Objetivos",
          "concept": "Vincule resultados específicos a estratégia comum."
        }
      ]
    },
    {
      "name": "Apoio",
      "example": "Equipe mantém modelos de documentos semelhantes.",
      "topics": [
        {
          "title": "Controle",
          "concept": "Unifique processos comuns de revisão e acesso."
        },
        {
          "title": "Competência",
          "concept": "Defina requisitos específicos de cada disciplina."
        },
        {
          "title": "Comunicação",
          "concept": "Identifique destinatários, conteúdo e confidencialidade."
        }
      ]
    },
    {
      "name": "Operação",
      "example": "Compras afeta qualidade e impactos ambientais e de SST.",
      "topics": [
        {
          "title": "Interface",
          "concept": "Identifique efeitos múltiplos de decisões de aquisição."
        },
        {
          "title": "Requisitos",
          "concept": "Comunique critérios técnicos e legais pertinentes."
        },
        {
          "title": "Mudança",
          "concept": "Avalie impactos cruzados antes de integrar controles."
        }
      ]
    },
    {
      "name": "Indicadores",
      "example": "Dashboard reúne métricas de naturezas distintas.",
      "topics": [
        {
          "title": "Definição",
          "concept": "Preserve unidades e critérios de cálculo."
        },
        {
          "title": "Análise",
          "concept": "Evite somar indicadores incompatíveis."
        },
        {
          "title": "Decisão",
          "concept": "Mostre conflitos, riscos e prioridades."
        }
      ]
    },
    {
      "name": "Auditorias",
      "example": "Equipe planeja auditoria combinada.",
      "topics": [
        {
          "title": "Escopo",
          "concept": "Declare critérios e cobertura por disciplina."
        },
        {
          "title": "Competência",
          "concept": "Garanta conhecimentos pertinentes aos sistemas avaliados."
        },
        {
          "title": "Achados",
          "concept": "Vincule evidência ao requisito específico."
        }
      ]
    },
    {
      "name": "Análise crítica e melhoria",
      "example": "Direção revisa desempenho conjunto.",
      "topics": [
        {
          "title": "Entradas",
          "concept": "Reúna fontes de cada sistema e interfaces."
        },
        {
          "title": "Decisão",
          "concept": "Registre ações, recursos e responsáveis."
        },
        {
          "title": "Eficácia",
          "concept": "Verifique resultado comum e específico."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Modele SGI fictício de empresa de serviços.",
      "topics": [
        {
          "title": "Matriz",
          "concept": "Relacione processos comuns e requisitos específicos."
        },
        {
          "title": "Mapa",
          "concept": "Desenhe governança, indicadores e auditorias."
        },
        {
          "title": "Validação",
          "concept": "Consulte edições licenciadas e requisitos aplicáveis antes de certificação."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.iso.org/files/live/sites/isoorg/files/store/en/PUB100435_preview.pdf"
    ]
  ]
},
  "qsms-089": {
  "title": "Gestão de Riscos Corporativos (ISO 31000)",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Organização fictícia avalia incerteza de entregas.",
      "topics": [
        {
          "title": "Risco",
          "concept": "Efeito da incerteza sobre objetivos, com diferentes consequências possíveis."
        },
        {
          "title": "Gestão",
          "concept": "Integre decisões, contexto, informação e revisão."
        },
        {
          "title": "ISO 31000",
          "concept": "Diretrizes; não constitui certificação de sistema."
        }
      ]
    },
    {
      "name": "Princípios",
      "example": "Equipe precisa revisar método de decisão.",
      "topics": [
        {
          "title": "Integração",
          "concept": "Inclua riscos nas decisões relevantes."
        },
        {
          "title": "Adaptação",
          "concept": "Ajuste abordagem a contexto e finalidade."
        },
        {
          "title": "Melhoria",
          "concept": "Revise método com base em experiência e dados."
        }
      ]
    },
    {
      "name": "Estrutura",
      "example": "Direção define papéis para riscos corporativos.",
      "topics": [
        {
          "title": "Governança",
          "concept": "Atribua responsabilidades e critérios."
        },
        {
          "title": "Recursos",
          "concept": "Disponibilize pessoas, informação e meios."
        },
        {
          "title": "Integração",
          "concept": "Relacione gestão de riscos a planejamento."
        }
      ]
    },
    {
      "name": "Escopo e contexto",
      "example": "Projeto possui objetivo, prazo e partes interessadas.",
      "topics": [
        {
          "title": "Objetivo",
          "concept": "Defina resultado e horizonte."
        },
        {
          "title": "Contexto",
          "concept": "Identifique fatores internos e externos."
        },
        {
          "title": "Critério",
          "concept": "Estabeleça critérios antes de avaliar riscos."
        }
      ]
    },
    {
      "name": "Identificação",
      "example": "Equipe mapeia atraso, falha de qualidade e oportunidade.",
      "topics": [
        {
          "title": "Fonte",
          "concept": "Identifique condição que gera incerteza."
        },
        {
          "title": "Evento",
          "concept": "Descreva ocorrência plausível."
        },
        {
          "title": "Consequência",
          "concept": "Relacione efeito ao objetivo afetado."
        }
      ]
    },
    {
      "name": "Análise",
      "example": "Duas hipóteses têm dados insuficientes.",
      "topics": [
        {
          "title": "Probabilidade",
          "concept": "Estime com base em informações pertinentes."
        },
        {
          "title": "Consequência",
          "concept": "Considere magnitude e receptores."
        },
        {
          "title": "Incerteza",
          "concept": "Registre premissas e confiança da estimativa."
        }
      ]
    },
    {
      "name": "Avaliação",
      "example": "Comitê compara riscos com critérios definidos.",
      "topics": [
        {
          "title": "Comparação",
          "concept": "Use critérios consistentes e contexto."
        },
        {
          "title": "Prioridade",
          "concept": "Avalie necessidade de tratamento."
        },
        {
          "title": "Decisão",
          "concept": "Documente autoridade, justificativa e lacunas."
        }
      ]
    },
    {
      "name": "Tratamento",
      "example": "Empresa considera alternativas para minimizar atraso.",
      "topics": [
        {
          "title": "Opções",
          "concept": "Evite, reduza, compartilhe ou aceite conforme decisão legítima."
        },
        {
          "title": "Plano",
          "concept": "Defina ações, responsáveis e acompanhamento."
        },
        {
          "title": "Residual",
          "concept": "Reavalie risco após controles e mudanças."
        }
      ]
    },
    {
      "name": "Monitoramento e comunicação",
      "example": "Novo contrato altera condições de análise.",
      "topics": [
        {
          "title": "Consulta",
          "concept": "Inclua partes pertinentes nas decisões."
        },
        {
          "title": "Revisão",
          "concept": "Atualize riscos, controles e contexto."
        },
        {
          "title": "Registro",
          "concept": "Preserve decisões, fontes e evidências."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Crie registro fictício de riscos de projeto.",
      "topics": [
        {
          "title": "Matriz",
          "concept": "Defina contexto, critérios, cenários e hipóteses."
        },
        {
          "title": "Plano",
          "concept": "Proponha tratamentos e critérios de revisão."
        },
        {
          "title": "Limite",
          "concept": "Não transfira classificação acadêmica para decisão real sem validação."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.iso.org/standard/31000"
    ]
  ]
},
  "qsms-090": {
  "title": "Análise Crítica pela Direção",
  "hours": 8,
  "modules": [
    {
      "name": "Finalidade",
      "example": "Direção fictícia revisa resultados de três processos.",
      "topics": [
        {
          "title": "Análise crítica",
          "concept": "Processo de avaliação para apoiar decisões sobre sistema de gestão."
        },
        {
          "title": "Objetivo",
          "concept": "Examinar desempenho, adequação e oportunidades com evidências."
        },
        {
          "title": "Escopo",
          "concept": "Considere requisitos específicos dos sistemas aplicáveis."
        }
      ]
    },
    {
      "name": "Preparação",
      "example": "Relatórios chegam em formatos diferentes.",
      "topics": [
        {
          "title": "Agenda",
          "concept": "Defina questões decisórias, período e fontes."
        },
        {
          "title": "Responsáveis",
          "concept": "Organize apresentação por função accountable."
        },
        {
          "title": "Dados",
          "concept": "Confirme integridade e atualização das informações."
        }
      ]
    },
    {
      "name": "Contexto e mudanças",
      "example": "Contrato inclui novos requisitos e interfaces.",
      "topics": [
        {
          "title": "Relevância",
          "concept": "Identifique alterações que afetam objetivos."
        },
        {
          "title": "Risco",
          "concept": "Avalie impactos e necessidade de recursos."
        },
        {
          "title": "Oportunidade",
          "concept": "Explore melhorias com justificativa."
        }
      ]
    },
    {
      "name": "Objetivos e indicadores",
      "example": "Metas de prazo atendidas, qualidade abaixo do esperado.",
      "topics": [
        {
          "title": "Comparação",
          "concept": "Analise desempenho ante meta e linha de base."
        },
        {
          "title": "Contexto",
          "concept": "Considere volume, riscos e dados faltantes."
        },
        {
          "title": "Causa",
          "concept": "Investigue fatores em vez de presumir explicação."
        }
      ]
    },
    {
      "name": "Auditorias e conformidade",
      "example": "Auditoria registra lacuna e ações pendentes.",
      "topics": [
        {
          "title": "Evidência",
          "concept": "Examine achados e critérios aplicados."
        },
        {
          "title": "Tendência",
          "concept": "Identifique recorrências e situações abertas."
        },
        {
          "title": "Decisão",
          "concept": "Encaminhe ações e recursos com responsáveis."
        }
      ]
    },
    {
      "name": "Partes interessadas",
      "example": "Cliente e trabalhadores apresentam preocupações distintas.",
      "topics": [
        {
          "title": "Consulta",
          "concept": "Reúna informações pertinentes e confiáveis."
        },
        {
          "title": "Análise",
          "concept": "Separe fato, opinião e hipótese."
        },
        {
          "title": "Resposta",
          "concept": "Defina encaminhamentos e retorno adequado."
        }
      ]
    },
    {
      "name": "Recursos",
      "example": "Projeto solicita treinamento e melhoria de ferramenta.",
      "topics": [
        {
          "title": "Adequação",
          "concept": "Avalie competência, infraestrutura e informação."
        },
        {
          "title": "Prioridade",
          "concept": "Considere riscos e objetivos, preservando requisitos."
        },
        {
          "title": "Decisão",
          "concept": "Registre justificativa e autoridade."
        }
      ]
    },
    {
      "name": "Saídas",
      "example": "Direção aprova ações e solicita novos dados.",
      "topics": [
        {
          "title": "Decisão",
          "concept": "Documente o que foi decidido e condições."
        },
        {
          "title": "Plano",
          "concept": "Vincule responsável, prazo e evidência."
        },
        {
          "title": "Pendência",
          "concept": "Identifique questão não resolvida e próxima revisão."
        }
      ]
    },
    {
      "name": "Acompanhamento",
      "example": "Três ações foram encerradas sem teste de eficácia.",
      "topics": [
        {
          "title": "Implementação",
          "concept": "Confirme evidência de entrega."
        },
        {
          "title": "Eficácia",
          "concept": "Compare resultados segundo critérios definidos."
        },
        {
          "title": "Revisão",
          "concept": "Escale bloqueios e atualize plano com fatos."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Simule reunião de análise crítica de SGI.",
      "topics": [
        {
          "title": "Painel",
          "concept": "Apresente entradas, fontes e limitações."
        },
        {
          "title": "Ata",
          "concept": "Registre decisões e plano de ação."
        },
        {
          "title": "Validação",
          "concept": "Consulte critérios específicos de cada norma e organização."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.iso.org/quality-management/principles"
    ]
  ]
},
  "qsms-091": {
  "title": "Gestão de Projetos aplicada ao QSMS",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Projeto fictício implanta processo de controle documental.",
      "topics": [
        {
          "title": "Projeto",
          "concept": "Esforço temporário para entregar resultado definido."
        },
        {
          "title": "Operação",
          "concept": "Atividade recorrente que recebe ou mantém entregas."
        },
        {
          "title": "Sucesso",
          "concept": "Combine escopo, prazo, custo, qualidade e requisitos QSMS."
        }
      ]
    },
    {
      "name": "Iniciação",
      "example": "Gestor propõe digitalização de registros.",
      "topics": [
        {
          "title": "Justificativa",
          "concept": "Expresse problema, benefício e restrições."
        },
        {
          "title": "Partes",
          "concept": "Identifique interessados e necessidades pertinentes."
        },
        {
          "title": "Autorização",
          "concept": "Documente objetivo, patrocinador e limites."
        }
      ]
    },
    {
      "name": "Escopo",
      "example": "Equipe discorda sobre funcionalidades do sistema.",
      "topics": [
        {
          "title": "Requisito",
          "concept": "Registre necessidade verificável e origem."
        },
        {
          "title": "Entregável",
          "concept": "Descreva resultado tangível com aceitação."
        },
        {
          "title": "Exclusão",
          "concept": "Declare o que não faz parte do projeto."
        }
      ]
    },
    {
      "name": "Planejamento",
      "example": "Projeto possui etapas dependentes.",
      "topics": [
        {
          "title": "EAP",
          "concept": "Decomponha entregas em partes administráveis."
        },
        {
          "title": "Sequência",
          "concept": "Identifique dependências e marcos."
        },
        {
          "title": "Estimativa",
          "concept": "Declare recursos, premissas e incerteza."
        }
      ]
    },
    {
      "name": "Riscos",
      "example": "Atraso e perda de dados são cenários possíveis.",
      "topics": [
        {
          "title": "Registro",
          "concept": "Relacione evento, causa, consequência e controle."
        },
        {
          "title": "Tratamento",
          "concept": "Defina ação e responsável com critério."
        },
        {
          "title": "Revisão",
          "concept": "Atualize riscos ao mudar escopo ou contexto."
        }
      ]
    },
    {
      "name": "Recursos e custos",
      "example": "Equipe dispõe de orçamento e disponibilidade limitados.",
      "topics": [
        {
          "title": "Estimativa",
          "concept": "Documente base de cálculo e condições."
        },
        {
          "title": "Linha de base",
          "concept": "Aprove plano conforme governança."
        },
        {
          "title": "Controle",
          "concept": "Compare realizado, previsto e variação."
        }
      ]
    },
    {
      "name": "Execução",
      "example": "Equipe inicia desenvolvimento após aprovação.",
      "topics": [
        {
          "title": "Comunicação",
          "concept": "Defina o que, quando e a quem informar."
        },
        {
          "title": "Qualidade",
          "concept": "Verifique entregáveis contra critérios aprovados."
        },
        {
          "title": "Segurança",
          "concept": "Preserve requisitos e autorização de atividades."
        }
      ]
    },
    {
      "name": "Monitoramento",
      "example": "Marco atrasado afeta entregas seguintes.",
      "topics": [
        {
          "title": "Progresso",
          "concept": "Use evidências de conclusão e indicadores pertinentes."
        },
        {
          "title": "Mudança",
          "concept": "Avalie impacto antes de aprovar alteração."
        },
        {
          "title": "Decisão",
          "concept": "Encaminhe bloqueios e ações a responsáveis."
        }
      ]
    },
    {
      "name": "Encerramento",
      "example": "Sistema foi entregue, mas há pendência documental.",
      "topics": [
        {
          "title": "Aceitação",
          "concept": "Obtenha evidência conforme critérios definidos."
        },
        {
          "title": "Transição",
          "concept": "Transfira responsabilidade, treinamento e materiais."
        },
        {
          "title": "Lições",
          "concept": "Registre aprendizados e itens em aberto."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Planeje implantação fictícia de painel QSMS.",
      "topics": [
        {
          "title": "Termo",
          "concept": "Descreva escopo, riscos e objetivos."
        },
        {
          "title": "Plano",
          "concept": "Liste entregas, recursos, prazos e governança."
        },
        {
          "title": "Encerramento",
          "concept": "Defina critérios verificáveis e responsáveis."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.pmi.org/pt-br/about/what-is-project-management"
    ]
  ]
},
  "qsms-092": {
  "title": "VSM – Mapeamento do Fluxo de Valor",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Emergência de retrabalho em fluxo administrativo fictício.",
      "topics": [
        {
          "title": "Valor",
          "concept": "Resultado reconhecido como útil ao cliente ou destinatário."
        },
        {
          "title": "Fluxo",
          "concept": "Conjunto de atividades, esperas e informações."
        },
        {
          "title": "VSM",
          "concept": "Visualiza condição atual e oportunidades de estado futuro."
        }
      ]
    },
    {
      "name": "Delimitação",
      "example": "Empresa oferece dois tipos de relatório.",
      "topics": [
        {
          "title": "Família",
          "concept": "Escolha resultados com etapas similares."
        },
        {
          "title": "Fronteira",
          "concept": "Defina início, fim e cliente."
        },
        {
          "title": "Equipe",
          "concept": "Inclua funções que conhecem trabalho real."
        }
      ]
    },
    {
      "name": "Estado atual",
      "example": "Pedido passa por quatro atividades.",
      "topics": [
        {
          "title": "Observação",
          "concept": "Registre sequência real e interrupções."
        },
        {
          "title": "Dados",
          "concept": "Colete tempos, volumes, retrabalho e filas."
        },
        {
          "title": "Informação",
          "concept": "Mostre como demanda e decisões são comunicadas."
        }
      ]
    },
    {
      "name": "Tempos",
      "example": "Processamento dura 40 minutos; espera soma 120.",
      "topics": [
        {
          "title": "Ciclo",
          "concept": "Tempo para completar operação em condições descritas."
        },
        {
          "title": "Lead time",
          "concept": "Tempo total atravessado, 160 minutos neste exemplo."
        },
        {
          "title": "Valor",
          "concept": "Investigue atividades úteis ao destinatário sem eliminar controles obrigatórios."
        }
      ]
    },
    {
      "name": "Demanda",
      "example": "Há 420 minutos disponíveis e demanda de 70 itens.",
      "topics": [
        {
          "title": "Takt",
          "concept": "420/70 resulta em 6 minutos por item."
        },
        {
          "title": "Capacidade",
          "concept": "Compare ritmo possível com demanda real."
        },
        {
          "title": "Limite",
          "concept": "Takt não define velocidade segura de trabalho ou elimina pausas."
        }
      ]
    },
    {
      "name": "Desperdícios",
      "example": "Documentos ficam em fila e são copiados.",
      "topics": [
        {
          "title": "Espera",
          "concept": "Identifique fila e causas de impedimento."
        },
        {
          "title": "Retrabalho",
          "concept": "Avalie falhas na origem do fluxo."
        },
        {
          "title": "Movimentação",
          "concept": "Verifique transferências desnecessárias."
        }
      ]
    },
    {
      "name": "Estado futuro",
      "example": "Equipe propõe reduzir aprovações duplicadas.",
      "topics": [
        {
          "title": "Objetivo",
          "concept": "Defina condição futura com resultado mensurável."
        },
        {
          "title": "Fluxo",
          "concept": "Reduza esperas preservando controles pertinentes."
        },
        {
          "title": "Teste",
          "concept": "Valide mudança em condições autorizadas."
        }
      ]
    },
    {
      "name": "Informação e puxada",
      "example": "Solicitações são produzidas antes da necessidade.",
      "topics": [
        {
          "title": "Sinal",
          "concept": "Defina informação que autoriza processamento."
        },
        {
          "title": "Limite",
          "concept": "Controle volume em andamento conforme capacidade."
        },
        {
          "title": "Interface",
          "concept": "Evite perda de rastreabilidade entre etapas."
        }
      ]
    },
    {
      "name": "Plano de transformação",
      "example": "Há três melhorias com dependências.",
      "topics": [
        {
          "title": "Prioridade",
          "concept": "Considere impacto, viabilidade e risco."
        },
        {
          "title": "Experimento",
          "concept": "Teste melhoria antes de expansão."
        },
        {
          "title": "Indicador",
          "concept": "Compare prazos e conformidade após mudança."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Mapeie fluxo fictício de emissão de relatório.",
      "topics": [
        {
          "title": "Mapa",
          "concept": "Mostre etapas, tempos e informações."
        },
        {
          "title": "Futuro",
          "concept": "Proponha melhoria e evidências necessárias."
        },
        {
          "title": "Revisão",
          "concept": "Valide benefício sem sacrificar requisitos QSMS."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.lean.org/lexicon-terms/value-stream-mapping/"
    ]
  ]
},
  "qsms-093": {
  "title": "Poka-Yoke – Prevenção de Erros",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Formulário fictício permite cadastro duplicado.",
      "topics": [
        {
          "title": "Poka-Yoke",
          "concept": "Método para prevenir erros ou facilitar detecção imediata."
        },
        {
          "title": "Erro",
          "concept": "Ação ou interpretação divergente da intenção ou requisito."
        },
        {
          "title": "Defeito",
          "concept": "Resultado que não atende ao critério estabelecido."
        }
      ]
    },
    {
      "name": "Análise do processo",
      "example": "Cadastro apresenta erros em campos semelhantes.",
      "topics": [
        {
          "title": "Passo",
          "concept": "Identifique localização e condição do erro."
        },
        {
          "title": "Frequência",
          "concept": "Registre volume e ocorrências sem atribuir culpa."
        },
        {
          "title": "Causa",
          "concept": "Examine desenho, informação e contexto."
        }
      ]
    },
    {
      "name": "Prevenção",
      "example": "Sistema aceita identificadores duplicados.",
      "topics": [
        {
          "title": "Restrição",
          "concept": "Projetar regra que impeça duplicação válida no escopo definido."
        },
        {
          "title": "Default",
          "concept": "Use valor inicial somente quando adequado e verificável."
        },
        {
          "title": "Limite",
          "concept": "Evite bloquear exceções legítimas sem procedimento."
        }
      ]
    },
    {
      "name": "Detecção",
      "example": "Registro pode ter campo vazio.",
      "topics": [
        {
          "title": "Alerta",
          "concept": "Informe divergência de modo claro e tempestivo."
        },
        {
          "title": "Critério",
          "concept": "Defina evidência esperada e condição de teste."
        },
        {
          "title": "Ação",
          "concept": "Encaminhe exceção a responsável autorizado."
        }
      ]
    },
    {
      "name": "Mecanismos",
      "example": "Tela contém duas opções de nomes semelhantes.",
      "topics": [
        {
          "title": "Diferenciação",
          "concept": "Separe informações e ações confundíveis."
        },
        {
          "title": "Sequência",
          "concept": "Verifique pré-requisitos antes de liberar passo pertinente."
        },
        {
          "title": "Contagem",
          "concept": "Confirme quantidade esperada em processo abstrato."
        }
      ]
    },
    {
      "name": "Projeto do controle",
      "example": "Regra existente gera muitos falsos alertas.",
      "topics": [
        {
          "title": "Usabilidade",
          "concept": "Teste compreensão e resposta do usuário."
        },
        {
          "title": "Robustez",
          "concept": "Inclua casos normais, fronteiras e exceções."
        },
        {
          "title": "Risco",
          "concept": "Evite ocultar falhas ou transferir risco para outra etapa."
        }
      ]
    },
    {
      "name": "Teste",
      "example": "Piloto fictício recebe dez casos válidos e cinco inválidos.",
      "topics": [
        {
          "title": "Aceitação",
          "concept": "Defina resultados esperados antes do teste."
        },
        {
          "title": "Falso aceite",
          "concept": "Caso inválido não bloqueado quando deveria."
        },
        {
          "title": "Falso bloqueio",
          "concept": "Caso válido impedido indevidamente."
        }
      ]
    },
    {
      "name": "Implantação",
      "example": "Melhoria de formulário exige revisão de procedimento.",
      "topics": [
        {
          "title": "Controle",
          "concept": "Registre versão, autorização e usuários afetados."
        },
        {
          "title": "Treinamento",
          "concept": "Explique comportamento e fluxo de exceções."
        },
        {
          "title": "Retorno",
          "concept": "Monitore erros e facilite relato de problemas."
        }
      ]
    },
    {
      "name": "Eficácia",
      "example": "Taxa de duplicidade diminui após controle.",
      "topics": [
        {
          "title": "Comparação",
          "concept": "Utilize períodos e denominadores equivalentes."
        },
        {
          "title": "Efeito colateral",
          "concept": "Verifique atraso ou contorno do mecanismo."
        },
        {
          "title": "Manutenção",
          "concept": "Atualize regra quando requisito mudar."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Proponha proteção contra erro em cadastro fictício.",
      "topics": [
        {
          "title": "Modelo",
          "concept": "Identifique erro, mecanismo e condições."
        },
        {
          "title": "Teste",
          "concept": "Liste casos esperados e evidências."
        },
        {
          "title": "Conclusão",
          "concept": "Indique limitações e necessidade de validação antes de uso real."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.lean.org/lexicon-terms/error-proofing/"
    ]
  ]
},
  "qsms-094": {
  "title": "Kaizen – Eventos de Melhoria",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Equipe quer reduzir devoluções de formulários.",
      "topics": [
        {
          "title": "Kaizen",
          "concept": "Melhoria contínua por aprendizagem e mudanças fundamentadas."
        },
        {
          "title": "Evento",
          "concept": "Oficina delimitada pode apoiar processo de melhoria."
        },
        {
          "title": "Limite",
          "concept": "Evento não substitui acompanhamento cotidiano."
        }
      ]
    },
    {
      "name": "Seleção do problema",
      "example": "Três problemas disputam recursos.",
      "topics": [
        {
          "title": "Critério",
          "concept": "Considere valor, risco e impacto mensurável."
        },
        {
          "title": "Escopo",
          "concept": "Delimite situação a tratar."
        },
        {
          "title": "Objetivo",
          "concept": "Defina resultado desejado e linha de base."
        }
      ]
    },
    {
      "name": "Preparação",
      "example": "Equipe programa encontro de melhoria.",
      "topics": [
        {
          "title": "Participação",
          "concept": "Inclua pessoas que executam e recebem trabalho."
        },
        {
          "title": "Dados",
          "concept": "Reúna observações, volumes e requisitos."
        },
        {
          "title": "Segurança",
          "concept": "Preserve controles e autorizações durante testes."
        }
      ]
    },
    {
      "name": "Estado atual",
      "example": "Processo contém espera e retrabalho.",
      "topics": [
        {
          "title": "Observação",
          "concept": "Descreva situação real sem culpabilização."
        },
        {
          "title": "Mapa",
          "concept": "Mostre fluxo, decisões e dificuldades."
        },
        {
          "title": "Causa",
          "concept": "Formule hipóteses verificáveis."
        }
      ]
    },
    {
      "name": "Ideias",
      "example": "Participantes sugerem alternativas diferentes.",
      "topics": [
        {
          "title": "Diversidade",
          "concept": "Considere experiência de diferentes papéis."
        },
        {
          "title": "Triagem",
          "concept": "Avalie viabilidade, risco e valor."
        },
        {
          "title": "Teste",
          "concept": "Escolha melhoria pequena e reversível quando apropriado."
        }
      ]
    },
    {
      "name": "Experimentação",
      "example": "Equipe simula novo formulário.",
      "topics": [
        {
          "title": "Hipótese",
          "concept": "Declare efeito esperado e critério."
        },
        {
          "title": "Piloto",
          "concept": "Teste em condições controladas e autorizadas."
        },
        {
          "title": "Dados",
          "concept": "Compare resultados com linha de base."
        }
      ]
    },
    {
      "name": "Implementação",
      "example": "Mudança reduz devoluções no piloto.",
      "topics": [
        {
          "title": "Padronização",
          "concept": "Altere documentos e fluxo após aprovação."
        },
        {
          "title": "Comunicação",
          "concept": "Verifique entendimento de usuários."
        },
        {
          "title": "Responsabilidade",
          "concept": "Defina acompanhamento e suporte."
        }
      ]
    },
    {
      "name": "Medição",
      "example": "Antes: 12/100 devolvidos; depois: 5/100.",
      "topics": [
        {
          "title": "Taxa",
          "concept": "Redução de 12% para 5%, sete pontos percentuais."
        },
        {
          "title": "Contexto",
          "concept": "Verifique comparabilidade de períodos e população."
        },
        {
          "title": "Eficácia",
          "concept": "Observe sustentabilidade e efeitos adversos."
        }
      ]
    },
    {
      "name": "Sustentação",
      "example": "Novo método volta a apresentar pequenas falhas.",
      "topics": [
        {
          "title": "Rotina",
          "concept": "Inclua revisão e verificação em processo regular."
        },
        {
          "title": "Aprendizagem",
          "concept": "Trate novos desvios como dados para melhoria."
        },
        {
          "title": "Revisão",
          "concept": "Ajuste padrão com governança."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Planeje evento Kaizen fictício de gestão de registros.",
      "topics": [
        {
          "title": "Plano",
          "concept": "Defina problema, agenda, participantes e dados."
        },
        {
          "title": "Teste",
          "concept": "Proponha experimento e critério."
        },
        {
          "title": "Entrega",
          "concept": "Documente melhoria, responsabilidades e verificação."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.lean.org/lexicon-terms/continuous-improvement/"
    ]
  ]
},
  "qsms-095": {
  "title": "Gestão Visual e Trabalho Padronizado",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Equipe executa cadastro com métodos diferentes.",
      "topics": [
        {
          "title": "Padrão",
          "concept": "Referência atual de execução para qualidade e aprendizagem."
        },
        {
          "title": "Visual",
          "concept": "Comunicação de condição esperada e desvio com clareza."
        },
        {
          "title": "Limite",
          "concept": "Padrão não dispensa competência nem análise de risco."
        }
      ]
    },
    {
      "name": "Observação",
      "example": "Dois trabalhadores usam caminhos diferentes no sistema.",
      "topics": [
        {
          "title": "Tarefa",
          "concept": "Identifique etapas e resultado necessário."
        },
        {
          "title": "Variabilidade",
          "concept": "Analise diferenças justificadas e problemas."
        },
        {
          "title": "Participação",
          "concept": "Inclua pessoas que conhecem trabalho real."
        }
      ]
    },
    {
      "name": "Sequência",
      "example": "Processo possui entrada, validação e fechamento.",
      "topics": [
        {
          "title": "Ordem",
          "concept": "Organize etapas conforme dependências e requisitos."
        },
        {
          "title": "Critério",
          "concept": "Indique condição necessária em cada decisão."
        },
        {
          "title": "Exceção",
          "concept": "Defina onde encaminhar situação não prevista."
        }
      ]
    },
    {
      "name": "Tempo e demanda",
      "example": "Fluxo fictício tem 240 min e demanda de 40 itens.",
      "topics": [
        {
          "title": "Takt",
          "concept": "6 min por item no exercício."
        },
        {
          "title": "Ciclo",
          "concept": "Observe tempo de execução e variabilidade."
        },
        {
          "title": "Limite",
          "concept": "Não use meta para remover pausas ou controles de segurança."
        }
      ]
    },
    {
      "name": "Trabalho em andamento",
      "example": "Cinco registros ficam aguardando revisão.",
      "topics": [
        {
          "title": "WIP",
          "concept": "Quantidade de trabalho iniciado e não concluído."
        },
        {
          "title": "Limite",
          "concept": "Defina capacidade compatível com fluxo e riscos."
        },
        {
          "title": "Visualização",
          "concept": "Mostre fila, bloqueio e responsável."
        }
      ]
    },
    {
      "name": "Quadro visual",
      "example": "Equipe possui status distintos para cada solicitação.",
      "topics": [
        {
          "title": "Estado",
          "concept": "Diferencie aguardando, em execução e concluído."
        },
        {
          "title": "Desvio",
          "concept": "Utilize indicação clara de impedimento e próximo passo."
        },
        {
          "title": "Atualização",
          "concept": "Defina responsável e frequência de manutenção."
        }
      ]
    },
    {
      "name": "Instrução de trabalho",
      "example": "Novo usuário precisa compreender sequência.",
      "topics": [
        {
          "title": "Texto",
          "concept": "Use linguagem direta e critérios observáveis."
        },
        {
          "title": "Imagem",
          "concept": "Use exemplo pertinente quando necessário."
        },
        {
          "title": "Revisão",
          "concept": "Confirme compreensão em prática simulada."
        }
      ]
    },
    {
      "name": "Mudanças",
      "example": "Nova função altera fluxo de aprovação.",
      "topics": [
        {
          "title": "Controle",
          "concept": "Atualize versão e comunique diferença relevante."
        },
        {
          "title": "Validação",
          "concept": "Teste processo e exceções autorizadas."
        },
        {
          "title": "Retirada",
          "concept": "Evite uso de versões ultrapassadas."
        }
      ]
    },
    {
      "name": "Auditoria e melhora",
      "example": "Equipe identifica que padrão não contempla exceção recorrente.",
      "topics": [
        {
          "title": "Observação",
          "concept": "Compare trabalho e referência com contexto."
        },
        {
          "title": "Causa",
          "concept": "Investigue por que desvio aparece."
        },
        {
          "title": "Melhoria",
          "concept": "Atualize padrão após análise e decisão."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Desenvolva padrão e quadro fictícios de cadastro.",
      "topics": [
        {
          "title": "Padrão",
          "concept": "Descreva sequência, critérios e exceções."
        },
        {
          "title": "Quadro",
          "concept": "Defina fluxo, responsáveis e bloqueios."
        },
        {
          "title": "Verificação",
          "concept": "Simule casos e revise sem remover controles."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.lean.org/lexicon-terms/standardized-work/"
    ]
  ]
},
  "qsms-096": {
  "title": "TPM e OEE – Fundamentos",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Equipamento fictício de processo administrativo apresenta paradas.",
      "topics": [
        {
          "title": "TPM",
          "concept": "Estratégia abrangente de participação e manutenção voltada ao desempenho do equipamento."
        },
        {
          "title": "OEE",
          "concept": "Combina disponibilidade, desempenho e qualidade sob definições específicas."
        },
        {
          "title": "Limite",
          "concept": "Indicador não substitui integridade ou requisitos de segurança."
        }
      ]
    },
    {
      "name": "Perdas",
      "example": "Máquina simulada apresenta parada, lentidão e itens rejeitados.",
      "topics": [
        {
          "title": "Disponibilidade",
          "concept": "Capta perdas de tempo de operação."
        },
        {
          "title": "Desempenho",
          "concept": "Capta diferença entre ritmo real e referência válida."
        },
        {
          "title": "Qualidade",
          "concept": "Capta proporção de resultados conformes."
        }
      ]
    },
    {
      "name": "Disponibilidade",
      "example": "Tempo planejado 480 min, parada 60 min.",
      "topics": [
        {
          "title": "Operação",
          "concept": "480−60=420 min neste exemplo."
        },
        {
          "title": "Índice",
          "concept": "420/480=87,5%."
        },
        {
          "title": "Denominador",
          "concept": "Declare tratamento de paradas e calendário planejado."
        }
      ]
    },
    {
      "name": "Desempenho",
      "example": "420 min de operação, 350 itens, ciclo ideal de 1 min/item.",
      "topics": [
        {
          "title": "Tempo ideal",
          "concept": "350 × 1=350 min."
        },
        {
          "title": "Índice",
          "concept": "350/420=83,33%."
        },
        {
          "title": "Referência",
          "concept": "Ciclo ideal deve ser tecnicamente adequado, não meta insegura."
        }
      ]
    },
    {
      "name": "Qualidade",
      "example": "Dos 350 itens simulados, 343 são conformes.",
      "topics": [
        {
          "title": "Índice",
          "concept": "343/350=98%."
        },
        {
          "title": "Rejeição",
          "concept": "Sete itens não conformes neste exemplo."
        },
        {
          "title": "Definição",
          "concept": "Especifique tratamento de retrabalho e classificação."
        }
      ]
    },
    {
      "name": "OEE",
      "example": "Combine os três índices anteriores.",
      "topics": [
        {
          "title": "Produto",
          "concept": "0,875 × 0,8333 × 0,98 ≈ 71,46%."
        },
        {
          "title": "Checagem",
          "concept": "343 min ideais de itens bons / 480 min produz mesmo resultado."
        },
        {
          "title": "Interpretação",
          "concept": "Identifique perdas sem usar meta universal."
        }
      ]
    },
    {
      "name": "Manutenção planejada",
      "example": "Ativo fictício tem ocorrências recorrentes.",
      "topics": [
        {
          "title": "Planejamento",
          "concept": "Estabeleça intervenções conforme requisitos técnicos e histórico."
        },
        {
          "title": "Competência",
          "concept": "Atividades exigem pessoal autorizado e condições seguras."
        },
        {
          "title": "Registro",
          "concept": "Preserve intervenções, testes e ocorrências."
        }
      ]
    },
    {
      "name": "Participação e cuidado",
      "example": "Operador identifica sinal de anomalia.",
      "topics": [
        {
          "title": "Observação",
          "concept": "Registre condição sem ultrapassar atribuições."
        },
        {
          "title": "Escalonamento",
          "concept": "Encaminhe ao responsável por integridade."
        },
        {
          "title": "Limite",
          "concept": "Participação não autoriza manutenção ou intervenção sem competência."
        }
      ]
    },
    {
      "name": "Melhoria",
      "example": "OEE melhora enquanto quantidade de reclamações aumenta.",
      "topics": [
        {
          "title": "Análise",
          "concept": "Examine qualidade dos dados e perdas específicas."
        },
        {
          "title": "Risco",
          "concept": "Não incentive ritmo ou disponibilidade à custa de segurança."
        },
        {
          "title": "Ação",
          "concept": "Proponha mudança fundamentada com revisão técnica."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Crie painel fictício de três componentes do OEE.",
      "topics": [
        {
          "title": "Cálculo",
          "concept": "Documente fontes, denominadores e exemplo."
        },
        {
          "title": "Plano",
          "concept": "Priorize perda comprovada e critério de eficácia."
        },
        {
          "title": "Limite",
          "concept": "Não aprova operação, manutenção ou aumento de velocidade."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.lean.org/lexicon-terms/total-productive-maintenance/"
    ]
  ]
},
  "qsms-097": {
  "title": "SMED – Redução de Tempo de Preparação",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Processo fictício troca configurações entre modelos de relatório.",
      "topics": [
        {
          "title": "SMED",
          "concept": "Método de reduzir tempo de preparação entre condições de produção."
        },
        {
          "title": "Meta",
          "concept": "Reduzir espera e desperdícios sem comprometer requisitos."
        },
        {
          "title": "Limite",
          "concept": "Não substituir procedimento de segurança, isolamentos ou autorizações."
        }
      ]
    },
    {
      "name": "Estado atual",
      "example": "Troca simulada demora 40 minutos.",
      "topics": [
        {
          "title": "Início e fim",
          "concept": "Defina marco observável de transição."
        },
        {
          "title": "Registro",
          "concept": "Observe sequência, tempos e recursos."
        },
        {
          "title": "Variabilidade",
          "concept": "Verifique diferenças entre trocas e condições."
        }
      ]
    },
    {
      "name": "Atividades internas e externas",
      "example": "Alguns dados podem ser preparados antes da transição.",
      "topics": [
        {
          "title": "Interna",
          "concept": "Atividade que exige estado de transição conforme processo."
        },
        {
          "title": "Externa",
          "concept": "Atividade que pode ocorrer fora desse estado, quando autorizada."
        },
        {
          "title": "Critério",
          "concept": "Classifique considerando condições e riscos reais."
        }
      ]
    },
    {
      "name": "Conversão",
      "example": "Equipe prepara modelos antes de alteração fictícia.",
      "topics": [
        {
          "title": "Antecipação",
          "concept": "Desloque preparação para condição autorizada quando viável."
        },
        {
          "title": "Validação",
          "concept": "Confirme que mudança não elimina requisito ou verificação."
        },
        {
          "title": "Controle",
          "concept": "Preserve identificação, versão e rastreabilidade."
        }
      ]
    },
    {
      "name": "Simplificação",
      "example": "Troca inclui busca de formulários e conferências duplicadas.",
      "topics": [
        {
          "title": "Organização",
          "concept": "Disponibilize recursos adequados previamente."
        },
        {
          "title": "Sequência",
          "concept": "Reduza espera por dependências justificadas."
        },
        {
          "title": "Padronização",
          "concept": "Documente método após avaliação."
        }
      ]
    },
    {
      "name": "Paralelização",
      "example": "Duas tarefas de preparação são independentes na simulação.",
      "topics": [
        {
          "title": "Dependência",
          "concept": "Verifique relações temporais e recursos compartilhados."
        },
        {
          "title": "Coordenação",
          "concept": "Analise interfaces e responsabilidades."
        },
        {
          "title": "Limite",
          "concept": "Simultaneidade exige avaliação de riscos e autorização local."
        }
      ]
    },
    {
      "name": "Qualidade e segurança",
      "example": "Nova configuração pode causar registro incorreto.",
      "topics": [
        {
          "title": "Verificação",
          "concept": "Defina critérios de aceite do primeiro resultado."
        },
        {
          "title": "Mudança",
          "concept": "Encaminhe alteração de método conforme processo aprovado."
        },
        {
          "title": "Proteção",
          "concept": "Não elimine controles críticos para reduzir tempo."
        }
      ]
    },
    {
      "name": "Teste",
      "example": "Piloto fictício reduz transição de 40 para 25 minutos.",
      "topics": [
        {
          "title": "Redução",
          "concept": "15 minutos, equivalente a 37,5% da referência."
        },
        {
          "title": "Comparação",
          "concept": "Verifique condições equivalentes."
        },
        {
          "title": "Conformidade",
          "concept": "Confirme resultado, não só tempo."
        }
      ]
    },
    {
      "name": "Sustentação",
      "example": "Equipe retorna ao método antigo quando há alta demanda.",
      "topics": [
        {
          "title": "Padrão",
          "concept": "Disponibilize referência atual e treinamento."
        },
        {
          "title": "Monitoramento",
          "concept": "Observe variabilidade, retrabalho e problemas."
        },
        {
          "title": "Revisão",
          "concept": "Ajuste método com evidências e governança."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Mapeie troca fictícia de modelo de relatório.",
      "topics": [
        {
          "title": "Mapa",
          "concept": "Registre tempos e classificação das etapas."
        },
        {
          "title": "Proposta",
          "concept": "Identifique preparação antecipada e teste permitido."
        },
        {
          "title": "Limite",
          "concept": "Não usar como procedimento real de troca industrial."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.lean.org/lexicon-terms/single-minute-exchange-of-die/"
    ]
  ]
},
  "qsms-098": {
  "title": "DOE – Planejamento de Experimentos",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Equipe quer comparar dois modelos de formulário.",
      "topics": [
        {
          "title": "DOE",
          "concept": "Planejamento estruturado de experimentos para estudar fatores e respostas."
        },
        {
          "title": "Objetivo",
          "concept": "Defina pergunta e critério de resultado."
        },
        {
          "title": "Segurança",
          "concept": "Utilize ambiente de teste e só altere fatores autorizados."
        }
      ]
    },
    {
      "name": "Fatores e resposta",
      "example": "Estudo fictício testa formato e tamanho de texto.",
      "topics": [
        {
          "title": "Fator",
          "concept": "Variável que o experimento altera deliberadamente."
        },
        {
          "title": "Nível",
          "concept": "Valor ou categoria de um fator."
        },
        {
          "title": "Resposta",
          "concept": "Medida observada, por exemplo tempo de preenchimento."
        }
      ]
    },
    {
      "name": "Desenho",
      "example": "Dois fatores têm dois níveis cada.",
      "topics": [
        {
          "title": "Fatorial",
          "concept": "Quatro combinações num desenho completo 2²."
        },
        {
          "title": "Ordem",
          "concept": "Randomize quando adequado para reduzir influência temporal."
        },
        {
          "title": "Replicação",
          "concept": "Repita unidades independentes para estimar variabilidade."
        }
      ]
    },
    {
      "name": "Bloqueio",
      "example": "Participantes possuem diferentes níveis de experiência.",
      "topics": [
        {
          "title": "Bloco",
          "concept": "Agrupe unidades conforme fator de perturbação relevante."
        },
        {
          "title": "Comparação",
          "concept": "Compare tratamentos levando bloco em conta."
        },
        {
          "title": "Limite",
          "concept": "Bloqueio não elimina todos os vieses."
        }
      ]
    },
    {
      "name": "Coleta",
      "example": "Experimento fictício utiliza formulários simulados.",
      "topics": [
        {
          "title": "Protocolo",
          "concept": "Defina tarefa, unidade experimental e método."
        },
        {
          "title": "Dados",
          "concept": "Registre resposta, combinação e condições."
        },
        {
          "title": "Integridade",
          "concept": "Preserve resultados, inclusive os inesperados."
        }
      ]
    },
    {
      "name": "Efeitos principais",
      "example": "Tempos médios com A baixo e alto são 10 e 8 min.",
      "topics": [
        {
          "title": "Efeito",
          "concept": "Diferença alto−baixo = −2 min no exemplo."
        },
        {
          "title": "Interpretação",
          "concept": "Nível alto está associado a menor média neste desenho."
        },
        {
          "title": "Incerteza",
          "concept": "Considere variabilidade e premissas antes de generalizar."
        }
      ]
    },
    {
      "name": "Interação",
      "example": "Efeito do formato muda conforme tamanho do texto.",
      "topics": [
        {
          "title": "Interação",
          "concept": "Efeito de fator depende do nível de outro."
        },
        {
          "title": "Gráfico",
          "concept": "Compare diferenças entre combinações."
        },
        {
          "title": "Decisão",
          "concept": "Não interprete efeito médio sozinho quando interação é importante."
        }
      ]
    },
    {
      "name": "Análise estatística",
      "example": "Desenho possui medidas com diferentes dispersões.",
      "topics": [
        {
          "title": "Modelo",
          "concept": "Escolha análise compatível com desenho e finalidade."
        },
        {
          "title": "Resíduos",
          "concept": "Examine adequação das premissas."
        },
        {
          "title": "Intervalo",
          "concept": "Informe incerteza e relevância prática além de significância."
        }
      ]
    },
    {
      "name": "Confirmação",
      "example": "Combinação promissora foi escolhida em piloto.",
      "topics": [
        {
          "title": "Experimento",
          "concept": "Teste resultado em amostra independente autorizada."
        },
        {
          "title": "Critério",
          "concept": "Compare com requisito e objetivo definidos."
        },
        {
          "title": "Limite",
          "concept": "Não extrapole para níveis e condições não estudados."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Planeje DOE fictício 2² de preenchimento de documentos.",
      "topics": [
        {
          "title": "Matriz",
          "concept": "Defina fatores, níveis, resposta e randomização."
        },
        {
          "title": "Análise",
          "concept": "Calcule médias e efeitos didáticos."
        },
        {
          "title": "Validação",
          "concept": "Proponha confirmação sem realizar experimento operacional arriscado."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://www.itl.nist.gov/div898/handbook/toolaids/pff/E-Handbook.pdf"
    ]
  ]
},
  "qsms-099": {
  "title": "Gestão de Custos da Qualidade (COQ/COPQ)",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Empresa fictícia apura custos associados a qualidade.",
      "topics": [
        {
          "title": "COQ",
          "concept": "Organiza recursos de prevenção, avaliação e custos de falhas."
        },
        {
          "title": "COPQ",
          "concept": "Costuma destacar custos de qualidade inadequada; declare definição adotada."
        },
        {
          "title": "Objetivo",
          "concept": "Apoiar decisões sem reduzir controles obrigatórios."
        }
      ]
    },
    {
      "name": "Prevenção",
      "example": "Equipe investe em padronização e capacitação.",
      "topics": [
        {
          "title": "Categoria",
          "concept": "Custos de evitar falhas antes da ocorrência."
        },
        {
          "title": "Exemplo",
          "concept": "Desenvolvimento de método e treinamento pertinente."
        },
        {
          "title": "Registro",
          "concept": "Associe despesa à finalidade com critério documentado."
        }
      ]
    },
    {
      "name": "Avaliação",
      "example": "Produtos fictícios passam por conferência.",
      "topics": [
        {
          "title": "Categoria",
          "concept": "Recursos usados para verificar conformidade."
        },
        {
          "title": "Exemplo",
          "concept": "Tempo de inspeção, testes e verificação."
        },
        {
          "title": "Limite",
          "concept": "Não trate toda avaliação como desperdício eliminável."
        }
      ]
    },
    {
      "name": "Falhas internas",
      "example": "Resultado divergente é identificado antes de entrega.",
      "topics": [
        {
          "title": "Categoria",
          "concept": "Consequências internas de não conformidade."
        },
        {
          "title": "Exemplo",
          "concept": "Retrabalho, descarte e nova inspeção atribuíveis."
        },
        {
          "title": "Estimativa",
          "concept": "Evite contagem dupla entre departamentos."
        }
      ]
    },
    {
      "name": "Falhas externas",
      "example": "Cliente recebe documento incorreto.",
      "topics": [
        {
          "title": "Categoria",
          "concept": "Custos de falha após entrega conforme definição."
        },
        {
          "title": "Exemplo",
          "concept": "Correção, devolução e atendimento de reclamação."
        },
        {
          "title": "Limite",
          "concept": "Não estime multas ou responsabilidade sem evidência."
        }
      ]
    },
    {
      "name": "Coleta de dados",
      "example": "Custos incluem horas e materiais.",
      "topics": [
        {
          "title": "Hora",
          "concept": "Use taxa aprovada e tempo efetivamente registrado."
        },
        {
          "title": "Material",
          "concept": "Vincule quantidade e custo documentados."
        },
        {
          "title": "Apropriação",
          "concept": "Declare premissas e critérios de rateio."
        }
      ]
    },
    {
      "name": "Cálculo",
      "example": "Valores fictícios: prevenção 2 mil, avaliação 1 mil, falhas internas 3 mil e externas 4 mil.",
      "topics": [
        {
          "title": "Total",
          "concept": "COQ=10 mil sob classificação adotada."
        },
        {
          "title": "COPQ",
          "concept": "Falhas internas e externas somam 7 mil neste método."
        },
        {
          "title": "Proporção",
          "concept": "7/10 = 70% do COQ, não percentual de receita."
        }
      ]
    },
    {
      "name": "Priorização",
      "example": "Duas causas geram custos distintos.",
      "topics": [
        {
          "title": "Pareto",
          "concept": "Ordene categorias de perdas com mesma base."
        },
        {
          "title": "Risco",
          "concept": "Considere consequências não financeiras e conformidade."
        },
        {
          "title": "Ação",
          "concept": "Priorize causa comprovada e custo evitável."
        }
      ]
    },
    {
      "name": "Benefício",
      "example": "Investimento fictício 1 mil reduz perdas estimadas de 3 mil.",
      "topics": [
        {
          "title": "Resultado",
          "concept": "Benefício líquido hipotético 2 mil no período considerado."
        },
        {
          "title": "Validação",
          "concept": "Confirme economia efetivamente realizada e custos adicionais."
        },
        {
          "title": "Limite",
          "concept": "Não trate estimativa como ganho recebido ou previsão garantida."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Crie planilha fictícia de COQ e COPQ.",
      "topics": [
        {
          "title": "Cadastro",
          "concept": "Classifique custos, unidades, período e fonte."
        },
        {
          "title": "Painel",
          "concept": "Apresente totais, proporções e incerteza."
        },
        {
          "title": "Decisão",
          "concept": "Proponha melhoria sem retirar controles necessários."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://asq.org/quality-resources/cost-of-quality"
    ]
  ]
},
  "qsms-100": {
  "title": "Excel e Power BI aplicados aos Indicadores do SGI",
  "hours": 8,
  "modules": [
    {
      "name": "Estrutura dos dados",
      "example": "Planilha fictícia reúne ocorrências mensais e unidades.",
      "topics": [
        {
          "title": "Tabela",
          "concept": "Uma linha por unidade de registro definida."
        },
        {
          "title": "Chave",
          "concept": "Utilize identificador consistente e verifique duplicidade."
        },
        {
          "title": "Tipos",
          "concept": "Padronize datas, números e categorias antes da análise."
        }
      ]
    },
    {
      "name": "Limpeza",
      "example": "Arquivo contém grafias distintas e campos vazios.",
      "topics": [
        {
          "title": "Transformação",
          "concept": "Corrija categorias com tabela de correspondência documentada."
        },
        {
          "title": "Nulos",
          "concept": "Diferencie ausência, zero e não aplicável."
        },
        {
          "title": "Histórico",
          "concept": "Preserve dados originais e passos de transformação."
        }
      ]
    },
    {
      "name": "Excel e fórmulas",
      "example": "Dados fictícios contêm 5 desvios em 200 registros.",
      "topics": [
        {
          "title": "Proporção",
          "concept": "5/200=2,5%."
        },
        {
          "title": "Referência",
          "concept": "Diferencie endereço relativo e absoluto ao copiar fórmulas."
        },
        {
          "title": "Validação",
          "concept": "Teste denominador zero e valores ausentes sem ocultar erros."
        }
      ]
    },
    {
      "name": "Tabelas dinâmicas",
      "example": "Gestor quer comparar mês e unidade.",
      "topics": [
        {
          "title": "Linhas e colunas",
          "concept": "Use dimensões coerentes com comparação."
        },
        {
          "title": "Agregação",
          "concept": "Selecione contagem, soma ou outra medida adequada."
        },
        {
          "title": "Filtros",
          "concept": "Declara escopo e mantenha total reconciliado."
        }
      ]
    },
    {
      "name": "Power Query",
      "example": "Mensalmente chegam arquivos de estrutura semelhante.",
      "topics": [
        {
          "title": "Consulta",
          "concept": "Registre passos reprodutíveis de importação e tratamento."
        },
        {
          "title": "Tipos",
          "concept": "Garanta interpretação correta de datas e separadores locais."
        },
        {
          "title": "Atualização",
          "concept": "Teste mudanças de esquema antes de consolidar."
        }
      ]
    },
    {
      "name": "Modelo Power BI",
      "example": "Planilha inclui fatos e cadastros de unidades.",
      "topics": [
        {
          "title": "Fato",
          "concept": "Armazena ocorrências e medidas no nível de detalhe definido."
        },
        {
          "title": "Dimensão",
          "concept": "Descreve atributos utilizados em filtros."
        },
        {
          "title": "Relacionamento",
          "concept": "Verifique cardinalidade e chaves para evitar duplicação."
        }
      ]
    },
    {
      "name": "Medidas",
      "example": "Painel possui ocorrências e total de registros.",
      "topics": [
        {
          "title": "DAX",
          "concept": "Utilize medida de divisão com tratamento explícito de denominador zero, como DIVIDE."
        },
        {
          "title": "Contexto",
          "concept": "Filtros alteram conjunto de dados usado no cálculo."
        },
        {
          "title": "Validação",
          "concept": "Compare medida com cálculo manual em subgrupos."
        }
      ]
    },
    {
      "name": "Visualização",
      "example": "Dashboard apresenta indicadores de diferentes unidades.",
      "topics": [
        {
          "title": "Visual",
          "concept": "Escolha gráfico adequado à série ou comparação."
        },
        {
          "title": "Metas",
          "concept": "Mostre referência, unidade, período e fonte."
        },
        {
          "title": "Limite",
          "concept": "Não misture escalas nem interprete gráfico sem denominadores."
        }
      ]
    },
    {
      "name": "Publicação e privacidade",
      "example": "Dashboard inclui dados fictícios e será compartilhado.",
      "topics": [
        {
          "title": "Acesso",
          "concept": "Configure permissões conforme público e dados autorizados."
        },
        {
          "title": "Atualização",
          "concept": "Verifique disponibilidade e qualidade das fontes."
        },
        {
          "title": "Proteção",
          "concept": "Não publique dados pessoais ou confidenciais sem autorização."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Construa painel fictício com ocorrência, taxa e evolução mensal.",
      "topics": [
        {
          "title": "Base",
          "concept": "Estruture tabelas, tipos, chaves e dados de exemplo."
        },
        {
          "title": "Medidas",
          "concept": "Apresente fórmulas, critérios e validação manual."
        },
        {
          "title": "Entrega",
          "concept": "Defina filtros, atualização e limites sem afirmar integração real."
        }
      ]
    }
  ],
  "references": [
    [
      "Referência técnica de apoio; conferir revisão vigente para aplicação",
      "https://learn.microsoft.com/power-bi/connect-data/service-excel-workbook-files"
    ]
  ]
}
,
  "qsms-002": {
  "title": "Análise Preliminar de Riscos e Análise Preliminar de Perigos (APR / APP)",
  "hours": 8,
  "modules": [
    {
      "name": "Fundamentos",
      "example": "Uma equipe fictícia avalia preparação de atividade administrativa e acesso ao local de trabalho.",
      "topics": [
        {
          "title": "Perigo",
          "concept": "Identifique fonte ou situação com potencial de dano."
        },
        {
          "title": "Risco",
          "concept": "Analise possibilidade e consequência considerando condições de exposição."
        },
        {
          "title": "Limite",
          "concept": "A APR/APP apoia planejamento e não constitui autorização ou substituto de avaliação competente."
        }
      ]
    },
    {
      "name": "Escopo",
      "example": "Atividade fictícia inclui preparação, conferência e encerramento.",
      "topics": [
        {
          "title": "Tarefa",
          "concept": "Defina sequência, fronteiras e finalidade sem deixar interfaces implícitas."
        },
        {
          "title": "Pessoas",
          "concept": "Identifique grupos potencialmente expostos e responsáveis legítimos."
        },
        {
          "title": "Condição",
          "concept": "Registre ambiente, equipamentos, mudanças e premissas pertinentes."
        }
      ]
    },
    {
      "name": "Reconhecimento",
      "example": "Equipe observa área com circulação de pessoas e materiais.",
      "topics": [
        {
          "title": "Fonte",
          "concept": "Identifique origem do perigo vinculada a cada etapa."
        },
        {
          "title": "Evento",
          "concept": "Formule como perda de controle pode ocorrer."
        },
        {
          "title": "Consequência",
          "concept": "Descreva possível efeito sem presumir gravidade não avaliada."
        }
      ]
    },
    {
      "name": "Evidências",
      "example": "Documentação disponível não confirma condição atual.",
      "topics": [
        {
          "title": "Inspeção",
          "concept": "Reúna observações e registros autorizados, sem se expor a risco."
        },
        {
          "title": "Consulta",
          "concept": "Inclua trabalhadores e responsáveis pela atividade."
        },
        {
          "title": "Lacuna",
          "concept": "Registre incerteza e encaminhe avaliação antes de decisão."
        }
      ]
    },
    {
      "name": "Avaliação preliminar",
      "example": "Equipe utiliza escalas didáticas de probabilidade e consequência.",
      "topics": [
        {
          "title": "Critério",
          "concept": "Defina método documentado e limites de aplicação."
        },
        {
          "title": "Classificação",
          "concept": "Justifique resultado com base em contexto e controles existentes."
        },
        {
          "title": "Limite",
          "concept": "Matriz fictícia não determina aceitabilidade de risco real."
        }
      ]
    },
    {
      "name": "Hierarquia de controle",
      "example": "Condição fictícia pode ser eliminada ao redesenhar processo.",
      "topics": [
        {
          "title": "Eliminação",
          "concept": "Avalie possibilidade de remover fonte ou exposição."
        },
        {
          "title": "Engenharia",
          "concept": "Considere controle coletivo conforme projeto e avaliação técnica."
        },
        {
          "title": "Demais controles",
          "concept": "Integre medidas organizacionais e EPI adequado sem substituir controles superiores."
        }
      ]
    },
    {
      "name": "Interfaces",
      "example": "Duas equipes compartilham recurso e área de circulação.",
      "topics": [
        {
          "title": "SIMOPS",
          "concept": "Identifique interação entre atividades simultâneas."
        },
        {
          "title": "Responsabilidade",
          "concept": "Defina função que confirma compatibilidade e controles."
        },
        {
          "title": "Mudança",
          "concept": "Reavalie impacto com autoridade competente antes de executar."
        }
      ]
    },
    {
      "name": "Comunicação e assimilação",
      "example": "Equipe recebe análise com condições e controles definidos.",
      "topics": [
        {
          "title": "Clareza",
          "concept": "Utilize termos vinculados à atividade e critérios observáveis."
        },
        {
          "title": "Verificação",
          "concept": "Confirme compreensão de riscos, limites e forma de encaminhar dúvidas."
        },
        {
          "title": "Registro",
          "concept": "Documente participação e resultados sem confundir assinatura com entendimento."
        }
      ]
    },
    {
      "name": "Revisão e acompanhamento",
      "example": "Condição real difere de premissa original da análise.",
      "topics": [
        {
          "title": "Gatilho",
          "concept": "Trate alterações, desvios e novas informações conforme procedimento local."
        },
        {
          "title": "Validação",
          "concept": "Confirme controles e autorizações pertinentes por responsável competente."
        },
        {
          "title": "Aprendizagem",
          "concept": "Atualize análise com evidências de campo e lições verificadas."
        }
      ]
    },
    {
      "name": "Projeto",
      "example": "Monte APR/APP exclusivamente fictícia para conferência documental em área administrativa.",
      "topics": [
        {
          "title": "Registro",
          "concept": "Separe etapa, perigo, evento, consequência, controle e evidência."
        },
        {
          "title": "Plano",
          "concept": "Defina perguntas, lacunas e responsabilidades de validação."
        },
        {
          "title": "Limite",
          "concept": "Material acadêmico não habilita execução, seleção de proteção ou aprovação de risco real."
        }
      ]
    }
  ],
  "references": [
    [
      "HSE – etapas de gestão de risco",
      "https://www.hse.gov.uk/simple-Health-Safety/risk/steps-needed-to-manage-risk.htm"
    ]
  ]
}
};
