# Mercado Pago - configuração pendente

Em 04/12/2026 o proprietário confirmou que a integração não está configurada. Emissor e signatário declarados: Rodrigo Santos Ferreira. Isso não equivale a validação jurídica nem a identificação da conta recebedora.

O código existente usa Checkout Pro por preferências e consulta de payments. Não trocar silenciosamente para Orders API. Referências oficiais: https://www.mercadopago.com.br/developers/en/docs/checkout-pro-preferences/additional-content/credentials e https://www.mercadopago.com.br/developers/pt/docs/checkout-pro-orders/resources/notifications/webhooks . A referência de webhooks descreve notificações de payment; conferir a seção correspondente à integração existente antes de ativar.

Configuração necessária no Worker bom-negocio, pelo proprietário em canal seguro: MP_ACCESS_TOKEN, MP_WEBHOOK_SECRET e MP_COLLECTOR_ID. O primeiro e o segundo devem ser segredos do servidor, nunca enviados por conversa, gravados em wrangler.jsonc ou publicados no GitHub. Referência de configuração segura: https://developers.cloudflare.com/workers/configuration/secrets/ . MP_ENVIRONMENT distingue test e production; não usar credenciais reais como se fossem de teste.

Notificação existente: https://www.bomnegocioia.com.br/api/academy/payments/mercadopago/webhook . Confirmar o recebimento, assinatura, consulta autenticada ao provedor e correspondência do recebedor, produto, edição, valor, moeda e situação. Não aceitar sucesso no navegador como confirmação financeira.

Antes de cobrar certificado dos cursos 009/010, integrar os respectivos pedidos e direitos de emissão ao reconciliador existente com isolamento por curso/edição, migração aditiva, idempotência e reembolso. Nesta revisão, os endpoints de cobrança e emissão desses cursos permanecem bloqueados explicitamente; o fato de haver provas no servidor não libera pagamento.

Depois da configuração: Validar em ambiente de testes os estados pendente, recusado, expirado, confirmado, duplicado e reembolso; testar entrega de webhook e preservação de direitos. Transação real exige autorização específica com valor e finalidade, sem compra automática. Não marcar PAYMENT_VALIDATED, LEGAL_READY ou liberação comercial para contornar pendências.
