import { identidade } from "./identidade.mjs";
import { instante } from "./relogio.mjs";
import { prazoPara } from "../../config/oferta.mjs";

export function confirmar(historico, entradas) {
  const registros = new Map();
  for (const salvo of historico) {
    const id = identidade(salvo);
    instante(salvo.confirmadoEm);
    if (registros.has(id) || !Number.isSafeInteger(salvo.dias) || salvo.dias <= 0) {
      throw new Error("Histórico inconsistente");
    }
    registros.set(id, { ...salvo });
  }
  const eventos = entradas.map(evento => ({ evento, hora: instante(evento.confirmadoEm) }));
  const resultados = eventos.sort((a, b) => a.hora - b.hora).map(({ evento, hora }) => {
    const id = identidade(evento);
    const repetida = registros.has(id);
    if (!repetida) {
      registros.set(id, { turma: evento.turma, email: evento.email.trim().toLowerCase(),
        confirmadoEm: evento.confirmadoEm, dias: prazoPara(hora) });
    }
    return { turma: evento.turma, horario: evento.confirmadoEm, repetida, dias: registros.get(id).dias };
  });
  return { registros: [...registros.values()], resultados };
}
