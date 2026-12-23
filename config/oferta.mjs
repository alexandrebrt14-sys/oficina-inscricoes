export const versao = "V2";
export function prazoPara(instante) {
  return instante < Date.parse("2026-12-12T09:00:00-03:00") ? 7 : 14;
}
