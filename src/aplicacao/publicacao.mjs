import { simular } from "./resumo.mjs";

export const endereco = "https://alexandrebrt14-sys.github.io/oficina-inscricoes/";
export function conferir(estado, sha) {
  if (!/^[a-f0-9]{40}$/.test(estado.sha) || (sha && sha !== estado.sha)) throw new Error("Outra revisão no ar");
  const esperado = simular();
  for (const [chave, valor] of Object.entries(esperado)) {
    if (JSON.stringify(estado[chave]) !== JSON.stringify(valor)) throw new Error("Divergência em " + chave);
  }
  return { sha: estado.sha, versao: estado.versao, total: estado.total, anteriores: estado.anteriores };
}

export async function consultar(sha) {
  const resposta = await fetch(endereco + "estado.json?revisao=" + (sha || Date.now()), {
    signal: AbortSignal.timeout(10000), redirect: "error", cache: "no-store"
  });
  if (!resposta.ok) throw new Error("HTTP " + resposta.status);
  return conferir(await resposta.json(), sha);
}
