# Academia SGI - implementação dos módulos

## Programa reconciliado

| Módulo | Tema | Aulas | Carga proposta |
| --- | --- | ---: | ---: |
| 1 | Fundamentos, estrutura harmonizada e integração | 5 | 4h |
| 2 | Qualidade | 6 | 6h |
| 3 | Meio ambiente | 6 | 6h |
| 4 | Saúde e segurança do trabalho | 6 | 6h |
| 5 | Técnicas de auditoria: planejamento e execução | 10 | 8h |
| 6 | Constatações, causas e relatório | 5 | 4h |
| 7 | Laboratório integrado e avaliação | 4 | 6h |
| Total |  | 42 | 40h |

A carga é proposta e depende de piloto. As aulas são leituras autorais e transcrições editoriais; não há videoaulas gravadas. O complemento da revisão ISO 45001 é informativo e não ensina um rascunho como norma final. O material V1 foi reutilizado, reunindo planejamento e execução em M5; o histórico de oito unidades e 48h não foi alterado.

## Áreas implementadas

- Catálogo pesquisável, módulos, aulas, atividades, biblioteca, apostila PDF e sete resumos PDF.
- Kit editável do auditor, três casos por disciplina e dossiê integrado inteiramente fictícios.
- Painel do aluno, matrícula piloto sem cobrança, progresso e anotações no servidor, com controle de revisão por aula e atividade.
- Banco privado versionado, seleção de 20 questões no servidor, respostas sem gabarito e correção idempotente. Pré-requisitos são verificados no servidor. Tentativas ilimitadas, com duração de até duas horas e limitação temporária contra abuso.
- Laboratório, entrega prática, rubrica humana por dimensão, impedimento de autoaprovação e tratamento de falha crítica.
- Elegibilidade de emissão, PDF com QR local, consulta pública mínima, histórico privado e revogação. Emissão permanece bloqueada até cumprir condições acadêmicas, comerciais e validação técnica.
- SAC com protocolo privado, categorias, retorno e encaminhamento. Busca local cita aula; não é apresentada como IA conectada.
- Administração com senha + MFA, chave cifrada com AES-GCM/HKDF, autorização de dez minutos ligada à sessão, proteção contra reutilização de código e logs de ações sem segredos.
- Funções de administrador, instrutor e suporte com restrição por operação; o administrador proprietário é mantido pela configuração existente.
- Rascunhos de ofertas, separação de curso pago com emissão incluída e conteúdo gratuito com emissão opcional paga. Cotação usa valores do servidor. Checkout não conectado não cria cobrança nem matrícula.
- Exportação de dados por titular, sem credenciais ou gabaritos.

O banco editorial de 70 questões e os roteiros das 42 aulas são entregues separadamente ao proprietário. Não fazem parte de `public/`, do bundle ou deste repositório público. A importação só ocorre após revisão humana no painel protegido. Os testes usam questões sintéticas, sem chaves da avaliação real.

## Ativação e operação

1. O workflow `academy-database.yml` usa o secret Cloudflare já existente para aplicar somente `0002_academy.sql`. Confere a identidade do binding e não recria contas nem troca credenciais. Sem secret ou com migração incompatível, para e mantém as áreas privadas indisponíveis.
2. `ACADEMY_PILOT_ENABLED=true` permite matrícula piloto somente a contas existentes. Não abre o cadastro público nem concede certificado. Pedir uso apenas de casos fictícios nesta fase.
3. O proprietário entra na Academia com a mesma conta do site. Em Administração, confirma a senha, adiciona a chave em seu aplicativo autenticador e confirma o código. A chave não pode ser enviada em chat, ticket ou commit. O setup não substitui MFA já ativo. Depois, aguarda um novo código e desbloqueia a sessão curta.
4. O proprietário pode conceder função de instrutor ou suporte a conta já existente. Cada pessoa configura seu próprio MFA. A concessão ou remoção de função revoga autorizações anteriores.
5. O instrutor revisa o JSON privado e o importa no painel. Uma nova versão não altera tentativas anteriores.
6. A prática é avaliada por outra pessoa autorizada. O proprietário não pode aprovar a própria entrega.

