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
  }
};
