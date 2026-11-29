# Ativação da versão 0.3.0

## Implementado e validado localmente

Servidor Cloudflare Worker, contas por usuário/senha, sessões seguras, recuperação por código, armazenamento D1 com revisão otimista, exclusão de conta, painel administrativo de franquias, quatro adaptadores de IA, seleção por regras, comparação e medição de chamadas/tokens.

As contas não utilizam e-mail: não existe envio de mensagem de recuperação. O usuário guarda um código aleatório de recuperação. A senha usa PBKDF2-SHA256 com salt aleatório e pepper no servidor. Cookies de sessão são HttpOnly, Secure e SameSite=Strict, válidos por até 12 horas. API sem cache e mutações restritas à origem do site.

27 testes passaram. Empacotamento Cloudflare validado com Wrangler 4.169.1 em dry-run. Interface inspecionada no navegador. Ainda não validado em D1 real, nem com credenciais de IA reais.

## 1. Banco e autenticação

Requer acesso autenticado à conta Cloudflare existente. Não criar outro Worker nem migrar o domínio.

1. Criar um banco D1 no plano existente, sem contratar upgrade.
2. Aplicar `migrations/0001_accounts.sql` ao banco.
3. Adicionar o banco à configuração Wrangler como binding `DB`, com o ID real e `migrations_dir: "migrations"`. Não usar ID fictício. Preservar os demais bindings existentes.
4. Gerar `AUTH_PEPPER` aleatório de pelo menos 32 caracteres e armazená-lo como secret no Worker. Nunca colocar no Git, em arquivo público ou na conversa. A troca desse secret invalida a verificação de senhas e códigos anteriores: guardar e tratar sua rotação como uma migração.
5. Implantar o Worker e verificar `/api/status`. Sem banco e pepper, `authEnabled` permanece falso e o espaço local continua utilizável.

Comandos oficiais, após autenticação e seleção da conta corretas:

```sh
npx wrangler d1 create bom-negocio-ia
npx wrangler d1 migrations apply bom-negocio-ia --remote
npx wrangler secret put AUTH_PEPPER
npx wrangler deploy
```

Antes de migrations apply, incluir a configuração do banco e o caminho de migrações no Wrangler. Confirmar quotas, perfil de CPU e o funcionamento de login no plano gratuito. Nenhum comando acima foi executado contra a conta real nesta etapa.

## 2. Cadastro e administração

Cadastro bloqueado por padrão. Antes de liberar, definir responsável, atendimento, política de dados e condições reais, com revisão adequada. Configurar:

- `OPERATOR_NAME`: identificação do responsável.
- `OPERATOR_CONTACT`: canal de atendimento efetivo, exibido na interface.
- `LEGAL_READY=true`: somente depois da revisão dos documentos.
- `AUTH_REGISTRATION_ENABLED=true`: liberação explícita de cadastro.
- `MAX_USERS`: limite inicial, padrão 100, máximo 1000.

Cada conta começa com zero chamadas. Não atribuir privilégio ao primeiro cadastro automaticamente. Após criar a conta do responsável, verificar seu ID no banco e definir `ADMIN_USER_ID` com esse ID. O painel administrativo libera franquias de teste e registra as alterações; não é uma cobrança financeira.

Não preencher dados fictícios do responsável para liberar usuários reais. A versão de termos registrada no cadastro é `2026-11-29-preview`; revisar texto e identificador antes da operação pública definitiva.

## 3. Integração de IA

Nenhuma integração opera sem todos os seguintes requisitos:

- `AI_ENABLED=true`.
- `MAX_AI_CALLS_PER_DAY`: inteiro positivo, teto global de chamadas por dia de Brasília, máximo 100000.
- Pelo menos um fornecedor com chave, modelo e revisão explícita.
- Usuário autenticado com franquia disponível.
- Autorização do usuário para os fornecedores que podem receber a conversa.

Configuração por fornecedor:

| ID | Variáveis | Secret |
| --- | --- | --- |
| sabia | `MARITACA_MODEL`, `MARITACA_REVIEWED=true` | `MARITACA_API_KEY` |
| claude | `ANTHROPIC_MODEL`, `ANTHROPIC_REVIEWED=true` | `ANTHROPIC_API_KEY` |
| gemini | `GEMINI_MODEL`, `GEMINI_REVIEWED=true` | `GEMINI_API_KEY` |
| deepseek | `DEEPSEEK_MODEL`, `DEEPSEEK_REVIEWED=true` | `DEEPSEEK_API_KEY` |

