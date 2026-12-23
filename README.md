# Oficina de inscrições

Laboratório da [Parte 2 de Prompt e Vibecoding na Prática](https://alexandrecaramaschi.com/educacao/prompt-engineering-avancado/parte-2).

[Ver o painel publicado](https://alexandrebrt14-sys.github.io/oficina-inscricoes/) · [Execuções do GitHub Actions](https://github.com/alexandrebrt14-sys/oficina-inscricoes/actions) · [Histórico dos PRs](https://github.com/alexandrebrt14-sys/oficina-inscricoes/pulls?q=is%3Apr+is%3Aclosed) · [Roteiro de plantão](docs/operacao.md)

## Comece pela versão inicial

Use Git e Node.js 24. Para abrir um PR seu, faça um fork e clone a sua cópia. No exercício local, use os comandos abaixo.

```sh
git clone https://github.com/alexandrebrt14-sys/oficina-inscricoes.git
cd oficina-inscricoes
git switch -c minha-oferta inicio-parte-2
npm ci --ignore-scripts
npm test
npm run prova:mcp
npm run aceite:v3
```

O último comando falha de propósito na versão inicial. A partir de 19/12/2026 às 09h de Brasília, inclusive, a primeira confirmação em cada turma deve conceder 21 dias. Conserve todas as concessões anteriores. Faça a mudança mais curta que resolve o problema e acrescente um teste para o instante exato. Confira os cinco eventos e as três confirmações já gravadas.

## Caminho de uma inscrição

- `dados/` contém apenas endereços em example.com. Caio já ganhou 21 dias num piloto. Um pedido repetido não muda essa concessão.
- `src/dados/repositorio.mjs` lê o lote. `src/dominio/` ordena por horário e preserva o primeiro registro por turma e e-mail normalizado. `config/oferta.mjs` resolve o prazo de uma inscrição nova.
- `src/aplicacao/` produz o resumo público, o CSV e a comparação de versões. `npm run build` prepara em `dist/` os cinco arquivos públicos, sem os e-mails. O painel lê esse JSON e o filtro altera somente as linhas visíveis.
- `src/mcp/` contém o cliente e o servidor de leitura. `npm run prova:mcp` abre uma sessão stdio, lista as ferramentas, consulta A e encerra a sessão. Não exige uma conta de IA. Para usar com um agente, cadastre o comando `node` com o caminho absoluto de `src/mcp/servidor.mjs` como argumento. O comando `node -p "require('node:path').resolve('src/mcp/servidor.mjs')"` mostra o caminho. A skill `conferir-inscricoes` está nas pastas de projeto de Codex e Claude Code.
- `.github/workflows/oficina.yml` executa testes, MCP e build no PR. Somente a principal do repositório original publica em Pages. Um fork executa os testes sem substituir este site.

## Compare com a produção

Na cópia do mesmo commit que foi publicado, rode `npm run prova:mcp -- --producao` ou `npm run prova:web`. Para exigir uma revisão específica, acrescente o SHA completo depois de `--producao` ou execute `npm run prova:web -- SHA_COMPLETO`. A versão inicial e a publicada podem divergir. Compare os dois SHAs antes de diagnosticar um defeito.
