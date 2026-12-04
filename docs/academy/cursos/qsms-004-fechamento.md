# HAZID - fechamento operacional

Referência: 04/12/2026. Não declarar conclusão comercial antes dos requisitos abaixo.

## Implementação desta revisão

- Provas: 50 questões distintas em dez módulos, validadas estruturalmente. Distribuição de respostas entre as três posições: 17/17/16. Banco entregue como envelope RSA-OAEP/SHA-256 + AES-256-GCM. A chave privada foi provisionada somente no ambiente protegido do Worker. O repositório contém apenas ciphertext.
- Matrícula, provas e prática: configurações acadêmicas HAZID ativadas no manifesto. Leituras e notas continuam isoladas por conta, curso e edição. Cadastro público ainda depende da identificação legal do operador existente no sistema.
- Disponibilidade pública: endpoint acadêmico fornece somente indicadores de configuração/descriptografia, sem enunciados, alternativas, respostas ou dados de alunos. A confirmação do banco depende do retorno dessa rota após implantação.
- Prática: entrega após 150 leituras, uma entrega pendente por conta/edição e correção por instrutor com MFA. Rubrica de cinco dimensões e bloqueio de autoavaliação e alteração de correção anterior.
- Certificado: elegibilidade específica HAZID, teoria com média mínima 7, prática mínima 70/100 sem falha crítica, identificação do aluno cifrada, emissão idempotente, QR/código verificável, programa de dez módulos e identidade HAZID. Carga de 20 horas exige validação explícita, não inferida do número de páginas.
- Checkout: pedido próprio de R$30 para certificado opcional. Curso gratuito. Preserva pedidos SGI de R$499. Pix, cartão à vista e boleto configuráveis. Webhook assinado confirma recebedor, valor, moeda, edição e captura. Pendência não concede direito; reembolso/estorno revoga direito e certificado temático. Eventos antigos não restauram direitos terminais. Testes usam provedor simulado; não representam compra real.
- 113 testes passaram na execução local, incluindo criptografia, prática, elegibilidade, cobrança temática, idempotência e reembolso.

## Revisão editorial e audiovisual

- Mantidos 150 estudos, dez módulos, casos fictícios e os visuais existentes. Não houve redução do material.
- Dez roteiros de narração por módulo preparados a partir do conteúdo existente, para três casos por aula. São roteiros complementares, não vídeos produzidos nem substitutos das atividades do leitor.
- Voz Lucilene confirmada no catálogo ativo do HeyGen. A solicitação de narração foi recusada com HTTP 402 por franquia mensal de voz insuficiente. Nenhum áudio foi produzido. Não houve compra, mudança de voz ou nova tentativa automática.
- Conta informa três vagas de vídeo, distintas da franquia de voz. Não confundir disponibilidade de vídeo com narração gratuita suficiente.
- Revisão substantiva independente e piloto de carga horária ainda não comprovados. Verificação estrutural/editorial não substitui esses requisitos.

## Dependências externas

1. Inserção segura do acesso Mercado Pago, segredo do webhook, identificação da conta recebedora e ambiente financeiro. Ausentes na verificação operacional anterior. Não enviar segredos em conversa, fonte ou logs.
2. Nome/razão social do emissor, identificação legal e responsável pela emissão. Não inventar emissor, assinatura ou validação legal.
3. Compra e confirmação reais, testes de pendência/expiração/reembolso e emissão final com conta autorizada. Não ativar flags de validação financeira por simples execução de testes simulados.
4. Cancelado por instrução do usuário: geração de vídeos e narrações. Adotada curadoria de vídeos complementares do YouTube.
5. Duas contas autorizadas e instrutor para o piloto de produção; não fabricar aprovação nem usar CPF de terceiros.

## Imagens dos demais cursos

Reutilizar o acervo autorizado conforme o tema. Manter padrão visual, EPIs e legenda de imagem sintética. Não apresentar ilustração como evidência real nem alegar 300 arquivos persistidos sem inventário.

## Continuidade

Enquanto as dependências não forem atendidas, o piloto acadêmico pode funcionar, mas pagamento e emissão comercial devem permanecer bloqueados. Publicação de código não equivale à validação de transações reais.

## Comprovação após implantação

Commit eb68eab4d2b2827dba2340a38b3b9008b3360626. Publicação concluída com sucesso na execução 47317071624. Validação geral 47317071625 e migração/verificação operacional 47317071698 concluídas com sucesso.

O navegador real confirmou no domínio público: bankReady=true, assessmentAvailable=true e practiceAvailable=true. Liberação comercial permanece falsa. O botão Concluir sem autenticação retorna Entre na sua conta, sem emitir documento ou concluir curso. Leitor preservado no estudo 150. Testes com alunos/instrutor reais e transações continuam pendentes; os 113 testes são automatizados.

## Alteração audiovisual autorizada em 04/12/2026

A geração de vídeos foi cancelada. Não há mais dependência de cota HeyGen ou de narração própria. Catálogo YouTube incorporado ao leitor, com três vídeos de HSE/Fundacentro, autoria, idioma, ano, objetivos, associação aos módulos e link direto. Os vídeos são complementares e não foram baixados ou republicados. Metadados e links institucionais verificados; reprodução regional e permissão de embed podem variar. Os roteiros anteriores são históricos e não representam obrigação de produção.
