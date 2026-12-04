// ===== Dados do jogo =====

const ARMAS = [
  { nome: "Espada", icone: "🗡️", dano: 10, descricao: "Equilibrada" },
  { nome: "Arco",   icone: "🏹", dano: 8,  descricao: "Leve e precisa" },
  { nome: "Machado", icone: "🪓", dano: 14, descricao: "Pesado e forte" },
];

const HP_MAXIMO_JOGADOR = 100;

// Estado atual do jogo
let jogador = null;
let inimigo = null;
let rodada = 1;

// ===== Funções auxiliares =====

// Mostra apenas a tela com o id informado
function mostrarTela(id) {
  document.querySelectorAll(".tela").forEach(t => t.classList.remove("ativa"));
  document.getElementById(id).classList.add("ativa");
}

// Adiciona uma mensagem no registro de combate
function registrar(mensagem) {
  const log = document.getElementById("log");
  const linha = document.createElement("p");
  linha.textContent = mensagem;
  log.appendChild(linha);
  log.scrollTop = log.scrollHeight;
}

// Cria um inimigo simples (fica um pouco mais forte a cada rodada)
function criarInimigo(numeroRodada) {
  return {
    nome: "Goblin",
    hp: 30 + (numeroRodada - 1) * 10,
    hpMaximo: 30 + (numeroRodada - 1) * 10,
    dano: 5 + (numeroRodada - 1) * 2,
  };
}

// ===== Tela inicial =====

function montarTelaInicial() {
  const lista = document.getElementById("lista-armas");
  lista.innerHTML = "";

  ARMAS.forEach(arma => {
    const card = document.createElement("div");
    card.className = "card arma";
    card.innerHTML = `
      <div class="icone">${arma.icone}</div>
      <h3>${arma.nome}</h3>
      <p>${arma.descricao}</p>
      <p>Dano: <strong>${arma.dano}</strong></p>
    `;
    card.addEventListener("click", () => escolherArma(arma));
    lista.appendChild(card);
  });
}

function escolherArma(arma) {
  jogador = { hp: HP_MAXIMO_JOGADOR, hpMaximo: HP_MAXIMO_JOGADOR, arma: arma };
  rodada = 1;
  iniciarCombate();
}

// ===== Combate =====

function iniciarCombate() {
  inimigo = criarInimigo(rodada);
  document.getElementById("log").innerHTML = "";
  document.getElementById("btn-atacar").disabled = false;
  registrar(`Um ${inimigo.nome} aparece!`);
  atualizarCombate();
  mostrarTela("tela-combate");
}

function atualizarCombate() {
  document.getElementById("titulo-rodada").textContent = `Rodada ${rodada}`;

  // Jogador
  document.getElementById("arma-jogador").textContent =
    `${jogador.arma.icone} ${jogador.arma.nome} (Dano ${jogador.arma.dano})`;
  document.getElementById("hp-jogador").textContent =
    `HP: ${jogador.hp} / ${jogador.hpMaximo}`;
  document.getElementById("barra-jogador").style.width =
    (jogador.hp / jogador.hpMaximo) * 100 + "%";

  // Inimigo
  document.getElementById("nome-inimigo").textContent = inimigo.nome;
  document.getElementById("dano-inimigo").textContent = `Dano ${inimigo.dano}`;
  document.getElementById("hp-inimigo").textContent =
    `HP: ${inimigo.hp} / ${inimigo.hpMaximo}`;
  document.getElementById("barra-inimigo").style.width =
    (inimigo.hp / inimigo.hpMaximo) * 100 + "%";
}

function atacar() {
  // Turno do jogador
  inimigo.hp = Math.max(0, inimigo.hp - jogador.arma.dano);
  registrar(`Você ataca com ${jogador.arma.nome} e causa ${jogador.arma.dano} de dano.`);

  if (inimigo.hp <= 0) {
    atualizarCombate();
    vencer();
    return;
  }

  // Turno do inimigo
  jogador.hp = Math.max(0, jogador.hp - inimigo.dano);
  registrar(`O ${inimigo.nome} ataca e causa ${inimigo.dano} de dano.`);
  atualizarCombate();

  if (jogador.hp <= 0) {
    perder();
  }
}

// ===== Fim de combate =====

function vencer() {
  document.getElementById("btn-atacar").disabled = true;
  document.getElementById("texto-vitoria").textContent =
    `Você derrotou o ${inimigo.nome} na Rodada ${rodada}!`;
  setTimeout(() => mostrarTela("tela-vitoria"), 600);
}

function perder() {
  document.getElementById("btn-atacar").disabled = true;
  document.getElementById("texto-derrota").textContent =
    `Você foi derrotado na Rodada ${rodada}.`;
  setTimeout(() => mostrarTela("tela-derrota"), 600);
}

function proximaRodada() {
  rodada++;
  iniciarCombate();
}

function reiniciar() {
  montarTelaInicial();
  mostrarTela("tela-inicial");
}

// ===== Eventos =====

document.getElementById("btn-atacar").addEventListener("click", atacar);
document.getElementById("btn-proxima").addEventListener("click", proximaRodada);
document.getElementById("btn-reiniciar").addEventListener("click", reiniciar);

montarTelaInicial();