Confirmar o identificador real do modelo na documentação do fornecedor. Os secrets ficam somente no ambiente do Worker. Não cadastrar chaves pelo navegador do cliente.

`MAX_OUTPUT_TOKENS`: padrão 512, máximo 1024. Contexto limitado a 16000 caracteres e 30 mensagens. O modo automático usa regras de tarefa e fornecedores autorizados, sem consultar outros modelos para escolher. Não há fallback automático, ferramentas externas ou upload. Comparação realiza até duas chamadas distintas e exige aceite do usuário.

Cada solicitação aceita reserva uma chamada da franquia atomicamente. Falhas e resultados não confirmados não são estornados automaticamente, pois o fornecedor pode ter cobrado. Repetições com o mesmo ID não geram outra chamada. Uma resposta pode ser recuperada por 24 horas no histórico, inclusive após falha de conexão do navegador.

Limites de chamadas e tokens reduzem exposição, mas não constituem teto financeiro em reais: preços, câmbio, raciocínio interno e condições do fornecedor precisam ser avaliados. Antes de ativar um provedor pago, obter autorização de orçamento e configurar também os limites oferecidos pelo fornecedor. Nenhuma API paga foi ativada nesta entrega.

## 4. Fornecedores e condições

| Fornecedor | Origem empresarial | Referência oficial | Verificação pendente |
| --- | --- | --- | --- |
| Maritaca / Sabiá | Brasil | https://docs.maritaca.ai/api/pt/completion | Plano, contrato, dados e credenciais |
| Anthropic / Claude | Estados Unidos | https://www.anthropic.com/legal/commercial-terms | Condições completas e modelo contratado |
| Google / Gemini | Estados Unidos | https://ai.google.dev/gemini-api/terms | Modalidade, restrições e tratamento dos dados |
| DeepSeek | China | https://cdn.deepseek.com/policies/en-US/deepseek-open-platform-terms-of-service.html | Termos complementares, marcas e dados |
| Perplexity, Qwen e Kimi | Conforme catálogo | Sites oficiais na interface | Somente acesso externo; sem integração |

Referências consultadas em 29/11/2026. Não representam parceria, licença geral de revenda ou parecer jurídico. Confirmar os termos vigentes ao contratar. Não usar modalidades que proíbam os dados pretendidos; alguns serviços gratuitos vedam dados pessoais ou confidenciais.

## 5. Privacidade e retenção

Sem login: dados no navegador. Com login: dados no D1 por usuário, sem cópia automática para o espaço local. Antes de migrar dados locais para a conta, o usuário exporta o backup e importa após entrar; a importação substitui o estado atual mediante confirmação.

Conteúdo enviado apenas aos provedores selecionados. Avaliar base legal, responsabilidades, retenção e transferência internacional. Não usar dados sensíveis nesta fase. A hospedagem e os fornecedores têm condições próprias.

Respostas de replay são limpas após 24 horas e registros técnicos após 90 dias, durante logins bem-sucedidos; sessões e contadores expirados também são limpos. A recuperação de respostas expiradas é bloqueada mesmo antes da limpeza. Excluir a conta remove sessões, workspace, conteúdo das respostas e vínculos de consumo e auditoria; registros anônimos de quota podem permanecer até a limpeza.

Configurar uma rotina independente de limpeza se for necessário garantir prazo de exclusão de registros mesmo sem acessos. Não há cron contratado ou configurado nesta etapa. Planejar backup e restauração do D1 de acordo com o plano real.

## 6. Comercialização e pagamentos

Permanecem desativados. Definir custos, margem, tributação, notas fiscais, atendimento, cancelamento, reembolso, validade de créditos e direitos do consumidor. Revisar com contador e advogado antes de cobrar.

Afiliados exigem adesão ao programa. Revenda de licenças exige autorização expressa. Não compartilhar contas nem revender assinaturas pessoais. Não comercializar ChatGPT.

O checkout futuro requer conta de pagamento aprovada, preços autorizados, webhook autenticado, idempotência e conciliação. Não há botão de cobrança fictícia nesta versão.

## 7. Implantação e validação real

Preservar nome do Worker, configurações e domínios existentes. Verificar o commit implantado na Cloudflare, domínio raiz e www por HTTPS, `/api/status`, cadastro controlado, isolamento entre duas contas, sincronização, recuperação e limites. Só então ativar fornecedores autorizados com chamadas de baixo volume.

Não anunciar contas ou IAs operacionais antes dessa verificação. Search Console depende de verificação da propriedade. Sem confirmação da Cloudflare, um commit no GitHub não comprova publicação.
