// ===== Dados do jogo =====

// Cada classe tem Vida Máxima, Mana Máxima, Dano Base, Defesa, arma inicial e habilidade especial.
// Dano total = Dano Base + bônus da arma. A Defesa reduz o dano recebido.
const CLASSES = [
  { nome: "Guerreiro", icone: "⚔️", hp: 110, mana: 40, danoBase: 8, defesa: 2, descricao: "Equilibrado e versátil",
    arma: { nome: "Espada Longa",     tipo: "Espada",        icone: "🗡️", bonus: 4 },
    habilidade: { nome: "Golpe Poderoso", custo: 20, descricao: "Causa 2x o dano", multiplicador: 2 } },
  { nome: "Elfo",      icone: "🧝", hp: 85,  mana: 50, danoBase: 9, defesa: 1, descricao: "Ágil e preciso",
    arma: { nome: "Arco Élfico",      tipo: "Arco",          icone: "🏹", bonus: 6 },
    habilidade: { nome: "Tiro Certeiro", custo: 20, descricao: "Causa 2.5x o dano", multiplicador: 2.5 } },
  { nome: "Anão",      icone: "🧔", hp: 125, mana: 40, danoBase: 7, defesa: 3, descricao: "Robusto e teimoso",
    arma: { nome: "Machado de Guerra", tipo: "Machado",      icone: "🪓", bonus: 6 },
    habilidade: { nome: "Fúria Anã", custo: 20, descricao: "Causa 1.8x o dano e cura 15% da vida", multiplicador: 1.8, curaVida: 0.15 } },
  { nome: "Mago",      icone: "🧙", hp: 70,  mana: 80, danoBase: 9, defesa: 0, descricao: "Frágil, mas devastador",
    arma: { nome: "Cajado Arcano",    tipo: "Cajado",        icone: "🪄", bonus: 9 },
    habilidade: { nome: "Bola de Fogo", custo: 25, descricao: "Causa 3x o dano", multiplicador: 3 } },
  { nome: "Druida",    icone: "🌿", hp: 90,  mana: 60, danoBase: 8, defesa: 2, descricao: "Selvagem e resiliente",
    arma: { nome: "Garras Selvagens", tipo: "Adagas/Garras", icone: "🐾", bonus: 6 },
    habilidade: { nome: "Mordida Selvagem", custo: 20, descricao: "Causa 1.6x o dano e cura metade do dano", multiplicador: 1.6, rouboVida: 0.5 } },
  { nome: "Paladino",  icone: "🛡️", hp: 130, mana: 60, danoBase: 6, defesa: 4, descricao: "Defensor sagrado",
    arma: { nome: "Martelo Sagrado",  tipo: "Martelo",       icone: "🔨", bonus: 5 },
    habilidade: { nome: "Luz Sagrada", custo: 25, descricao: "Causa 1.5x o dano e cura 25% da vida", multiplicador: 1.5, curaVida: 0.25 } },
];

// Áreas do jogo: mudam a cada Boss derrotado (a cada 10 rodadas)
const AREAS = [
  { nome: "Floresta Sombria",    cor: "#4caf50", inimigo: "Goblin",          boss: "Rei Goblin" },
  { nome: "Cavernas Profundas",  cor: "#03a9f4", inimigo: "Morcego",         boss: "Aranha Gigante" },
  { nome: "Ruínas Esquecidas",   cor: "#ffb300", inimigo: "Esqueleto",       boss: "Lich" },
  { nome: "Castelo Amaldiçoado", cor: "#e91e63", inimigo: "Cavaleiro Negro", boss: "Vampiro Ancião" },
  { nome: "Abismo",              cor: "#9c27b0", inimigo: "Demônio",         boss: "Senhor do Abismo" },
];

// Recompensas fixas (além dos equipamentos sorteados)
const RECOMPENSAS = [
  { id: "dano", icone: "⚔️", nome: "Treinamento", normal: 2,   boss: 4, texto: v => `+${v} Dano Base` },
  { id: "cura", icone: "✨", nome: "Descanso",    normal: 0.4, boss: 0.8, texto: v => `Cura ${Math.round(v * 100)}% da vida` },
];

// Nomes de armas por tipo (cada classe só recebe armas do seu tipo)
const ARMAS_POR_TIPO = {
  "Espada":        ["Espada de Ferro", "Espada de Aço", "Espada Élfica", "Espada Rúnica", "Lâmina Lendária"],
  "Arco":          ["Arco Curto", "Arco Composto", "Arco Élfico", "Arco de Teixo", "Arco Estelar"],
  "Machado":       ["Machado de Ferro", "Machado de Aço", "Machado Anão", "Machado Rúnico", "Machado Titânico"],
  "Cajado":        ["Cajado de Carvalho", "Cajado de Cristal", "Cajado Arcano", "Cajado Rúnico", "Cajado Celestial"],
  "Adagas/Garras": ["Adagas de Ferro", "Garras de Aço", "Garras Selvagens", "Adagas Sombrias", "Garras Ancestrais"],
  "Martelo":       ["Martelo de Ferro", "Martelo de Guerra", "Martelo Sagrado", "Martelo Rúnico", "Martelo Divino"],
};

