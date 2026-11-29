# Conta inicial do responsável

Usuário reservado para a inicialização privada: rodrigo.

A senha deve ser criada pelo titular diretamente nos Secrets do repositório GitHub, com o nome BOM_NEGOCIO_ADMIN_PASSWORD. Usar uma senha exclusiva do site, de 16 a 256 caracteres, sem quebras de linha. Não usar a senha da Cloudflare ou do GitHub e não enviar pelo chat.

O workflow Criar conta inicial do administrador valida o código antes de usar credenciais. Sem o secret de senha, interrompe sem chamar a Cloudflare. Com ele, cria a conta somente em instalação vazia, usando uma autorização temporária aleatória válida por até dez minutos e removida ao final. Não abre cadastro público, não troca AUTH_PEPPER e não redefine senhas de contas existentes.

A senha é enviada exclusivamente ao site por HTTPS; a autorização Cloudflare é enviada exclusivamente à API da Cloudflare. Valores não são escritos em arquivos, resumos ou logs. O workflow verifica login, cookie, espaço privado no D1 e logout. Seu resumo informa somente o usuário e o ID necessário para configurar ADMIN_USER_ID; o privilégio não é atribuído automaticamente ao primeiro cadastro.

Depois da criação, configurar ADMIN_USER_ID no Worker com o ID confirmado. Uma nova execução, com a senha correta, verifica a conta existente e o acesso administrativo sem recriar ou redefinir credenciais.

Após entrar, acessar Dados e privacidade e Gerar código de recuperação. O código é mostrado somente ao usuário autenticado após confirmação da senha e pode ser baixado nessa interface. Um código inicial não é publicado nos logs do GitHub.

Alterar o secret do GitHub não altera a senha do site. Após concluir a verificação do administrador, o titular pode remover BOM_NEGOCIO_ADMIN_PASSWORD do GitHub; isso não exclui a conta nem muda sua senha. A recuperação e troca futura são feitas pelo site, mediante o código de recuperação.

O e-mail de atendimento, os dados do responsável e as condições comerciais ainda precisam ser definidos antes da abertura pública. IAs pagas e pagamentos permanecem desligados.
