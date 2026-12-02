# Academia SGI — primeira etapa operacional

Base inspecionada: `d1f77caedfbb6bb3c058934f57bfd8c709fcee57`, em 01/12/2026 (America/Sao_Paulo).

## Entregue

- Área pública de demonstração em `/academia/`, ligada ao menu existente.
- Primeiro módulo reutilizado de `Modulo_1_SGI_Demonstracao.html`, com estilos separados para respeitar a política de segurança atual.
- Trilha inicial com oito unidades, sem anunciar edições normativas ou carga final ainda não validadas.
- Matriz dos 119 essenciais, com IDs e requisitos preservados. Nenhum controle marcado como aprovado sem evidência.
- Verificação documental: `node scripts/sgi-readiness.mjs`. Para obter erro quando houver pendências: `node scripts/sgi-readiness.mjs --release`.
- Workflow de sintaxe, testes e relatório de prontidão em pushes de main e pull requests.

O verificador documental não é uma autorização de lançamento, não verifica a autenticidade das evidências e não bloqueia sozinho a publicação do site. A demonstração pública não recebe pagamentos, respostas de alunos, matrículas ou certificados. Os controles de lançamento comercial continuam pendentes de verificação por escopo.

## Estado observado no código

O servidor usa Worker Cloudflare, assets públicos e binding D1. Há autenticação com cookie protegido, autorização do espaço por usuário, proteção de origem, recuperação por código e pagamentos desativados na API. Os testes locais verificam esses comportamentos, mas não comprovam a configuração real do provedor. Não há no código módulos de matrícula SGI, avaliação privada ou emissão de certificado. MFA administrativo, restauração de backup e validação jurídica ainda não foram demonstrados nesta etapa.

## Próximo lote

1. Conferir autenticação, MFA e configuração do ambiente de operação sem expor segredos.
2. Implementar matrícula e progresso no servidor, com isolamento entre alunos e teste de acesso sem matrícula.
3. Preparar avaliações e rubricas em área privada, com gabarito separado dos arquivos públicos.
4. Validar conteúdo, edições normativas e carga horária antes de oferta comercial.
5. Somente depois, integrar checkout sandbox e certificado verificável.

Atualizar cada controle da matriz com evidência, responsável, prazo, revisor e data de validação. Nenhum requisito deve ser considerado atendido apenas pela presença deste documento.


## Continuidade - criação dos sete módulos

A implementação atual está descrita em [docs/academy/operacao.md](academy/operacao.md). A primeira etapa acima é mantida como histórico. A trilha foi reconciliada para sete módulos, 42 aulas e 40h propostas conforme o Prompt Mestre v1.10.