const ARMADURAS_NOMES = [
  "Túnica de Couro", "Cota de Malha", "Manto Élfico", "Peitoral de Aço", "Armadura Rúnica"
];

const ACESSORIOS_MODELOS = [
  { nome: "Anel de Safira",  icone: "💍", tipo: "mana",   fator: 10 },
  { nome: "Colar de Rubi",   icone: "📿", tipo: "hp",     fator: 15 },
  { nome: "Anel de Ferro",   icone: "💍", tipo: "dano",   fator: 2  },
  { nome: "Amuleto de Jade", icone: "🧿", tipo: "defesa", fator: 1  },
];

const CONSUMIVEIS = {
  pocaoVida:      { id: "pocaoVida",      nome: "Poção de Vida",      icone: "🧪", tipo: "curaHp",   valor: 0.45, descricao: "Restaura 45% da vida" },
  pocaoMana:      { id: "pocaoMana",      nome: "Poção de Mana",      icone: "💧", tipo: "curaMana", valor: 0.50, descricao: "Restaura 50% da mana" },
  pergaminhoFogo: { id: "pergaminhoFogo", nome: "Pergaminho de Fogo", icone: "📜", tipo: "dano",     fator: 2.2,  descricao: "Dano alto de fogo sem gastar mana" },
  pergaminhoRaio: { id: "pergaminhoRaio", nome: "Pergaminho de Raio", icone: "⚡", tipo: "dano",     fator: 2.4,  descricao: "Dano alto de raio sem gastar mana" },
};

const RODADAS_POR_AREA = 10;    // Boss a cada 10 rodadas
const CURA_POR_VITORIA = 0.05;  // Recupera só 5% da vida máxima após cada vitória
const REGEN_MANA_TURNO = 3;     // Pouca mana recuperada no fim de cada turno
const DIFICULDADE_ESQUIVA = 10; // Precisa tirar 10 ou mais no d20 para esquivar

// Estado atual do jogo
let jogador = null;
let inimigo = null;
let rodada = 1;
let combateAtivo = false;
let rolandoDado = false;
let recompensaEscolhida = false;

// ===== Funções auxiliares =====

function mostrarTela(id) {
  document.querySelectorAll(".tela").forEach(t => t.classList.remove("ativa"));
  document.getElementById(id).classList.add("ativa");
}

function registrar(mensagem) {
  const log = document.getElementById("log");
  const linha = document.createElement("p");
  linha.textContent = mensagem;
  log.appendChild(linha);
  log.scrollTop = log.scrollHeight;
}

function ehRodadaDeBoss(numeroRodada) {
  return numeroRodada % RODADAS_POR_AREA === 0;
}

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

function obterArea(numeroRodada) {
  const indice = Math.floor((numeroRodada - 1) / RODADAS_POR_AREA);
  const area = AREAS[indice % AREAS.length];
  const ciclo = Math.floor(indice / AREAS.length);
  const sufixo = ciclo > 0 ? " " + paraRomano(ciclo + 1) : "";
  return { ...area, nome: area.nome + sufixo };
}

function aplicarVisualDaArea(area) {
  document.documentElement.style.setProperty("--cor-area", area.cor);
}

function criarInimigo(numeroRodada) {
  const area = obterArea(numeroRodada);
  let hp = 28 + (numeroRodada - 1) * 6;
  let dano = 7 + Math.floor((numeroRodada - 1) * 1.4);

  if (ehRodadaDeBoss(numeroRodada)) {
    hp = hp * 3;
    dano = Math.floor(dano * 1.5);
    return { nome: "👑 " + area.boss, hp: hp, hpMaximo: hp, dano: dano, boss: true, defendendo: false };
  }

  return { nome: area.inimigo, hp: hp, hpMaximo: hp, dano: dano, boss: false, defendendo: false };
}

function curarJogador(quantidade) {
  const hpAntes = jogador.hp;
  jogador.hp = Math.min(jogador.hpMaximo, jogador.hp + Math.round(quantidade));
  return jogador.hp - hpAntes;
}

function recuperarMana(quantidade) {
  const manaAntes = jogador.mana;
  jogador.mana = Math.min(jogador.manaMaximo, jogador.mana + Math.round(quantidade));
  return jogador.mana - manaAntes;
}

function sortear(lista, quantidade) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia.slice(0, quantidade);
}

// Simula a rolagem visual de um dado d20 e retorna o valor (1 a 20)
function rolarD20(rotulo) {
  rolandoDado = true;
  atualizarBotoesDeAcao();

  const dadoEl = document.getElementById("dado-d20");
  const textoEl = document.getElementById("dado-texto");
  dadoEl.classList.remove("critico", "falha");
  dadoEl.classList.add("rolando");
  textoEl.textContent = `${rotulo} rolando d20...`;

  return new Promise(resolve => {
    const intervalo = setInterval(() => {
      dadoEl.textContent = Math.floor(Math.random() * 20) + 1;
    }, 55);

    setTimeout(() => {
      clearInterval(intervalo);
      const valor = Math.floor(Math.random() * 20) + 1;
      dadoEl.classList.remove("rolando");
      dadoEl.textContent = valor;

      if (valor === 20) {
        dadoEl.classList.add("critico");
        textoEl.textContent = `${rotulo} tirou 20! CRÍTICO!`;
      } else if (valor >= 16) {
        textoEl.textContent = `${rotulo} tirou ${valor}! Dano bônus!`;
      } else if (valor === 1) {
        dadoEl.classList.add("falha");
        textoEl.textContent = `${rotulo} tirou 1! Falha crítica!`;
      } else {
        textoEl.textContent = `${rotulo} tirou ${valor} no d20`;
      }

      rolandoDado = false;
      resolve(valor);
    }, 350);
  });
}

