async function carregarDevocional() {
  const resposta = await fetch("data.json");
  const dados = await resposta.json();

  const hoje = new Date().toISOString().split("T")[0];

  const lista = dados
    .filter(d => d.data <= hoje)
    .sort((a, b) => new Date(b.data) - new Date(a.data));

  if (lista.length === 0) return;

  // Atual
  const atual = lista[0];

  document.getElementById("tema").innerText =
    "Tema de hoje: " + atual.tema;

  const audio = document.getElementById("audio");
  const playBtn = document.getElementById("playBtn");

  playBtn.onclick = () => {
    audio.src = atual.audio;
    audio.play();
    playBtn.style.display = "none";
  };

  document.getElementById("download").href = atual.audio;

  // Histórico (20 últimos)
  const historico = document.getElementById("historico");

  lista.slice(1, 21).forEach(item => {
    const div = document.createElement("div");

    const dataFormatada = new Date(item.data)
      .toLocaleDateString("pt-BR");

    div.className = "item";
    div.innerHTML = `📅 ${dataFormatada} - ${item.tema}`;

    div.onclick = () => {
      audio.src = item.audio;
      audio.play();
    };

    historico.appendChild(div);
  });
}

carregarDevocional();
