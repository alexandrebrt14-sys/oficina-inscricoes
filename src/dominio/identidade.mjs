export function identidade({ turma, email }) {
  if (!["A", "B"].includes(turma)) throw new Error("Turma inválida");
  const normalizado = String(email).trim().toLowerCase();
  if (!/^[a-z0-9.-]+@example\.com$/.test(normalizado)) throw new Error("Use um e-mail fictício em example.com");
  return turma + ":" + normalizado;
}