// Calcula o dano final a partir do d20 (mesma regra para jogador e inimigo):
// 1 = errou (0), 2-5 = raspão (50%), 6-15 = normal (100%), 16-19 = bônus (150%), 20 = crítico (200%)
function aplicarDadoNoDano(danoBase, valorDado) {
  if (valorDado === 1) return { dano: 0, tipo: "Errou" };
  if (valorDado <= 5) return { dano: Math.max(1, Math.floor(danoBase * 0.5)), tipo: "Raspão" };
  if (valorDado <= 15) return { dano: danoBase, tipo: "Acerto" };
  if (valorDado <= 19) return { dano: Math.round(danoBase * 1.5), tipo: "Dano Bônus" };
  return { dano: danoBase * 2, tipo: "CRÍTICO" };
}

// ===== Tela inicial =====

// Ícones SVG temáticos usados nos cards (herdam a cor do CSS via currentColor)
function svgIcone(chave) {
  const icones = {
    "Guerreiro": `<svg class="svg-rpg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.5 17.5L3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/></svg>`,
    "Elfo":      `<svg class="svg-rpg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20L20 4M14 4h6v6M5 12c2-4 6-7 11-7M12 19c4-2 7-6 7-11"/></svg>`,
    "Anão":      `<svg class="svg-rpg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3v18M6 6c2 2 4 2 6 0 2 2 4 2 6 0v5c-2 2-4 2-6 0-2 2-4 2-6 0z"/></svg>`,
    "Mago":      `<svg class="svg-rpg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2l1.8 4.2L18 8l-4.2 1.8L12 14l-1.8-4.2L6 8l4.2-1.8zM5 21l7-7"/></svg>`,
    "Druida":    `<svg class="svg-rpg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 3a9 9 0 0 0-9 9c0 3 1.5 5.5 4 7 4.5-1.5 7-6 7-11 0-2-.5-3.5-2-5zM8 19l-4 3"/></svg>`,
    "Paladino":  `<svg class="svg-rpg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3zM12 8v6M9 11h6"/></svg>`,
    "monstro":   `<svg class="svg-rpg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="11" r="7"/><circle cx="9.5" cy="10" r="1.2" fill="currentColor"/><circle cx="14.5" cy="10" r="1.2" fill="currentColor"/><path d="M9 18v3M12 18v3M15 18v3"/></svg>`,
    "boss":      `<svg class="svg-rpg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 18h18l-1.5-9-4.5 3-3-6-3 6-4.5-3zM5 21h14"/></svg>`,
  };
  return icones[chave] || "";
}

function montarTelaInicial() {
  const lista = document.getElementById("lista-classes");
  lista.innerHTML = "";

  CLASSES.forEach(classe => {
    const card = document.createElement("div");
    card.className = "card arma";
    card.tabIndex = 0;
    card.innerHTML = `
      <div class="icone">${svgIcone(classe.nome)}</div>
      <h3>${classe.nome}</h3>
      <p class="descricao">${classe.descricao}</p>
      <p class="arma-inicial">${classe.arma.icone} ${classe.arma.nome} <span class="bonus">+${classe.arma.bonus}</span></p>
      <ul class="status">
        <li>❤️ ${classe.hp}</li>
        <li>💧 ${classe.mana}</li>
        <li>⚔️ ${classe.danoBase}</li>
        <li>🛡️ ${classe.defesa}</li>
      </ul>
      <p class="descricao">✨ ${classe.habilidade.nome} (${classe.habilidade.custo} MP)</p>
    `;
    card.addEventListener("click", () => escolherClasse(classe));
    card.addEventListener("keydown", evento => {
      if (evento.key === "Enter" || evento.key === " ") {
        evento.preventDefault();
        escolherClasse(classe);
      }
    });
    lista.appendChild(card);
  });
}

function escolherClasse(classe) {
  jogador = {
    classe: classe,
    arma: { ...classe.arma },
    armadura: null,
    acessorio: null,
    mochila: { pocaoVida: 1 }, // começa com 1 Poção de Vida na mochila
    addons: { bonusMultiplicador: 0, reducaoCusto: 0 },
    hp: classe.hp,
    hpMaximo: classe.hp,
    mana: classe.mana,
    manaMaximo: classe.mana,
    danoBase: classe.danoBase,
    defesa: classe.defesa,
    esquivando: false,
  };
  rodada = 1;
  iniciarCombate();
}

