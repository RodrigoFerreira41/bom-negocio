# Bom Negócio IA

Central de uso e gestão de inteligência artificial, em implementação. Versão 0.3.0.

## Implementado

- Interface responsiva com navegação por módulos.
- Projetos, assistentes e prompts: criação, edição, pesquisa e exclusão.
- Conversas locais com rascunhos, projeto e assistente associados.
- Cópia do contexto e exportação em texto.
- Backup JSON com importação validada e exclusão dos registros locais.
- Catálogo por origem e finalidade, com links oficiais.
- Páginas de situação comercial e tratamento de dados desta versão.
- Sitemap e robots.txt da página pública.

O espaço local continua funcionando sem conta. A versão 0.3 acrescenta servidor de contas e sincronização com Cloudflare D1, recuperação por código, isolamento por usuário e controle de versões. Esses recursos ficam bloqueados até configurar o banco e o secret de autenticação.

Há adaptadores de API para Maritaca/Sabiá, Claude, Gemini e DeepSeek, seleção manual ou por regras, comparação e histórico de consumo. Exigem configuração explícita, revisão contratual, credenciais no servidor, limite global e franquia por usuário; sem isso não chamam provedores. Não houve teste com API real ou ativação de pagamentos.

## Executar e validar

Não há dependências de execução. O Worker ES module em `server/worker.js` atende APIs e entrega os arquivos de `public`, conforme `wrangler.jsonc`. O nome do Worker e os domínios são preservados; nenhum banco ou secret é provisionado automaticamente.

```sh
npm run check
npm test
npm run dev
```

## Próxima etapa operacional

Consultar [docs/ativacao.md](docs/ativacao.md). Nenhuma chave deve ser enviada ao código público ou incluída em commits.

O servidor de desenvolvimento utiliza banco em memória, permite somente contas de teste e não possui credenciais de IA. Seus registros desaparecem ao encerrar. Não usar em produção.

O histórico Git preserva as versões anteriores. A configuração acrescenta o binding de assets necessário ao Worker; DNS, domínio, faturamento e plano não são alterados. Uma integração GitHub–Cloudflare existente pode publicar novos commits de `main`; confirmar a implantação no provedor e no domínio.

Validação desta etapa: 27 testes passaram, incluindo autenticação, isolamento, recuperação, sincronização concorrente, franquias, idempotência, exclusão de conta e autorização administrativa. O pacote Cloudflare foi validado com `wrangler deploy --dry-run`. A interface foi inspecionada no navegador para projetos, conversas, formulário de acesso e layout. Essas verificações não substituem a validação do D1 e das APIs reais na conta Cloudflare.

## Academia SGI

Acesse `/academia/`. Sete módulos e 42 aulas de leitura, com atividades, apostila, materiais e áreas privadas de estudo, avaliações, SAC e administração com MFA. Consulte [operação e limites](docs/academy/operacao.md). As 40h são propostas para piloto. Vídeos, checkout e emissão comercial não estão liberados.
