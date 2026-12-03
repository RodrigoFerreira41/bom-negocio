# Meta comercial — 07/12/2026

Data desejada pelo proprietário: 07/12/2026, horário America/Sao_Paulo. Meta condicionada à entrega e validação, sem abertura automática por calendário.

Auditor Interno SGI: R$ 499,00, certificado incluído após aprovação. Não aplicar taxa adicional de R$ 30,00. Planos e demais cursos permanecem com as condições já aprovadas.

## Produção audiovisual

42 roteiros autorais e planos de cenas preparados a partir da edição existente. Roteiros são primeira versão editorial, não validação normativa nem vídeos finalizados. Cobrem os sete módulos, começando por Fundamentos, estrutura harmonizada e integração. Duração estimada separada da duração real. Não converter tempo de estudo proposto em horas de vídeo.

Narração pt-BR gerada para m1-a01, m1-a02 e m1-a03 com a voz pública Lucilene, ID e808da2329754929803c8bd98dc36857. Na tentativa de m1-a04, o HeyGen retornou HTTP 402, insufficient_credit, sem possibilidade de retry. Produção interrompida nessa etapa, sem nova chamada de síntese ou contratação. A consulta da conta informa plano Free e ainda três vídeos no contador de geração de vídeo, que é distinto da cota de fala esgotada. Não inferir que esses três vídeos permitem narrar as 39 aulas restantes.

Revisão técnica, pronúncia e audição integral permanecem pendentes. Os arquivos renderizados devem ser identificados como preliminares. Publicação da formação comercial completa permanece bloqueada. Falta hospedagem privada de vídeo autorizada e testada para as aulas comerciais.

## Mercado Pago

O proprietário informou já possuir conta. Ainda não foi verificada a titularidade, a habilitação para recebimentos, os meios efetivamente disponíveis, as tarifas ou a conta de destino de retiradas. Nenhum depósito, transferência ou compra foi executado.

Implementação preparada em `server/academy/mercadopago.js`, com preferências de checkout hospedado, valor fixo calculado no servidor, assinatura HMAC oficial e consulta autenticada do pagamento. Notificação não depende de cookie ou Origin. Somente a rota exata de webhook tem essa exceção, e exige assinatura válida. Retorno de checkout e captura de tela não liberam acesso.

Migração aditiva `0003_academy_payments.sql` ainda não aplicada em produção. Direitos por pagamento, usuário, curso e edição. Pagamento sandbox não concede direito de produção. Eventos duplicados não multiplicam direitos. Reembolso ou contestação bloqueiam o direito correspondente sem apagar progresso nem direitos anteriores. Reembolso efetivo e decisão sobre certificado já emitido exigem operação e política próprias, ainda pendentes de validação.

### Configuração segura necessária

1. No painel oficial do Mercado Pago, verificar conta do titular e aplicação, credenciais de teste e de produção e Webhooks. Nunca enviar senhas ou tokens pelo chat, nem gravá-los em Git ou assets.
2. No ambiente privado do Worker, guardar MP_ACCESS_TOKEN e MP_WEBHOOK_SECRET como secrets. Configurar MP_COLLECTOR_ID com o identificador da conta proprietária. Confirmar que a resposta da API corresponde a esse recebedor.
3. Aplicar e conferir a migração aditiva com backup prévio. Preservar usuários e tabelas existentes.
4. Primeiro, MP_ENVIRONMENT=test e ACADEMY_PAYMENTS_TEST_ENABLED=true. Endpoint administrativo de teste exige sessão do proprietário e MFA. Nenhum direito comercial é concedido por esse fluxo.
5. Configurar Webhook para https://bomnegocioia.com.br/api/academy/payments/mercadopago/webhook, evento payment. Validar assinatura, estado consultado, valor, moeda, recebedor, referência e edição. Uma integração para múltiplos meios combinados não está implementada, portanto não habilitar essa modalidade sem conciliação adicional.
6. Conferir no checkout real da conta a disponibilidade de Pix, cartão e boleto, expiração, recusa, repetição, reembolso e disputa. Testes unitários usam dados sintéticos, não equivalem a liquidação real. Compra ou transferência real depende de ação financeira autorizada do titular no ambiente apropriado.
7. Somente após o curso completo: ACADEMY_RELEASE_APPROVED=true, ACADEMY_FLIPBOOK_RELEASE_APPROVED=true, ACADEMY_HOURS_VALIDATED=40 após piloto real e LEGAL_READY=true. A revisão e a liberação do material em flipbook precisam ser comprovadas. Vídeos são complementares. Não preencher flags sem evidência.
8. Após testes financeiros reais: ACADEMY_PAYMENT_VALIDATED=true, MP_ENVIRONMENT=production e ACADEMY_PAYMENTS_ENABLED=true. Não ativados nesta etapa.
9. Recebimento e retirada são configurações da conta Mercado Pago. O titular deve confirmar os dados bancários diretamente no provedor. Não mudar beneficiário pela interface pública da Academia.