function custoHabilidade() {
  return Math.max(5, jogador.classe.habilidade.custo - jogador.addons.reducaoCusto);
}

function multiplicadorHabilidade() {
  return jogador.classe.habilidade.multiplicador + jogador.addons.bonusMultiplicador;
}

function totalItensMochila() {
  return Object.values(jogador.mochila).reduce((soma, qtd) => soma + qtd, 0);
}

function textoAddons() {
  const partes = [];
  if (jogador.addons.bonusMultiplicador > 0) {
    partes.push(`+${Math.round(jogador.addons.bonusMultiplicador * 100)}% dano`);
  }
  if (jogador.addons.reducaoCusto > 0) {
    partes.push(`-${jogador.addons.reducaoCusto} MP custo`);
  }
  if (partes.length === 0) return `<span class="vazio">Nenhum</span>`;
  return `🔮 <span class="bonus">${jogador.classe.habilidade.nome} (${partes.join(", ")})</span>`;
}

function danoDoJogador() {
  const bonusAcessorio = jogador.acessorio && jogador.acessorio.dano ? jogador.acessorio.dano : 0;
  return jogador.danoBase + jogador.arma.bonus + bonusAcessorio;
}

function defesaTotal() {
  const defArmadura = jogador.armadura ? jogador.armadura.defesa : 0;
  const defAcessorio = jogador.acessorio && jogador.acessorio.defesa ? jogador.acessorio.defesa : 0;
  return jogador.defesa + defArmadura + defAcessorio;
}

function esquivaBonus() {
  const esqArmadura = jogador.armadura ? jogador.armadura.esquiva : 0;
  const esqAcessorio = jogador.acessorio && jogador.acessorio.esquiva ? jogador.acessorio.esquiva : 0;
  return esqArmadura + esqAcessorio;
}

// Cada +5% de esquiva reduz em 1 o valor necessário no d20 (mínimo 2)
function dificuldadeEsquiva() {
  return Math.max(2, DIFICULDADE_ESQUIVA - Math.round(esquivaBonus() / 5));
}

function danoRecebido(danoInimigo) {
  return Math.max(1, danoInimigo - defesaTotal());
}

// Formata um texto curto para armadura ou acessório
function textoEquipamento(item) {
  if (!item) return `<span class="vazio">Nenhum</span>`;
  const partes = [];
  if (item.defesa)  partes.push(`+${item.defesa} Def`);
  if (item.esquiva) partes.push(`+${item.esquiva}% Esq`);
  if (item.dano)    partes.push(`+${item.dano} Dano`);
  if (item.hp)      partes.push(`+${item.hp} HP`);
  if (item.mana)    partes.push(`+${item.mana} MP`);
  return `${item.icone} ${item.nome} <span class="bonus">(${partes.join(", ")})</span>`;
}

// ===== Combate =====

function fecharMochila() {
  document.getElementById("painel-mochila").classList.add("oculto");
}

function iniciarCombate() {
  inimigo = criarInimigo(rodada);
  combateAtivo = true;
  rolandoDado = false;
  jogador.esquivando = false;
  fecharMochila();
  aplicarVisualDaArea(obterArea(rodada));
  document.getElementById("log").innerHTML = "";
  document.getElementById("card-inimigo").classList.toggle("boss", inimigo.boss);
  document.getElementById("dado-d20").textContent = "20";
  document.getElementById("dado-d20").classList.remove("critico", "falha", "rolando");
  document.getElementById("dado-texto").textContent = "Escolha uma ação para rolar o d20";
  registrar(inimigo.boss ? `⚠️ BOSS: ${inimigo.nome} apareceu!` : `${inimigo.nome} aparece!`);
  atualizarCombate();
  mostrarTela("tela-combate");
}

function atualizarCombate() {
  document.getElementById("nome-area").textContent = `📍 ${obterArea(rodada).nome}`;
  document.getElementById("titulo-rodada").textContent =
    ehRodadaDeBoss(rodada) ? `Rodada ${rodada} - BOSS` : `Rodada ${rodada}`;

  // Jogador: classe, status, HP, Mana, 3 slots de equipamento e addons
  const classe = jogador.classe;
  const arma = jogador.arma;
  const extraEsq = esquivaBonus() > 0 ? ` | 💨 +${esquivaBonus()}% Esq` : "";
  document.getElementById("classe-jogador").textContent = `${classe.icone} ${classe.nome}`;
  document.getElementById("status-jogador").textContent =
    `⚔️ Dano ${danoDoJogador()} | 🛡️ Defesa ${defesaTotal()}${extraEsq}`;
  document.getElementById("hp-jogador").textContent = `HP: ${jogador.hp} / ${jogador.hpMaximo}`;
  document.getElementById("barra-jogador").style.width = (jogador.hp / jogador.hpMaximo) * 100 + "%";
  document.getElementById("mp-jogador").textContent = `Mana: ${jogador.mana} / ${jogador.manaMaximo}`;
  document.getElementById("barra-mana").style.width = (jogador.mana / jogador.manaMaximo) * 100 + "%";

  document.getElementById("arma-jogador").innerHTML =
    `${arma.icone} ${arma.nome} <span class="bonus">(+${arma.bonus} Dano)</span>`;
  document.getElementById("armadura-jogador").innerHTML = textoEquipamento(jogador.armadura);
  document.getElementById("acessorio-jogador").innerHTML = textoEquipamento(jogador.acessorio);
  document.getElementById("addons-jogador").innerHTML = textoAddons();

  // Inimigo
  document.getElementById("icone-inimigo").innerHTML = svgIcone(inimigo.boss ? "boss" : "monstro");
  document.getElementById("nome-inimigo").textContent = inimigo.nome;
  document.getElementById("dano-inimigo").textContent = `⚔️ Dano ${inimigo.dano}`;
  document.getElementById("hp-inimigo").textContent = `HP: ${inimigo.hp} / ${inimigo.hpMaximo}`;
  document.getElementById("barra-inimigo").style.width = (inimigo.hp / inimigo.hpMaximo) * 100 + "%";

  atualizarBotoesDeAcao();
}

