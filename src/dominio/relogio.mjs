export function instante(texto) {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})$/.test(texto) || !Number.isFinite(Date.parse(texto))) {
    throw new Error("Informe uma data completa com fuso horário");
  }
  return Date.parse(texto);
}
