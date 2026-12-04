// ===== Dados do jogo =====

// Cada classe começa com sua própria arma, vida e dano
const CLASSES = [
  { nome: "Guerreiro", icone: "🛡️", arma: "Espada",  iconeArma: "🗡️", hp: 120, dano: 10, descricao: "Resistente" },
  { nome: "Arqueiro",  icone: "🎯", arma: "Arco",    iconeArma: "🏹", hp: 90,  dano: 13, descricao: "Equilibrado" },
  { nome: "Mago",      icone: "🔮", arma: "Cajado",  iconeArma: "🪄", hp: 70,  dano: 17, descricao: "Frágil, mas forte" },
];

// Áreas do jogo: mudam a cada Boss derrotado (a cada 10 rodadas)
const AREAS = [
  { nome: "Floresta Sombria",    cor: "#4caf50", inimigo: "Goblin",    boss: "Rei Goblin" },
  { nome: "Cavernas Profundas",  cor: "#03a9f4", inimigo: "Morcego",   boss: "Aranha Gigante" },
  { nome: "Ruínas Esquecidas",   cor: "#ffb300", inimigo: "Esqueleto", boss: "Lich" },
  { nome: "Castelo Amaldiçoado", cor: "#e91e63", inimigo: "Cavaleiro Negro", boss: "Vampiro Ancião" },
  { nome: "Abismo",              cor: "#9c27b0", inimigo: "Demônio",   boss: "Senhor do Abismo" },
];

const RODADAS_POR_AREA = 10;    // Boss a cada 10 rodadas
const CURA_POR_VITORIA = 0.2;   // Recupera 20% da vida máxima após cada vitória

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

// Verifica se a rodada é de Boss (10, 20, 30...)
function ehRodadaDeBoss(numeroRodada) {
  return numeroRodada % RODADAS_POR_AREA === 0;
}

// Converte um número para algarismos romanos (ex: 4 -> "IV")
function paraRomano(numero) {
  const tabela = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"],
                  [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  let resultado = "";
  for (const [valor, simbolo] of tabela) {
    while (numero >= valor) {
      resultado += simbolo;
      numero -= valor;
    }
  }
  return resultado;
}

// Retorna a área da rodada. Depois da última área, ela se repete com nível maior (ex: "Abismo II")
function obterArea(numeroRodada) {
  const indice = Math.floor((numeroRodada - 1) / RODADAS_POR_AREA);
  const area = AREAS[indice % AREAS.length];
  const ciclo = Math.floor(indice / AREAS.length);
  const sufixo = ciclo > 0 ? " " + paraRomano(ciclo + 1) : "";
  return { ...area, nome: area.nome + sufixo };
}

// Aplica a cor da área atual no visual do jogo
function aplicarVisualDaArea(area) {
  document.documentElement.style.setProperty("--cor-area", area.cor);
}

// Cria o inimigo da rodada (fica mais forte a cada rodada; o Boss é bem mais forte)
function criarInimigo(numeroRodada) {
  const area = obterArea(numeroRodada);
  let hp = 25 + (numeroRodada - 1) * 5;
  let dano = 4 + Math.floor((numeroRodada - 1) / 2);

  if (ehRodadaDeBoss(numeroRodada)) {
    hp = hp * 3;
    dano = Math.floor(dano * 1.5);
    return { nome: "👑 " + area.boss, hp: hp, hpMaximo: hp, dano: dano, boss: true };
  }

  return { nome: area.inimigo, hp: hp, hpMaximo: hp, dano: dano, boss: false };
}

// ===== Tela inicial =====

function montarTelaInicial() {
  const lista = document.getElementById("lista-classes");
  lista.innerHTML = "";

  CLASSES.forEach(classe => {
    const card = document.createElement("div");
    card.className = "card arma";
    card.innerHTML = `
      <div class="icone">${classe.icone}</div>
      <h3>${classe.nome}</h3>
      <p>${classe.descricao}</p>
      <p>${classe.iconeArma} ${classe.arma}</p>
      <p>Vida: <strong>${classe.hp}</strong> | Dano: <strong>${classe.dano}</strong></p>
    `;
    card.addEventListener("click", () => escolherClasse(classe));
    lista.appendChild(card);
  });
}

function escolherClasse(classe) {
  jogador = { classe: classe, hp: classe.hp, hpMaximo: classe.hp, dano: classe.dano };
  rodada = 1;
  iniciarCombate();
}

// ===== Combate =====

function iniciarCombate() {
  inimigo = criarInimigo(rodada);
  aplicarVisualDaArea(obterArea(rodada));
  document.getElementById("log").innerHTML = "";
  document.getElementById("btn-atacar").disabled = false;
  document.getElementById("card-inimigo").classList.toggle("boss", inimigo.boss);
  registrar(inimigo.boss ? `⚠️ O BOSS ${inimigo.nome} apareceu!` : `Um ${inimigo.nome} aparece!`);
  atualizarCombate();
  mostrarTela("tela-combate");
}

function atualizarCombate() {
  document.getElementById("nome-area").textContent = `📍 ${obterArea(rodada).nome}`;
  document.getElementById("titulo-rodada").textContent =
    ehRodadaDeBoss(rodada) ? `Rodada ${rodada} - BOSS` : `Rodada ${rodada}`;

  // Jogador
  const classe = jogador.classe;
  document.getElementById("classe-jogador").textContent = `${classe.icone} ${classe.nome}`;
  document.getElementById("arma-jogador").textContent =
    `${classe.iconeArma} ${classe.arma} (Dano ${jogador.dano})`;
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
  // Segurança: não ataca se o combate já acabou
  if (inimigo.hp <= 0 || jogador.hp <= 0) return;

  // Turno do jogador
  inimigo.hp = Math.max(0, inimigo.hp - jogador.dano);
  registrar(`Você ataca com ${jogador.classe.arma} e causa ${jogador.dano} de dano.`);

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

  // Pequena cura após cada vitória (sem passar da vida máxima)
  const hpAntes = jogador.hp;
  jogador.hp = Math.min(jogador.hpMaximo, jogador.hp + Math.round(jogador.hpMaximo * CURA_POR_VITORIA));
  const cura = jogador.hp - hpAntes;

  let texto = `Você derrotou o ${inimigo.nome} na Rodada ${rodada}! ` +
    `(+${cura} HP, agora ${jogador.hp}/${jogador.hpMaximo})`;
  if (inimigo.boss) {
    texto += ` Uma nova área foi liberada: ${obterArea(rodada + 1).nome}!`;
  }
  document.getElementById("texto-vitoria").textContent = texto;
  setTimeout(() => mostrarTela("tela-vitoria"), 600);
}

function perder() {
  document.getElementById("btn-atacar").disabled = true;
  document.getElementById("texto-derrota").textContent =
    `Você foi derrotado na Rodada ${rodada} (${obterArea(rodada).nome}).`;
  setTimeout(() => mostrarTela("tela-derrota"), 600);
}

function proximaRodada() {
  rodada++;
  iniciarCombate();
}

function reiniciar() {
  aplicarVisualDaArea(AREAS[0]);
  montarTelaInicial();
  mostrarTela("tela-inicial");
}

// ===== Eventos =====

document.getElementById("btn-atacar").addEventListener("click", atacar);
document.getElementById("btn-proxima").addEventListener("click", proximaRodada);
document.getElementById("btn-reiniciar").addEventListener("click", reiniciar);

montarTelaInicial();
