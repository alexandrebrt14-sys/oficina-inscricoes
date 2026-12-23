import test from "node:test";
import assert from "node:assert/strict";
import { comCliente } from "../src/mcp/cliente.mjs";

test("o servidor MCP anuncia as duas leituras e rejeita uma turma inexistente", { timeout: 20000 }, () =>
  comCliente(async cliente => {
    const { tools } = await cliente.listTools();
    assert.equal(tools.length, 2);
    assert.ok(tools.every(t => t.annotations.readOnlyHint));
    const consultar = turma => cliente.callTool({ name: "consultar_turma", arguments: { turma } });
    const dado = await consultar("B");
    assert.equal(JSON.parse(dado.content[0].text).total, 3);
    assert.equal((await consultar("C")).isError, true);
  }));
