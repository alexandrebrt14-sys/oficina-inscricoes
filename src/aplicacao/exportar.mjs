export function csv({ resultados }) {
  return ["turma,horario,situacao,dias", ...resultados.map(r =>
    [r.turma, r.horario, r.repetida ? "preservada" : "nova", r.dias].join(",")
  )].join("\n") + "\n";
}
