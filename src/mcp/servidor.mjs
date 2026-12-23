import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { simular } from "../aplicacao/resumo.mjs";
import { consultar } from "../aplicacao/publicacao.mjs";

const servidor = new McpServer({ name: "oficina-inscricoes", version: "1.0.0" });
const texto = dado => ({ content: [{ type: "text", text: JSON.stringify(dado) }] });

servidor.registerTool("consultar_turma", {
  description: "Retorna totais e prazos da simulação local, sem endereços de e-mail.",
  inputSchema: { turma: z.enum(["A", "B"]) },
  annotations: { readOnlyHint: true, openWorldHint: false }
}, ({ turma }) => texto(simular().turmas.find(item => item.turma === turma)));

servidor.registerTool("verificar_publicacao", {
  description: "Compara os dados públicos da oficina com a simulação local. Aceita um SHA completo opcional.",
  inputSchema: { sha: z.string().regex(/^[a-f0-9]{40}$/).optional() },
  annotations: { readOnlyHint: true, openWorldHint: true }
}, async ({ sha }) => texto(await consultar(sha)));

await servidor.connect(new StdioServerTransport());