function atualizarBotoesDeAcao() {
  const habilidade = jogador.classe.habilidade;
  const custo = custoHabilidade();
  const qtdMochila = totalItensMochila();
  const btnHabilidade = document.getElementById("btn-habilidade");
  const btnMochila = document.getElementById("btn-mochila");
  const bloqueado = !combateAtivo || rolandoDado;

  btnHabilidade.textContent = `✨ ${habilidade.nome} (${custo} MP)`;
  btnHabilidade.title = habilidade.descricao;
  btnMochila.textContent = `🎒 Mochila (${qtdMochila})`;

  document.getElementById("btn-atacar").disabled = bloqueado;
  document.getElementById("btn-esquivar").disabled = bloqueado;
  btnHabilidade.disabled = bloqueado || jogador.mana < custo;
  btnMochila.disabled = bloqueado || qtdMochila <= 0;
}

function causarDano(dano) {
  let danoFinal = dano;
  if (inimigo.defendendo) {
    danoFinal = Math.max(1, Math.floor(dano * 0.5));
    inimigo.defendendo = false;
    registrar(`🛡️ ${inimigo.nome} estava em postura defensiva e reduziu o dano para ${danoFinal}!`);
  }

  inimigo.hp = Math.max(0, inimigo.hp - danoFinal);
  if (inimigo.hp <= 0) {
    atualizarCombate();
    vencer();
    return true;
  }
  return false;
}

// Ação 1: ataque físico normal com d20
async function atacar() {
  if (!combateAtivo || rolandoDado) return;
  fecharMochila();

  const dado = await rolarD20("Você");
  const resultado = aplicarDadoNoDano(danoDoJogador(), dado);

  if (resultado.dano === 0) {
    registrar(`🎲 d20: ${dado} — Você errou o ataque!`);
  } else {
    registrar(`🎲 d20: ${dado} (${resultado.tipo}) — Você ataca com ${jogador.arma.nome} e causa ${resultado.dano} de dano.`);
    if (causarDano(resultado.dano)) return;
  }

  await turnoDoInimigo();
}

// Ação 2: habilidade especial da classe (gasta Mana + rola d20, com bônus dos Addons)
async function usarHabilidade() {
  const habilidade = jogador.classe.habilidade;
  const custo = custoHabilidade();
  if (!combateAtivo || rolandoDado || jogador.mana < custo) return;
  fecharMochila();

  jogador.mana -= custo;
  atualizarCombate();

  const dado = await rolarD20(habilidade.nome);
  const danoBruto = Math.round(danoDoJogador() * multiplicadorHabilidade());
  const resultado = aplicarDadoNoDano(danoBruto, dado);

  if (resultado.dano === 0) {
    registrar(`🎲 d20: ${dado} — ${habilidade.nome} falhou!`);
  } else {
    let cura = 0;
    if (habilidade.curaVida) cura += curarJogador(jogador.hpMaximo * habilidade.curaVida);
    if (habilidade.rouboVida) cura += curarJogador(resultado.dano * habilidade.rouboVida);
    const textoCura = cura > 0 ? ` (+${cura} HP)` : "";
    registrar(`🎲 d20: ${dado} (${resultado.tipo}) — ✨ ${habilidade.nome} causa ${resultado.dano} de dano!${textoCura}`);
    if (causarDano(resultado.dano)) return;
  }

  await turnoDoInimigo();
}

// Ação 3: tentar esquivar do próximo ataque do inimigo (bônus de equipamento reduz a dificuldade)
async function esquivar() {
  if (!combateAtivo || rolandoDado) return;
  fecharMochila();

  const alvo = dificuldadeEsquiva();
  const dado = await rolarD20("Esquiva");
  if (dado >= alvo) {
    jogador.esquivando = true;
    registrar(`🎲 d20: ${dado} (precisava ${alvo}+) — 💨 Você se prepara para esquivar!`);
  } else {
    jogador.esquivando = false;
    registrar(`🎲 d20: ${dado} (precisava ${alvo}+) — Você tropeçou e não conseguiu esquivar!`);
  }

  await turnoDoInimigo();
}

