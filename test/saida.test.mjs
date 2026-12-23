import test from "node:test";
import assert from "node:assert/strict";
import { simular } from "../src/aplicacao/resumo.mjs";
import { csv } from "../src/aplicacao/exportar.mjs";
import { conferir } from "../src/aplicacao/publicacao.mjs";

test("CSV e painel concordam sem publicar contatos", () => {
  const dados = simular();
  assert.equal(dados.total, 6);
  assert.doesNotMatch(JSON.stringify(dados) + csv(dados), /@/);
  const linhas = csv(dados).trim().split("\n").slice(1);
  assert.deepEqual(linhas.map(l => Number(l.split(",").at(-1))), dados.resultados.map(r => r.dias));
});
test("uma resposta de outra versão ou com o histórico errado reprova", () => {
  const sha = "a".repeat(40);
  const estado = { ...simular(), sha };
  assert.equal(conferir(estado, sha).sha, sha);
  assert.throws(() => conferir(estado, "b".repeat(40)), /revisão/);
  assert.throws(() => conferir({ ...estado, anteriores: [] }, sha), /anteriores/);
});
