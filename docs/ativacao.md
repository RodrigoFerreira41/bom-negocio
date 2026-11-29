# Dependências para ativação operacional

## Situação em 29/11/2026

O repositório existente continha somente README, página estática e configuração de assets Cloudflare. Esta entrega mantém a mesma infraestrutura e adiciona a central local. Não há dados remotos ou funcionalidades anteriores de autenticação a migrar no código encontrado.

## Contas e dados

Antes de aceitar cadastros: escolher autenticação, armazenamento e política de retenção; implementar validação de sessão no servidor, autorização por usuário e recuperação de acesso. Não disponibilizar painel administrativo por simples ocultação de botões. Implementar testes de isolamento entre usuários antes da ativação.

## Integrações de IA

Cada integração exige conta de desenvolvedor, verificação contratual, modelo identificado, credencial em secret do servidor e orçamento autorizado. A credencial não deve ser recebida por esta interface estática.

Implementar gateway autenticado no servidor, limites de requisições e tamanho de entrada, reserva e reconciliação de franquia, idempotência, medição por fornecedor e bloqueio por teto de gastos. Não enviar conteúdo a um provedor alternativo sem observar a opção de privacidade do usuário.

Inicialmente, seleção automática por regras documentadas; comparação somente após estimativa e confirmação do consumo múltiplo. Uploads exigem validação de formato/tamanho, isolamento, retenção e integração compatível.

### Referências oficiais para diligência

| Fornecedor | Origem empresarial | Referência | Situação |
| --- | --- | --- | --- |
| Maritaca / Sabiá | Brasil | https://docs.maritaca.ai/pt/introducao e https://www.maritaca.ai/api/ | API documentada; contrato, plano e credenciais pendentes |
| Anthropic / Claude | Estados Unidos | https://www.anthropic.com/legal/commercial-terms | Termos contemplam produtos para usuários finais, sujeitos às demais condições; conta e credenciais pendentes |
| Google / Gemini | Estados Unidos | https://ai.google.dev/gemini-api/terms | Verificar todas as restrições e o tratamento de dados da modalidade escolhida; não usar dados pessoais ou confidenciais nas modalidades gratuitas que o proíbam |
| DeepSeek | China | https://cdn.deepseek.com/policies/en-US/deepseek-open-platform-terms-of-service.html | Plataforma contempla integração para usuários externos; revisar termos complementares, marcas, dados e credenciais |
| Perplexity, Qwen e Kimi | Conforme catálogo | Sites oficiais listados na interface | Apenas links externos; integração e permissões comerciais não verificadas |

Referências consultadas em 29/11/2026. Não representam autorização geral de revenda, parecer jurídico ou parceria. Confirmar termos vigentes na data da contratação.

## Cobranças e comercialização

Antes de ativar: definir responsável fiscal, enquadramento com contador, documentos fiscais, custos das APIs, margem, planos/franquias, validade de créditos, regras de cancelamento e reembolso, atendimento e revisão jurídica. Preparar termos e política de privacidade coerentes com os fluxos reais, incluindo transferências internacionais e direitos dos consumidores.

Afiliados: aderir formalmente a cada programa e divulgar o vínculo. Revenda de licenças: somente com autorização expressa. Não revender assinaturas pessoais nem compartilhar contas. Não comercializar ChatGPT.

Pagamentos exigem provedor, conta aprovada, preços autorizados, webhook autenticado, idempotência e reconciliação. Não disponibilizar checkout fictício. Nenhum preço ou plano pago foi contratado nesta entrega.

## Publicação e verificação

Manter a configuração de assets e os domínios existentes. Confirmar o commit implantado no Cloudflare e verificar domínio raiz e www por HTTPS. Conferir redirecionamentos antes de alterar DNS. Search Console exige verificação de propriedade pelo responsável.

## Limites desta validação

Executar verificação de sintaxe e testes de importação, exportação de estado, escape de HTML e integridade dos relacionamentos locais. A entrega não deve ser anunciada como plataforma multiusuário ou serviço de IA operacional. Não há integração real a testar sem os acessos descritos acima.
