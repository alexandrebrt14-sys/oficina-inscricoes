import { readFileSync } from "node:fs";

function ler(nome) {
  return JSON.parse(readFileSync(new URL("../../dados/" + nome + ".json", import.meta.url), "utf8"));
}

export function carregar() {
  return { historico: ler("confirmadas"), entradas: ler("entradas") };
}
