# Integração gratuita Z.AI

Modelos fixos: `glm-4.7-flash`, `glm-4.5-flash` e `glm-4.6v-flash`. Nesta etapa, todos recebem somente texto; imagens não estão disponíveis.

A produção usa `AI_ACCESS_MODE=free-only`. Modelos pagos e substituições por variáveis de ambiente são bloqueados. Não há ferramentas, pesquisa paga ou fallback para outro modelo. Antes da chamada, a aplicação exige confirmação de quatro colunas gratuitas na tabela oficial, com cache de até cinco minutos. Falha na consulta ou mudança de preço bloqueia a solicitação. A gratuidade futura depende do fornecedor.

Limites: 20 solicitações por dia de Brasília para todo o site e até 512 tokens de saída por resposta. Créditos internos representam permissão de uso, sem valor monetário. Cadastro público e pagamentos continuam desligados.

## Ativação

1. Criar uma Standard API Key em https://z.ai/manage-apikey/apikey-list, sem contratar Coding Plan ou realizar recarga. Se houver exigência de pagamento, interromper esta etapa.
2. Salvar em GitHub → repositório → Settings → Secrets and variables → Actions → New repository secret, com nome `ZAI_API_KEY`.
3. Executar o workflow **Ativar GLM gratuitos**. Ele usa os secrets existentes `CLOUDFLARE_API_TOKEN` e `BOM_NEGOCIO_ADMIN_PASSWORD`.
4. O workflow testa os três modelos com texto sintético antes de instalar a chave no Worker. Depois verifica login, perfil administrador e uma resposta pelo chat do site. Em falha, remove apenas a chave que acabou de criar; preserva chaves preexistentes.

A integração permanece indisponível até a chave ser cadastrada e a ativação verificada. Nunca enviar a chave em conversas ou arquivos públicos. Chaves ficam no servidor, fora do navegador.

## Fontes e condições

- Preços: https://docs.z.ai/guides/overview/pricing.md
- Configuração: https://docs.z.ai/guides/overview/quick-start
- Endpoint: https://api.z.ai/api/paas/v4/chat/completions
- Termos: https://chat.z.ai/legal-agreement/terms-of-service

A origem chinesa identifica a família de modelos, não a localização garantida dos dados. Antes da abertura comercial, revisar termos, tratamento de dados, aviso aos usuários e usos restritos do fornecedor. A integração técnica não garante ausência de riscos jurídicos.
