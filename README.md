# Bom Negócio IA

Central de uso e gestão de inteligência artificial, em implementação. Versão 0.2.0.

## Implementado

- Interface responsiva com navegação por módulos.
- Projetos, assistentes e prompts: criação, edição, pesquisa e exclusão.
- Conversas locais com rascunhos, projeto e assistente associados.
- Cópia do contexto e exportação em texto.
- Backup JSON com importação validada e exclusão dos registros locais.
- Catálogo por origem e finalidade, com links oficiais.
- Páginas de situação comercial e tratamento de dados desta versão.
- Sitemap e robots.txt da página pública.

Os registros ficam em localStorage no navegador. Não há autenticação, banco remoto, upload, sincronização, respostas de IA ou pagamentos. Não inserir dados pessoais, confidenciais ou credenciais. Os botões e textos distinguem recursos implementados das dependências pendentes.

## Executar e validar

Não há dependências de execução nem etapa de build. A Cloudflare publica os arquivos da pasta `public`, conforme `wrangler.jsonc`, preservado nesta alteração.

```sh
npm run check
npm test
```

## Próxima etapa operacional

Consultar [docs/ativacao.md](docs/ativacao.md). Nenhuma chave deve ser enviada ao código público ou incluída em commits.

O histórico Git preserva a página anterior. Esta alteração não modifica DNS, domínio, bindings, faturamento ou plano de hospedagem. Uma integração GitHub–Cloudflare existente pode publicar novos commits de `main`; confirmar o resultado no provedor e no domínio antes de anunciar a implantação.