// Ação 4: abre ou fecha o painel da mochila com os itens disponíveis
function toggleMochila() {
  if (!combateAtivo || rolandoDado || totalItensMochila() <= 0) return;

  const painel = document.getElementById("painel-mochila");
  if (!painel.classList.contains("oculto")) {
    fecharMochila();
    return;
  }

  const lista = document.getElementById("lista-itens");
  lista.innerHTML = "";

  Object.entries(jogador.mochila).forEach(([id, qtd]) => {
    if (qtd <= 0) return;
    const item = CONSUMIVEIS[id];
    const btn = document.createElement("button");
    btn.textContent = `${item.icone} ${item.nome} (x${qtd})`;
    btn.title = item.descricao;
    btn.addEventListener("click", () => usarItem(id));
    lista.appendChild(btn);
  });

  const btnFechar = document.createElement("button");
  btnFechar.textContent = "Fechar";
  btnFechar.addEventListener("click", fecharMochila);
  lista.appendChild(btnFechar);

  painel.classList.remove("oculto");
}

// Usa uma Poção ou Pergaminho da mochila e consome o turno
async function usarItem(id) {
  if (!combateAtivo || rolandoDado || !jogador.mochila[id]) return;

  fecharMochila();
  jogador.mochila[id]--;
  const item = CONSUMIVEIS[id];

  if (item.tipo === "curaHp") {
    const cura = curarJogador(jogador.hpMaximo * item.valor);
    registrar(`${item.icone} Você usou ${item.nome} e recuperou ${cura} HP!`);
    atualizarCombate();
  } else if (item.tipo === "curaMana") {
    const rec = recuperarMana(jogador.manaMaximo * item.valor);
    registrar(`${item.icone} Você usou ${item.nome} e recuperou ${rec} Mana!`);
    atualizarCombate();
  } else if (item.tipo === "dano") {
    const dado = await rolarD20(item.nome);
    const danoBruto = Math.round(danoDoJogador() * item.fator) + rodada * 2;
    const resultado = aplicarDadoNoDano(danoBruto, dado);
    if (resultado.dano === 0) {
      registrar(`🎲 d20: ${dado} — ${item.icone} ${item.nome} falhou!`);
    } else {
      registrar(`🎲 d20: ${dado} (${resultado.tipo}) — ${item.icone} ${item.nome} causa ${resultado.dano} de dano elemental!`);
      if (causarDano(resultado.dano)) return;
    }
  }

  await turnoDoInimigo();
}

// Turno do inimigo: escolhe entre 3 ações (Ataque Normal, Golpe Pesado, Postura Defensiva), rola d20 e regenera pouca mana
async function turnoDoInimigo() {
  const sorteio = Math.random();
  let acao = "normal";
  if (sorteio >= 0.80) acao = "defesa";
  else if (sorteio >= 0.55) acao = "pesado";

  const dado = await rolarD20(inimigo.nome);

  if (acao === "defesa") {
    if (dado === 1) {
      registrar(`🎲 d20: ${dado} — ${inimigo.nome} tentou entrar em Postura Defensiva, mas falhou!`);
    } else {
      inimigo.defendendo = true;
      registrar(`🎲 d20: ${dado} — 🛡️ ${inimigo.nome} assumiu Postura Defensiva (próximo ataque reduzido pela metade)!`);
    }
  } else if (jogador.esquivando) {
    const nomeAcao = acao === "pesado" ? "Golpe Pesado" : "Ataque Normal";
    registrar(`💨 Você esquivou do ${nomeAcao} de ${inimigo.nome} (d20: ${dado})!`);
  } else {
    const danoBaseInimigo = acao === "pesado" ? Math.round(inimigo.dano * 1.5) : inimigo.dano;
    const nomeAcao = acao === "pesado" ? "💥 Golpe Pesado" : "Ataque Normal";
    const resultado = aplicarDadoNoDano(danoBaseInimigo, dado);

    if (resultado.dano === 0) {
      registrar(`🎲 d20: ${dado} — ${inimigo.nome} usou ${nomeAcao} e errou!`);
    } else {
      const danoSofrido = danoRecebido(resultado.dano);
      jogador.hp = Math.max(0, jogador.hp - danoSofrido);
      registrar(`🎲 d20: ${dado} (${resultado.tipo}) — ${inimigo.nome} usou ${nomeAcao} e causou ${danoSofrido} de dano.`);
    }
  }

  // Fim do turno: limpa esquiva e regenera pouca mana
  jogador.esquivando = false;
  recuperarMana(REGEN_MANA_TURNO);
  atualizarCombate();

  if (jogador.hp <= 0) {
    perder();
  }
}

// ===== Fim de combate =====

function vencer() {
  combateAtivo = false;
  atualizarBotoesDeAcao();

  const cura = curarJogador(jogador.hpMaximo * CURA_POR_VITORIA);
  const manaRec = recuperarMana(REGEN_MANA_TURNO);

  let texto = `Você derrotou ${inimigo.nome} na Rodada ${rodada}! ` +
    `(+${cura} HP, +${manaRec} Mana)`;
  if (inimigo.boss) {
    texto += ` Nova área liberada: ${obterArea(rodada + 1).nome}!`;
  }
  document.getElementById("texto-vitoria").textContent = texto;
  montarRecompensas(inimigo.boss);
  setTimeout(() => mostrarTela("tela-vitoria"), 600);
}