Não alterar `ACADEMY_RELEASE_APPROVED`, `ACADEMY_HOURS_VALIDATED`, `ACADEMY_ISSUER_NAME` ou `ACADEMY_SIGNATORY_NAME` sem evidência de revisão, piloto, identificação e autorização pertinentes. O código exige lançamento aprovado, carga validada em 40h e emissor/signatário configurados para emitir. Não há assinatura criptográfica nem acreditação alegada. A origem de verificação é limitada ao domínio existente.

## Limites e pendências

- Interpretação integral por requisito, adoção ABNT e matriz de mudanças precisam de exemplares licenciados e revisão técnica. As edições públicas foram reconfirmadas em fontes oficiais, sem substituir consulta normativa.
- Videoaulas não foram gravadas; os roteiros são base de produção, não vídeos finais nem duração ensaiada.
- Checkout, webhooks de provedor, conciliação, compra de emissão, combos, cupons e campanhas comerciais não estão operacionais. Há somente estrutura de ofertas e cotação sem cobrança. Não há preços, descontos ou campanha ativa anunciados.
- Tutor com modelo de IA e contatos reais de WhatsApp/e-mail ainda não conectados; a busca local e os protocolos internos funcionam no escopo implementado.
- Cadastro público permanece fechado; autenticação real, MFA de cada operador e fluxos privados devem ser validados com as contas autorizadas antes de alunos reais.
- Os 119 controles essenciais continuam pendentes de auditoria por escopo. Esta entrega de módulos não declara os 1.003 controles implementados nem liberação comercial.
- Backup/restauração foi testado em banco local com registros fictícios. Não é comprovação de uma restauração do D1 de produção. Definir retenção e ensaio operacional antes de dados reais de alunos.

## Evidência e validação

`npm run check`, `npm test` e `npx wrangler@4 deploy --dry-run`. Testes abrangem isolamento, matrícula, revisão concorrente, MFA/RFC 6238, papéis, seleção e sigilo de prova, rubrica, autoaprovação, elegibilidade, propriedade/revogação de certificado, SAC, portabilidade, exclusão de conta, backup/restauração local e migração aditiva. Inspeção visual de módulos, pesquisa e PDFs. Nenhum pagamento real, assinatura ou certificado de produção foi emitido.

## Configuração inicial conforme prompt v1.12

- Calendário público separado dos sete módulos SGI: 45 cursos temáticos, 02/12/2026–15/01/2027, 08:00 America/Sao_Paulo. Cada item permanece programado, sem matrícula ou certificação automática pela passagem da data.
- Política compartilhada entre interface e catálogo da API: cursos temáticos gratuitos com certificado opcional de R$ 30,00 após aprovação e pagamento confirmado.
- Auditor Interno: preço fixo null/a definir, certificado incluído sem cobrança extra, piloto preservado. A referência de R$ 697 da pesquisa não é preço aplicado.
- Bronze, Prata, Ouro e pacote completo em preparação, preços e benefícios indefinidos, sem compra ativa.
- ISO 19011 integra a apresentação da formação. A revisão ilustrada e interativa da apostila e os casos completos permanecem em produção; o PDF V2 não foi substituído nesta configuração.
- O catálogo planejado não altera a arquitetura de aprendizagem de curso único. Antes de abrir cursos temáticos, implementar seleção e isolamento por curso/edição nas rotas privadas e validar materiais completos.
- Cadastro, pagamentos, MFA, banco, credenciais e critérios de emissão existentes são preservados. A API rejeita pedido de matrícula piloto que indique outro curso ou edição.

## Definição comercial v1.13 — 02/12/2026

O proprietário definiu Auditor Interno SGI por R$ 997,00, com certificado incluído após aprovação. A mensalidade de fidelidade é R$ 99,00, com acesso Bronze de 1 mês, Prata de 6 meses e Ouro de 12 meses. Os prazos de acesso não autorizam cobrança antecipada de seis/doze mensalidades, renovação automática nem desconto presumido. Benefícios, abrangência do pacote e certificados cobertos ainda devem ser especificados antes da contratação. Os demais cursos mantêm conteúdo gratuito e certificado opcional de R$ 30,00 por curso. Checkout e emissão comercial continuam bloqueados até conclusão da integração e validações existentes. Esta definição substitui o preço pendente e a referência de R$ 697 anteriores.
