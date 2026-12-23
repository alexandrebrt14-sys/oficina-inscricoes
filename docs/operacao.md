# Plantão da oficina

O [painel](https://alexandrebrt14-sys.github.io/oficina-inscricoes/) é um site público estático com um lote fictício. O arquivo `dados/confirmadas.json` representa o livro de concessões que sobreviveria a uma troca de versão. As entradas são reprocessadas em memória em cada build. A oficina não recebe cadastros reais.

## Quando agir

Compare o SHA do merge com o campo `sha` do [estado servido](https://alexandrebrt14-sys.github.io/oficina-inscricoes/estado.json). Se forem diferentes, abra [Actions](https://github.com/alexandrebrt14-sys/oficina-inscricoes/actions) e veja se a publicação terminou. Durante a troca pode haver cache. Confira novamente em até dois minutos. Se continuar diferente, investigue a publicação antes de alterar a regra.

Se os SHAs coincidirem e houver prazo indevido, anote a turma, o instante com fuso, os dias esperados e os dias observados. Uma concessão antiga alterada já justifica interromper a distribuição de novas ofertas. Chame a pessoa responsável pela oferta e confirme o impacto antes de reverter.

## Como voltar

1. Na cópia em dia com a principal, crie uma branch. Rode `git revert SHA_DO_SQUASH` sobre o único commit que mudou a oferta. Inspecione `git diff origin/main...HEAD` e confirme que o histórico continua intacto.
2. Rode `npm test`, `npm run prova:mcp` e `npm run build`. Abra um PR com motivo, impacto, plano de retomada e revisão independente. Aguarde os testes e o aval de quem pode publicar.
3. Após a publicação, use `npm run prova:web -- SHA_DO_NOVO_MERGE` na cópia da revisão publicada. Na V2, as três novas inscrições devem ficar com 14 dias. A de Ana em A deve manter 7. A de Caio em B mantém os 21 do piloto.
4. Para retomar, corrija a causa em outro PR ou reverta o commit da volta se o ensaio foi planejado. Repita a leitura pública e registre os horários, as versões e a decisão. Em serviço com banco real, reconcilie separadamente as concessões que ocorreram durante o incidente. Voltar o código sozinho não desfaz gravações.