// Gera uma arma do mesmo tipo da classe do jogador, escalada pela rodada
function gerarArma(deBoss) {
  const tipo = jogador.classe.arma.tipo;
  const nomes = ARMAS_POR_TIPO[tipo];
  const nivel = Math.min(nomes.length - 1, Math.floor((rodada - 1) / 6));
  const bonus = 5 + Math.floor(rodada * 0.9) + Math.floor(Math.random() * 3) + (deBoss ? 3 : 0);

  return {
    categoria: "equipamento",
    slot: "arma",
    icone: jogador.classe.arma.icone,
    nome: nomes[nivel],
    item: { nome: nomes[nivel], tipo: tipo, icone: jogador.classe.arma.icone, bonus: bonus },
    descricao: `+${bonus} Dano`,
  };
}

// Gera uma armadura/roupa escalada pela rodada
function gerarArmadura(deBoss) {
  const nivel = Math.min(ARMADURAS_NOMES.length - 1, Math.floor((rodada - 1) / 6));
  const defesa = 2 + Math.floor(rodada / 3) + (deBoss ? 2 : 0);
  const esquiva = (Math.floor(Math.random() * 3) + (deBoss ? 1 : 0)) * 5; // 0%, 5%, 10% ou 15%
  const nome = ARMADURAS_NOMES[nivel];

  const partes = [`+${defesa} Defesa`];
  if (esquiva > 0) partes.push(`+${esquiva}% Esquiva`);

  return {
    categoria: "equipamento",
    slot: "armadura",
    icone: "🧥",
    nome: nome,
    item: { nome: nome, icone: "🧥", defesa: defesa, esquiva: esquiva },
    descricao: partes.join(" e "),
  };
}

// Gera um acessório (Anel ou Colar) escalado pela rodada
function gerarAcessorio(deBoss) {
  const modelo = ACESSORIOS_MODELOS[Math.floor(Math.random() * ACESSORIOS_MODELOS.length)];
  const escala = 1 + Math.floor(rodada / 4) + (deBoss ? 1 : 0);
  const valor = modelo.fator * escala;
  const item = { nome: modelo.nome, icone: modelo.icone, [modelo.tipo]: valor };

  const rotulos = { mana: "Mana Máxima", hp: "Vida Máxima", dano: "Dano", defesa: "Defesa" };
  return {
    categoria: "equipamento",
    slot: "acessorio",
    icone: modelo.icone,
    nome: modelo.nome,
    item: item,
    descricao: `+${valor} ${rotulos[modelo.tipo]}`,
  };
}

// Monta o texto de comparação entre o equipamento novo e o atual
function textoComparacao(recompensa) {
  const atual = jogador[recompensa.slot];
  if (recompensa.slot === "arma") {
    const diff = recompensa.item.bonus - atual.bonus;
    const classe = diff > 0 ? "melhor" : diff < 0 ? "pior" : "";
    const sinal = diff > 0 ? `+${diff}` : `${diff}`;
    return `Atual: ${atual.nome} (+${atual.bonus}) <span class="${classe}">[${sinal} Dano]</span>`;
  }
  if (!atual) {
    return `<span class="melhor">Slot vazio (Novo equipamento!)</span>`;
  }
  const detalhesAtual = [];
  if (atual.defesa)  detalhesAtual.push(`+${atual.defesa} Def`);
  if (atual.esquiva) detalhesAtual.push(`+${atual.esquiva}% Esq`);
  if (atual.dano)    detalhesAtual.push(`+${atual.dano} Dano`);
  if (atual.hp)      detalhesAtual.push(`+${atual.hp} HP`);
  if (atual.mana)    detalhesAtual.push(`+${atual.mana} MP`);
  return `Substitui: ${atual.nome} (${detalhesAtual.join(", ")})`;
}

// Gera um consumível (Poção ou Pergaminho) para guardar na mochila
function gerarConsumivel(deBoss) {
  const lista = Object.values(CONSUMIVEIS);
  const item = lista[Math.floor(Math.random() * lista.length)];
  const qtd = deBoss ? 2 : 1;
  return {
    categoria: "consumivel",
    itemId: item.id,
    quantidade: qtd,
    icone: item.icone,
    nome: `${item.nome}${qtd > 1 ? ` (x${qtd})` : ""}`,
    descricao: `${item.descricao} — vai para a mochila`,
  };
}

// Gera um Addon/Runa que melhora permanentemente a Habilidade Especial da classe
function gerarAddon(deBoss) {
  const dePoder = Math.random() < 0.55;
  if (dePoder) {
    const ganho = deBoss ? 0.5 : 0.3;
    return {
      categoria: "addon",
      tipo: "poder",
      valor: ganho,
      icone: "🔮",
      nome: "Runa de Poder",
      descricao: `+${Math.round(ganho * 100)}% dano em ${jogador.classe.habilidade.nome}`,
    };
  }
  const reducao = deBoss ? 6 : 4;
  return {
    categoria: "addon",
    tipo: "custo",
    valor: reducao,
    icone: "💎",
    nome: "Runa de Eficiência",
    descricao: `-${reducao} MP no custo de ${jogador.classe.habilidade.nome}`,
  };
}

