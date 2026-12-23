import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { fileURLToPath } from "node:url";

export async function comCliente(executar) {
  const transporte = new StdioClientTransport({
    command: process.execPath,
    args: [fileURLToPath(new URL("./servidor.mjs", import.meta.url))]
  });
  const cliente = new Client({ name: "auditoria-oficina", version: "1.0.0" });
  try {
    await cliente.connect(transporte);
    return await executar(cliente);
  } finally {
    await cliente.close();
  }
}
