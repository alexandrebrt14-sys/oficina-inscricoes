import { confirmar } from "../dominio/confirmar.mjs";
import { carregar } from "../dados/repositorio.mjs";
import { versao } from "../../config/oferta.mjs";

export function simular() {
  const { historico, entradas } = carregar();
  const { registros, resultados } = confirmar(historico, entradas);
  const turmas = ["A", "B"].map(turma => {
    const daTurma = registros.filter(r => r.turma === turma);
    return { turma, total: daTurma.length, dias: daTurma.map(r => r.dias) };
  });
  return { versao, total: registros.length, anteriores: historico.map(r => r.dias), turmas, resultados };
}