// Sorteia 3 opções variadas (equipamentos, consumíveis, addons e bônus)
function montarRecompensas(deBoss) {
  recompensaEscolhida = false;
  document.getElementById("btn-proxima").disabled = true;
  document.getElementById("titulo-recompensa").textContent =
    deBoss ? "👑 Recompensa de Boss! Escolha 1:" : "Escolha 1 recompensa:";

  const lista = document.getElementById("lista-recompensas");
  lista.innerHTML = "";

  const extras = RECOMPENSAS.map(r => {
    const valor = deBoss ? r.boss : r.normal;
    return { categoria: "bonus", id: r.id, icone: r.icone, nome: r.nome, valor: valor, descricao: r.texto(valor) };
  });

  const pool = [
    gerarArma(deBoss),
    gerarArmadura(deBoss),
    gerarAcessorio(deBoss),
    gerarConsumivel(deBoss),
    gerarAddon(deBoss),
    ...extras,
  ];
  const opcoes = sortear(pool, 3);

  opcoes.forEach(opcao => {
    const card = document.createElement("div");
    card.className = "card arma recompensa";
    card.tabIndex = 0;

    const comparacao = opcao.categoria === "equipamento"
      ? `<p class="comparacao">${textoComparacao(opcao)}</p>`
      : "";

    card.innerHTML = `
      <div class="icone">${opcao.icone}</div>
      <h3>${opcao.nome}</h3>
      <p>${opcao.descricao}</p>
      ${comparacao}
    `;
    const escolher = () => escolherRecompensa(opcao, card);
    card.addEventListener("click", escolher);
    card.addEventListener("keydown", evento => {
      if (evento.key === "Enter" || evento.key === " ") {
        evento.preventDefault();
        escolher();
      }
    });
    lista.appendChild(card);
  });
}

// Aplica a recompensa escolhida (equipamento, consumível, addon ou bônus)
function escolherRecompensa(opcao, card) {
  if (recompensaEscolhida) return;
  recompensaEscolhida = true;

  if (opcao.categoria === "equipamento") {
    const antigo = jogador[opcao.slot];
    const novo = opcao.item;

    // Se o acessório antigo dava HP/Mana máxima, remove o bônus antigo antes de aplicar o novo
    if (antigo && antigo.hp) jogador.hpMaximo = Math.max(10, jogador.hpMaximo - antigo.hp);
    if (antigo && antigo.mana) jogador.manaMaximo = Math.max(0, jogador.manaMaximo - antigo.mana);

    if (novo.hp) { jogador.hpMaximo += novo.hp; jogador.hp += novo.hp; }
    if (novo.mana) { jogador.manaMaximo += novo.mana; jogador.mana += novo.mana; }

    jogador.hp = Math.max(1, Math.min(jogador.hp, jogador.hpMaximo));
    jogador.mana = Math.max(0, Math.min(jogador.mana, jogador.manaMaximo));
    jogador[opcao.slot] = novo;
  } else if (opcao.categoria === "consumivel") {
    jogador.mochila[opcao.itemId] = (jogador.mochila[opcao.itemId] || 0) + opcao.quantidade;
  } else if (opcao.categoria === "addon") {
    if (opcao.tipo === "poder") jogador.addons.bonusMultiplicador += opcao.valor;
    else jogador.addons.reducaoCusto += opcao.valor;
  } else if (opcao.id === "dano") {
    jogador.danoBase += opcao.valor;
  } else if (opcao.id === "cura") {
    curarJogador(jogador.hpMaximo * opcao.valor);
  }

  document.querySelectorAll("#lista-recompensas .recompensa").forEach(c => {
    c.classList.add(c === card ? "escolhida" : "descartada");
  });
  document.getElementById("resumo-jogador").textContent =
    `❤️ ${jogador.hp}/${jogador.hpMaximo} | 💧 ${jogador.mana}/${jogador.manaMaximo} | ⚔️ ${danoDoJogador()} | 🛡️ ${defesaTotal()} | 🎒 ${totalItensMochila()}`;
  document.getElementById("btn-proxima").disabled = false;
}

function perder() {
  combateAtivo = false;
  fecharMochila();
  atualizarBotoesDeAcao();
  document.getElementById("texto-derrota").textContent =
    `Você foi derrotado na Rodada ${rodada} (${obterArea(rodada).nome}).`;
  setTimeout(() => mostrarTela("tela-derrota"), 600);
}

function proximaRodada() {
  if (!recompensaEscolhida) return;
  document.getElementById("resumo-jogador").textContent = "";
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
document.getElementById("btn-habilidade").addEventListener("click", usarHabilidade);
document.getElementById("btn-esquivar").addEventListener("click", esquivar);
document.getElementById("btn-mochila").addEventListener("click", toggleMochila);
document.getElementById("btn-proxima").addEventListener("click", proximaRodada);
document.getElementById("btn-reiniciar").addEventListener("click", reiniciar);

montarTelaInicial();
