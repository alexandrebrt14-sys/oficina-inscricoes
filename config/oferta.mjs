export const versao = "V3";
const inicioV3 = Date.parse("2026-12-19T09:00:00-03:00");
export function prazoPara(instante) {
  if (instante >= inicioV3) return 21;
  return instante < Date.parse("2026-12-12T09:00:00-03:00") ? 7 : 14;
}
