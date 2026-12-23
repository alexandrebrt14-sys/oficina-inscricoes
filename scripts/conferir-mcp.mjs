import assert from "node:assert/strict";
import { comCliente } from "../src/mcp/cliente.mjs";

await comCliente(async cliente => {
  const nomes = (await cliente.listTools()).tools.map(t => t.name).sort();
  assert.deepEqual(nomes, ["consultar_turma", "verificar_publicacao"]);
  console.log("Ferramentas MCP", nomes);
  async function executar(name, args) {
    const resposta = await cliente.callTool({ name, arguments: args });
    assert.ok(!resposta.isError, resposta.content[0].text);
    const dados = JSON.parse(resposta.content[0].text);
    console.log(name, dados);
    return dados;
  }
  const turma = await executar("consultar_turma", { turma: "A" });
  assert.equal(turma.total, 3);
  if (process.argv[2] === "--producao") {
    await executar("verificar_publicacao", { sha: process.argv[3] });
  }
});
