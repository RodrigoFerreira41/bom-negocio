# Academia do SGI - Pendências e verificação

## Implementação desta etapa

- Certificados pagos do Auditor e dos temáticos com integração financeira: Servidor exige prazo integral de sete dias após o marco mais tardio entre registro financeiro confirmado, criação do pedido e início do acesso. A data vem exclusivamente do servidor e da notificação autenticada do provedor.
- Reconciliação que atualize a data financeira pode estender a espera de forma conservadora; nunca antecipá-la. Não usar comprovante enviado pelo aluno.
- Retornar certificateReleaseAt no painel de elegibilidade; razões incluem data em Brasília.
- Protocolo de cancelamento aberto/em atendimento suspende nova emissão enquanto é analisado. Verificação conservadora por conta, sem pressupor que o robô concluiu um reembolso.
- Emissão temática confere novamente elegibilidade no servidor, sem confiar em estado anterior fornecido pelo chamador.
- Cadastro exige versões explícitas dos termos e privacidade 2026-12-05. Requisições com versão antiga ou ausente devem recarregar o formulário, sem aceite silencioso.
- Nome da Academia do SGI no e-mail transacional de reset. Nenhuma caixa de e-mail ou conta externa foi criada.

## Evidências locais

195 testes aprovados, incluindo fronteiras do prazo, início de acesso posterior ao pagamento, cancelamento, revogação financeira, isolamento de aluno/edição, dados ausentes, indisponibilidade de banco, estado forjado e versões legais antigas. Verificações de sintaxe e diff aprovadas.

## Pendências preservadas

- Cadastro público e transacionais: Remetente, entrega real, contato externo, revisão jurídica e liberação operacional não verificados.
- Curso gratuito por CPF com emissão automática: Ainda depende da integração da concessão gratuita com avaliação e certificado. Não confundir regra publicada com execução concluída. Preservar registros antigos.
- Planos de 1/6/12 meses: Checkout e permissões ainda não implementados de ponta a ponta. Critério da franquia mensal, relação com curso gratuito e emissão posterior à expiração aguardam decisão.
- Auditor avulso: Prazo de acesso entre 6 e 12 meses ainda sem escolha.
- Mercado Pago: Configuração do titular, juros, Pix/cartão e teste real pendentes. Nenhuma cobrança ativada.
- Material do Auditor: 30 módulos, 300 páginas e 40 horas são meta; conteúdo e PDFs finais ainda pendentes.
- Conformidade LGPD completa, segurança e restauração: Sem declaração de conclusão por testes locais.

Esta etapa não modifica matrículas, certificados emitidos ou dados de produção. Não aplica migrações nem abre contratação.