### Fontes oficiais consultadas em 02/12/2026

- https://www.mercadopago.com.br/developers/pt/reference/online-payments/checkout-pro-preferences/create-preference/post
- https://www.mercadopago.com.br/developers/pt/docs/checkout-pro-preferences/payment-notifications
- https://www.mercadopago.com.br/developers/pt/docs/checkout-pro-preferences/additional-content/credentials

## Prioridades até a data pretendida

02/12: Roteiros, produção possível, preparação do checkout e registro dos bloqueios.
03–04/12: Resolver recurso de narração, completar produção e hospedar os 42 vídeos com acesso protegido. Datas são planejamento, não trabalho agendado ou executado.
05/12: Revisão técnica, materiais, avaliações e piloto acadêmico, conforme recursos disponíveis.
06/12: Testes ponta a ponta acadêmicos, financeiros e móveis, privacidade e recebimento.
07/12: Liberar somente se todos os critérios estiverem comprovados. Caso contrário, manter demonstração e informar nova previsão real.

### Evidência da execução

85 testes locais passaram, incluindo seis novos testes financeiros com dados sintéticos. Verificação de sintaxe aprovada. Nenhum teste de liquidação real foi realizado. Três arquivos MP4 preliminares renderizados em 1920 × 1080, 24 fps, com áudio AAC e legendas derivadas dos timestamps reais. Decodificação integral sem erros. Durações aproximadas: 3min22s, 1min44s e 1min35s. Quadros representativos conferidos visualmente, sem audição integral ou validação normativa alegada.

A tentativa de agendar conferência em 07/12 foi recusada pelo limite do plano, cinco tarefas ativas. Nenhuma nova automação foi criada e as cinco existentes foram preservadas. A data neste documento não significa tarefa agendada ou garantia de abertura da venda.


## Continuidade autorizada — 02/12/2026

Proprietário reafirmou a programação de inauguração em 07/12 com os vídeos. Confirmado manifesto atual: 42 aulas, três vídeos preliminares preservados e 39 sem narração. Roteiro de retomada: m1-a04, Integração sem perda de especificidade.

Conta Clipchamp autenticada e painel inicial acessível. Ao abrir Conversão de texto em fala, o editor mostrou: “O Clipchamp parou de responder. Tente atualizar ou voltar e reabrir o seu projeto.” Uma atualização foi tentada, sem recuperação do editor. Nenhuma nova narração ou videoaula foi gerada; não contabilizar projeto vazio como entrega. A falha não comprova bloqueio de automação nem indisponibilidade geral do serviço.

Atualizada a tarefa existente Publicar cursos QSMS, mantendo sua execução diária às 08:00 America/Sao_Paulo e o cronograma temático, para avançar também as videoaulas até 07/12 e conferir a liberação nessa data. Não foi criada tarefa duplicada. A execução futura depende dos acessos e recursos disponíveis, sem garantia de sessão persistente ou conclusão. Mantidos revisão técnica, materiais, avaliações, hospedagem privada e validação financeira como pendências reais. Preço vigente do Auditor: R$ 499,00, certificado incluído após aprovação.
