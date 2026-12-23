import { execFileSync } from "node:child_process";
import { mkdirSync, copyFileSync, writeFileSync } from "node:fs";
import { simular } from "../src/aplicacao/resumo.mjs";
import { csv } from "../src/aplicacao/exportar.mjs";

const sha = process.env.GITHUB_SHA || execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
if (!/^[a-f0-9]{40}$/.test(sha)) throw new Error("Revise a cópia Git");
const estado = { sha, ...simular() };
mkdirSync("dist", { recursive: true });
for (const arquivo of ["index.html", "estilo.css", "painel.mjs"]) copyFileSync("site/" + arquivo, "dist/" + arquivo);
writeFileSync("dist/estado.json", JSON.stringify(estado, null, 2) + "\n");
writeFileSync("dist/resultado.csv", csv(estado));
console.log(sha, estado.versao, estado.total);
