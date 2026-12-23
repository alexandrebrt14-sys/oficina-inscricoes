import { consultar } from "../src/aplicacao/publicacao.mjs";
import { setTimeout as esperar } from "node:timers/promises";

const sha = process.argv[2] || process.env.GITHUB_SHA;
const tentativas = process.env.GITHUB_ACTIONS ? 14 : 1;
for (let i = 1; i <= tentativas; i++) {
  try {
    console.log(await consultar(sha));
    break;
  } catch (erro) {
    if (i === tentativas) throw erro;
    console.warn("Tentativa", i, erro.message);
    await esperar(5000);
  }
}
