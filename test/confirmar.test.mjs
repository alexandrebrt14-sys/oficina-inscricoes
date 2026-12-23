import test from "node:test";
import assert from "node:assert/strict";
import { confirmar } from "../src/dominio/confirmar.mjs";
import { carregar } from "../src/dados/repositorio.mjs";

test("preserva o histórico, inclusive uma concessão piloto de 21 dias", () => {
  const { historico, entradas } = carregar();
  const { registros, resultados } = confirmar(historico, entradas);
  assert.deepEqual(registros.slice(0, 3), historico);
  assert.deepEqual(resultados.filter(r => r.repetida).map(r => r.dias), [7, 21]);
  assert.equal(registros.filter(r => r.email === "ana@example.com").length, 2);
});
test("uma segunda importação não cria inscrições", () => {
  const { historico, entradas } = carregar();
  const { registros } = confirmar(historico, entradas);
  const novamente = confirmar(registros, entradas);
  assert.deepEqual(novamente.registros, registros);
  assert.ok(novamente.resultados.every(r => r.repetida));
});
test("a primeira confirmação vence mesmo em lote fora de ordem", () => {
  const { entradas } = carregar();
  const evento = entradas[0];
  const tarde = { ...evento, confirmadoEm: entradas[2].confirmadoEm };
  const resultado = confirmar([], [tarde, evento]);
  assert.equal(resultado.registros[0].confirmadoEm, evento.confirmadoEm);
});
test("falha em dado inválido sem alterar a entrada", () => {
  const { historico, entradas } = carregar();
  const copia = structuredClone(historico);
  for (const erro of [{ turma: "C" }, { email: "não informado" }, { confirmadoEm: "2026-12-19T09:00:00" }]) {
    assert.throws(() => confirmar(historico, [...entradas, { ...entradas[0], ...erro }]));
  }
  assert.deepEqual(historico, copia);
});
