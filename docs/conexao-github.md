# Conectar a Cloudflare pelo GitHub

O workflow `Validar conexão Cloudflare` executa verificações de código, testes, empacotamento sem publicação e duas consultas de leitura na Cloudflare. Não depende do navegador em nuvem.

## Única credencial necessária nesta etapa

No repositório `RodrigoFerreira41/bom-negocio`, abrir:

Settings → Secrets and variables → Actions → New repository secret.

- Name: `CLOUDFLARE_API_TOKEN`
- Secret: somente o valor do token da Cloudflare, inserido pelo titular diretamente no GitHub.

Não colocar esse valor no código, nas Issues, em arquivos, nos logs ou no chat. O token será disponibilizado somente à etapa de verificação de conexão, sem ser impresso. O identificador da conta já está no script e não precisa de outro secret.

Usar token restrito à conta `674ea8423e96cfd337cf4c242263789c`. A verificação exige leitura das configurações do Worker e da lista de D1. Para a etapa futura de configuração, as permissões correspondentes são Workers Scripts Edit e D1 Edit, limitadas à conta do projeto. Não é necessária Global API Key nem acesso a faturamento, Registro.br ou DNS.

## Executar

Actions → Validar conexão Cloudflare → Run workflow → branch main.

Se uma execução anterior falhou por falta do secret, pode usar Re-run failed jobs após cadastrá-lo.

Sem token, o job de conexão para com uma instrução clara. Com token válido, o resumo confirma apenas acesso de leitura e a presença dos bindings `DB` e `AUTH_PEPPER`; não revela valores. O sucesso não comprova permissão de edição, banco migrado ou login funcional.

## Próxima etapa

Após confirmar a conexão, configurar ou reutilizar o D1, aplicar as migrações e ativar a autenticação conforme `docs/ativacao.md`. Esta automação não cria recursos nem publica código. As integrações pagas e os pagamentos permanecem desligados.
