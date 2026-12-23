const elemento = id => document.getElementById(id);
try {
  const resposta = await fetch("estado.json", { cache: "no-store" });
  if (!resposta.ok) throw new Error();
  const dados = await resposta.json();
  if (!/^[0-9a-f]{40}$/.test(dados.sha)) throw new Error();
  elemento("versao").textContent = dados.versao;
  elemento("total").textContent = dados.total;
  elemento("anteriores").textContent = dados.anteriores.join(", ") + " dias";
  const revisao = elemento("revisao");
  revisao.href = "https://github.com/alexandrebrt14-sys/oficina-inscricoes/commit/" + dados.sha;
  revisao.textContent = "Revisão " + dados.sha.slice(0, 9) + " ↗";
  const filtro = elemento("turma");
  function renderizar() {
    const lista = dados.resultados.filter(r => !filtro.value || r.turma === filtro.value);
    elemento("eventos").replaceChildren(...lista.map(item => {
      const linha = document.createElement("tr");
      const hora = item.horario.slice(11, 16);
      if (hora === "09:00") linha.dataset.corte = "";
      for (const valor of [hora, item.turma, item.repetida ? "Preservada" : "Nova", item.dias + " dias"]) {
        linha.insertCell().textContent = valor;
      }
      return linha;
    }));
    elemento("balanco").textContent = lista.length + " tentativas. Inscrições novas neste recorte: " + lista.filter(r => !r.repetida).length + ".";
  }
  renderizar();
  filtro.addEventListener("change", renderizar);
  elemento("aviso").hidden = true;
  elemento("quadro").hidden = false;
} catch {
  elemento("aviso").textContent = "Falha ao consultar esta versão. Recarregue a página e confira o arquivo estado.json.";
}
