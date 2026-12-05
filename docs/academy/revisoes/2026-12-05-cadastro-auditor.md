# Cadastro, emissão e Auditor - 05/12/2026

## Cadastro gratuito

Habilitação própria, condicionada à autenticação e à versão exata dos termos e do aviso de privacidade. O cadastro gratuito não habilita compras, assinaturas ou certificados pendentes. Revisão 4 publica controlador, SAC, finalidades, bases, categorias de dados, operadores, critérios de conservação e canal de direitos. Esta revisão técnica não é parecer jurídico. Cadastro limita a criação de contas atomicamente, valida CPF, cifra identificação e registra as versões aceitas. Contas anteriores não são migradas ou apagadas.

## Recuperação por e-mail

Remetente previsto: acesso@bomnegocioia.com.br, respostas para academiadosgi@gmail.com. A disponibilidade no login reflete a configuração real. O operador informou não possuir serviço transacional. Portanto, nenhum e-mail real foi enviado nesta revisão e a função permanece indisponível até ativação.

Ativação preparada no workflow `recovery-email.yml`. Exige conta Resend, domínio verificado e secret do provedor. O script só configura a chave no Worker e habilita a recuperação depois de confirmar domínio e evento de entrega técnica de um teste ao SAC. Não modifica DNS, não presume entrega a partir de aceitação do envio e não registra chaves em relatórios. Falha ou entrega pendente mantém a função desativada.

Passos do titular:

1. Criar conta em https://resend.com/signup e verificar bomnegocioia.com.br usando os registros fornecidos pelo serviço. Não substituir o MX principal apenas para enviar mensagens.
2. Cadastrar a chave em https://github.com/RodrigoFerreira41/bom-negocio/settings/secrets/actions com nome RESEND_API_KEY. Nunca enviar em chat. O teste consulta domínio e entrega, portanto a chave de ativação precisa permitir essas operações.
3. Executar https://github.com/RodrigoFerreira41/bom-negocio/actions/workflows/recovery-email.yml na branch main. Conferir o relatório, a caixa de entrada e spam. O sucesso técnico não garante caixa de entrada em vez de spam.

## Certificados

Corrigidos dois pontos adicionais: Certificado do Auditor com direito exclusivamente financeiro passa a ser revogado após reembolso/cancelamento financeiro terminal confirmado. Direitos concedidos anteriormente e certificados gratuitos independentes são preservados. Solicitar emissão de certificado revogado não devolve resposta de sucesso. A liberação da conta gratuita não satisfaz a liberação legal e acadêmica da emissão.

Apostila com 300 páginas não altera retroativamente a edição acadêmica antiga de sete módulos/42 aulas. O certificado real continua descrevendo a edição concluída. O conteúdo programático editorial foi atualizado para 30 módulos e corrige a referência nacional de SST; não é inserido em um certificado antigo como se tivesse sido cursado. Novas emissões da edição ampliada dependem de alinhamento de matrículas, progresso, avaliações e revisão da edição.

## Auditor - Material editorial

300 páginas, 30 módulos, 300 visuais distintos, 42 aulas originais preservadas. Quatro antigas páginas de abertura receberam atividade e passaram a ser páginas de estudo. Trinta novas páginas compõem laboratório integrado, auditoria digital/proteção de dados e dossiê de avaliação/desenvolvimento. Os 270 conteúdos anteriores foram reorganizados em 27 blocos e preservados. Não há capas, páginas vazias ou duplicações adicionadas para atingir a contagem.

Referência principal de SST corrigida para ABNT NBR ISO 45001:2024 com Emenda 1:2025, distinguindo ISO 45001:2018/Amd 1:2024. Revisão futura não é requisito final. A identificação das edições publicadas não substitui conferência integral das normas licenciadas. A carga proposta permanece 40 horas; o número de páginas não mede sozinho tempo de aprendizagem. Material autoral não é reprodução integral das normas.

Reprodução: `python scripts/academy/sgi-final/complete.py`, `python scripts/academy/build-sgi-premium.py`, `python scripts/academy/sgi-final/verify.py`. A publicação gera os PDFs completos e por módulo a partir das fontes versionadas, verifica integridade e guarda artefato no workflow. Os PDFs anteriores no histórico Git permanecem como histórico, não são a versão implantada pelo novo workflow.

O relatório JSON valida contagem, visuais, conteúdo e limites da página. Não representa homologação normativa. Inspeção visual de amostra estratificada, incluindo referência de SST, exercícios e páginas novas. Materiais temáticos incompletos seguem identificados como Em produção / Prévia de leitura. Não foram preenchidos com conteúdo repetido para obter páginas.
