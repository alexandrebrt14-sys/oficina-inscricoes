import assert from "node:assert/strict";
import { simular } from "../src/aplicacao/resumo.mjs";

const { resultados, anteriores } = simular();
assert.deepEqual(anteriores, [7, 14, 21]);
assert.deepEqual(resultados.map(r => r.dias), [14, 21, 21, 7, 21], "Revise o corte das 09h e as repetições");
console.log("V3 confirmada nos cinco eventos.");
