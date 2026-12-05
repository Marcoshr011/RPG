// ===== Dados do jogo =====

// Cada classe tem Vida Máxima, Mana Máxima, Dano Base, Defesa, arma inicial e habilidade especial.
// Dano total = Dano Base + bônus da arma. A Defesa reduz o dano recebido.
const CLASSES = [
  { nome: "Guerreiro", icone: "⚔️", hp: 110, mana: 40, danoBase: 8, defesa: 2, descricao: "Equilibrado e versátil",
    atributos: { forca: 4, destreza: 2, inteligencia: 1, percepcao: 2 },
    arma: { nome: "Espada Longa",     tipo: "Espada",        icone: "🗡️", bonus: 4 },
    reliquiaInicial: { id: "sangueArdente", icone: "🩸", nome: "Sangue Ardente", descricao: "Cura 6 HP ao vencer cada combate." },
    deckInicial: ["golpe", "golpe", "golpe", "golpe", "golpe", "defender", "defender", "defender", "defender", "golpePesado"],
    habilidade: { nome: "Golpe Poderoso", custo: 20, descricao: "Causa 2x o dano", multiplicador: 2 },
    habilidade2: { nome: "Grito de Guerra", custo: 15, tipo: "buffForca", turnos: 3, descricao: "+3 Força e +2 Defesa por 3 turnos" } },
  { nome: "Elfo",      icone: "🧝", hp: 85,  mana: 50, danoBase: 9, defesa: 1, descricao: "Ágil e preciso",
    atributos: { forca: 1, destreza: 4, inteligencia: 2, percepcao: 4 },
    arma: { nome: "Arco Élfico",      tipo: "Arco",          icone: "🏹", bonus: 6 },
    reliquiaInicial: { id: "anelSerpente", icone: "🐍", nome: "Anel da Víbora", descricao: "Compra +2 cartas no 1º turno de cada combate." },
    deckInicial: ["golpe", "golpe", "golpe", "golpe", "defender", "defender", "defender", "defender", "tiroRapido", "dardoVeneno"],
    habilidade: { nome: "Tiro Certeiro", custo: 20, descricao: "Causa 2.5x o dano", multiplicador: 2.5 },
    habilidade2: { nome: "Olhos de Águia", custo: 15, tipo: "garanteCritico", turnos: 1, descricao: "Próximo ataque tem acerto Crítico garantido" } },
  { nome: "Anão",      icone: "🧔", hp: 125, mana: 40, danoBase: 7, defesa: 3, descricao: "Robusto e teimoso",
    atributos: { forca: 4, destreza: 1, inteligencia: 1, percepcao: 3 },
    arma: { nome: "Machado de Guerra", tipo: "Machado",      icone: "🪓", bonus: 6 },
    reliquiaInicial: { id: "bastiãoPedra", icone: "🪨", nome: "Runa do Bastião", descricao: "Conserva até 6 de Bloqueio de um turno para o outro." },
    deckInicial: ["golpe", "golpe", "golpe", "golpe", "defender", "defender", "defender", "defender", "barreiraFerro", "espinhos"],
    habilidade: { nome: "Fúria Anã", custo: 20, descricao: "Causa 1.8x o dano e cura 15% da vida", multiplicador: 1.8, curaVida: 0.15 },
    habilidade2: { nome: "Pele de Pedra", custo: 15, tipo: "pelePedra", turnos: 2, descricao: "Reduz dano recebido pela metade por 2 turnos" } },
  { nome: "Mago",      icone: "🧙", hp: 70,  mana: 80, danoBase: 9, defesa: 0, descricao: "Frágil, mas devastador",
    atributos: { forca: 0, destreza: 2, inteligencia: 5, percepcao: 2 },
    arma: { nome: "Cajado Arcano",    tipo: "Cajado",        icone: "🪄", bonus: 9 },
    reliquiaInicial: { id: "nucleoArcano", icone: "🔮", nome: "Núcleo Rachado", descricao: "Começa todo combate com +1 Energia no 1º turno." },
    deckInicial: ["golpe", "golpe", "golpe", "golpe", "defender", "defender", "defender", "defender", "bolaFogo", "focoArcano"],
    habilidade: { nome: "Bola de Fogo", custo: 25, descricao: "Causa 3x o dano", multiplicador: 3 },
    habilidade2: { nome: "Barreira Arcana", custo: 20, tipo: "escudo", valor: 30, descricao: "Cria escudo arcano de 30 HP" } },
  { nome: "Druida",    icone: "🌿", hp: 90,  mana: 60, danoBase: 8, defesa: 2, descricao: "Selvagem e resiliente",
    atributos: { forca: 2, destreza: 3, inteligencia: 3, percepcao: 3 },
    arma: { nome: "Garras Selvagens", tipo: "Adagas/Garras", icone: "🐾", bonus: 6 },
    reliquiaInicial: { id: "sementeVida", icone: "🌿", nome: "Semente Ancestral", descricao: "Aplica 2 de Veneno ao inimigo no início de todo combate." },
    deckInicial: ["golpe", "golpe", "golpe", "golpe", "defender", "defender", "defender", "defender", "dardoVeneno", "curaSagrada"],
    habilidade: { nome: "Mordida Selvagem", custo: 20, descricao: "Causa 1.6x o dano e cura metade do dano", multiplicador: 1.6, rouboVida: 0.5 },
    habilidade2: { nome: "Regeneração", custo: 18, tipo: "regen", turnos: 3, descricao: "Cura 12% do HP e +3 Mana por 3 turnos" } },
  { nome: "Paladino",  icone: "🛡️", hp: 130, mana: 60, danoBase: 6, defesa: 4, descricao: "Defensor sagrado",
    atributos: { forca: 3, destreza: 1, inteligencia: 3, percepcao: 2 },
    arma: { nome: "Martelo Sagrado",  tipo: "Martelo",       icone: "🔨", bonus: 5 },
    reliquiaInicial: { id: "brasaoLuz", icone: "🛡️", nome: "Brasão Sagrado", descricao: "Ganha 5 de Bloqueio no início de todo combate." },
    deckInicial: ["golpe", "golpe", "golpe", "golpe", "defender", "defender", "defender", "defender", "muralha", "curaSagrada"],
    habilidade: { nome: "Luz Sagrada", custo: 25, descricao: "Causa 1.5x o dano e cura 25% da vida", multiplicador: 1.5, curaVida: 0.25 },
    habilidade2: { nome: "Aura Sagrada", custo: 20, tipo: "purificar", descricao: "Remove maldição, cura 15% HP e dá +3 Defesa por 2 turnos" } },
];

const POCOES_SPIRE = {
  pocaoVida:    { id: "pocaoVida",    icone: "🧪", nome: "Poção de Cura",      descricao: "Cura 20 HP instantaneamente" },
  pocaoEnergia: { id: "pocaoEnergia", icone: "⚡", nome: "Poção de Energia",   descricao: "Ganha +2 Energia neste turno" },
  pocaoForca:   { id: "pocaoForca",   icone: "💪", nome: "Poção de Força",     descricao: "Ganha +3 Força neste combate" },
  pocaoFogo:    { id: "pocaoFogo",    icone: "🔥", nome: "Poção Explosiva",    descricao: "Causa 20 de dano ao inimigo" },
};

const CARTAS_BASE = {
  golpe:         { id: "golpe",         nome: "Golpe",          tipo: "Ataque",     custo: 1, dano: 7,     upgradeDano: 3,                 icone: "⚔️", descricao: "Causa 7 de dano." },
  defender:      { id: "defender",      nome: "Defender",       tipo: "Habilidade", custo: 1, bloqueio: 6, upgradeBloqueio: 3,             icone: "🛡️", descricao: "Ganha 6 de Bloqueio." },
  golpePesado:   { id: "golpePesado",   nome: "Esmagar",        tipo: "Ataque",     custo: 2, dano: 14,    vulneravel: 2, upgradeDano: 4,  icone: "💥", descricao: "Causa 14 de dano e aplica 2 Vulnerável." },
  tiroRapido:    { id: "tiroRapido",    nome: "Disparo Ágil",   tipo: "Ataque",     custo: 1, dano: 5,     comprar: 1, upgradeDano: 3,     icone: "🏹", descricao: "Causa 5 de dano e compra 1 carta." },
  bolaFogo:      { id: "bolaFogo",      nome: "Bola de Fogo",   tipo: "Ataque",     custo: 2, dano: 16,    upgradeDano: 5,                 icone: "🔥", descricao: "Causa 16 de dano mágico." },
  muralha:       { id: "muralha",       nome: "Escudo Arcano",  tipo: "Habilidade", custo: 2, bloqueio: 14, upgradeBloqueio: 4,            icone: "🔮", descricao: "Ganha 14 de Bloqueio." },
  golpeDuplo:    { id: "golpeDuplo",    nome: "Corte Duplo",    tipo: "Ataque",     custo: 1, dano: 4,     hits: 2, upgradeDano: 2,        icone: "⚔️", descricao: "Causa 4 de dano 2 vezes." },
  furia:         { id: "furia",         nome: "Forma Demoníaca",tipo: "Poder",      custo: 2, forcaBonus: 2, upgradeCusto: 1,             icone: "🔥", descricao: "Poder: Ganha +2 Força por todo o combate." },
  barreiraFerro: { id: "barreiraFerro", nome: "Postura de Ferro",tipo: "Habilidade",custo: 1, bloqueio: 8, comprar: 1, upgradeBloqueio: 3, icone: "🛡️", descricao: "Ganha 8 de Bloqueio e compra 1 carta." },
  dardoVeneno:   { id: "dardoVeneno",   nome: "Nuvem Tóxica",   tipo: "Habilidade", custo: 1, venenoInimigo: 5, upgradeVeneno: 3,         icone: "🧪", descricao: "Aplica 5 de Veneno no inimigo." },
  executar:      { id: "executar",      nome: "Execução",       tipo: "Ataque",     custo: 2, dano: 18,    upgradeDano: 6,                 icone: "🪓", descricao: "Causa 18 de dano brutal." },
  focoArcano:    { id: "focoArcano",    nome: "Canalizar",      tipo: "Habilidade", custo: 0, energiaExtra: 1, comprar: 1, upgradeComprar: 1, icone: "⚡", descricao: "Ganha +1 Energia e compra 1 carta." },
  espinhos:      { id: "espinhos",      nome: "Manto de Espinhos",tipo: "Poder",    custo: 1, espinhosBonus: 3, upgradeEspinhos: 2,       icone: "🌵", descricao: "Poder: Devolve 3 de dano ao ser atacado." },
  curaSagrada:   { id: "curaSagrada",   nome: "Luz Restauradora",tipo: "Habilidade",custo: 1, cura: 8,     upgradeCura: 4,                 icone: "✨", descricao: "Cura 8 de HP (Exaustão)." },
  maldicao:      { id: "maldicao",      nome: "Maldição",       tipo: "Maldição",   custo: 1,                                             icone: "💀", descricao: "Carta inútil que consome espaço na mão." },
};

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
  pocaoVida:       { id: "pocaoVida",       nome: "Poção de Vida",      icone: "🧪", tipo: "curaHp",           valor: 0.45, descricao: "Restaura 45% da vida" },
  pocaoMana:       { id: "pocaoMana",       nome: "Poção de Mana",      icone: "💧", tipo: "curaMana",         valor: 0.50, descricao: "Restaura 50% da mana" },
  pergaminhoFogo:  { id: "pergaminhoFogo",  nome: "Pergaminho de Fogo", icone: "📜", tipo: "dano",             fator: 2.2,  descricao: "Dano alto de fogo sem gastar mana" },
  pergaminhoGelo:  { id: "pergaminhoGelo",  nome: "Pergaminho de Gelo", icone: "❄️", tipo: "dano",             fator: 2.3,  descricao: "Dano alto de gelo sem gastar mana" },
  pergaminhoRaio:  { id: "pergaminhoRaio",  nome: "Pergaminho de Raio", icone: "⚡", tipo: "dano",             fator: 2.4,  descricao: "Dano alto de raio sem gastar mana" },
  elixirSupremo:   { id: "elixirSupremo",   nome: "Elixir Supremo",     icone: "⚗️", tipo: "curaTotal",        valor: 0.35, descricao: "Restaura 35% de HP e 35% de Mana" },
  bombaFumaca:     { id: "bombaFumaca",     nome: "Bomba de Fumaça",    icone: "💨", tipo: "esquivaGarantida",              descricao: "Garante esquiva contra o próximo ataque inimigo (não gasta o turno)" },
  pedraAfiar:      { id: "pedraAfiar",      nome: "Óleo de Lâmina",     icone: "🛢️", tipo: "buffDano",                      descricao: "Aumenta o próximo ataque em +60% de dano (não gasta o turno)" },
  antidoto:        { id: "antidoto",        nome: "Tônico Purificador", icone: "🌿", tipo: "purificar",                     descricao: "Remove maldições/venenos e cura 20% HP" },
  pergaminhoDreno: { id: "pergaminhoDreno", nome: "Pergaminho Sombrio", icone: "🧛", tipo: "dreno",            fator: 2.0,  descricao: "Causa dano sombrio e cura 50% do dano causado" },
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
let ultimoDadoNatural = 0;
let acaoAcampamentoUsada = false;
let veioDeBoss = false;
let mapaAto = [];
let andarAtual = -1;
let noAtualIndex = -1;
let tipoCombateAtual = "normal";
let mensagemMapa = "";

// ===== Funções auxiliares =====

function mostrarTela(id) {
  document.querySelectorAll(".tela").forEach(t => t.classList.remove("ativa"));
  document.getElementById(id).classList.add("ativa");
  const topBar = document.getElementById("top-bar");
  if (topBar) {
    const esconder = id === "tela-inicial" || id === "tela-derrota" || !jogador;
    topBar.classList.toggle("oculto", esconder);
    if (!esconder) atualizarTopBar();
  }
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

function criarInimigo(numeroRodada, tipoSala = "normal") {
  const area = obterArea(numeroRodada);
  let hp = 52 + (numeroRodada - 1) * 13;
  let dano = 11 + Math.floor((numeroRodada - 1) * 2.3);
  let defesa = Math.floor((numeroRodada - 1) / 3);

  if (tipoSala === "elite") {
    hp = Math.round(hp * 1.35);
    dano = Math.round(dano * 1.25);
    return { nome: "🔥 " + area.inimigo + " Elite", hp: hp, hpMaximo: hp, dano: dano, defesa: defesa + 1, boss: false, elite: true, defendendo: false };
  }

  if (tipoSala === "boss" || ehRodadaDeBoss(numeroRodada)) {
    hp = Math.round(hp * 4.5);
    dano = Math.floor(dano * 1.7);
    defesa += 3;
    return { nome: "👑 " + area.boss, hp: hp, hpMaximo: hp, dano: dano, defesa: defesa, boss: true, elite: false, defendendo: false };
  }

  return { nome: area.inimigo, hp: hp, hpMaximo: hp, dano: dano, defesa: defesa, boss: false, elite: false, defendendo: false };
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

// Simula a rolagem visual de um dado d20 (com Vantagem = 2d20 e bônus de atributo) e retorna o total
function rolarD20(rotulo, vantagem = false, bonus = 0) {
  rolandoDado = true;
  atualizarBotoesDeAcao();

  const dadoEl = document.getElementById("dado-d20");
  const textoEl = document.getElementById("dado-texto");
  if (!dadoEl || !textoEl) {
    const d1 = Math.floor(Math.random() * 20) + 1;
    const d2 = vantagem ? Math.floor(Math.random() * 20) + 1 : d1;
    let valor = Math.max(d1, d2);
    if (valor === 1 && jogador && jogador.reliquias && jogador.reliquias.some(r => r.id === "dadoViciado")) {
      valor = 6;
    }
    ultimoDadoNatural = valor;
    rolandoDado = false;
    atualizarBotoesDeAcao();
    return Promise.resolve(valor + bonus);
  }
  dadoEl.classList.remove("critico", "falha");
  dadoEl.classList.add("rolando");
  textoEl.textContent = vantagem ? `${rotulo} rolando 2d20 (Vantagem)...` : `${rotulo} rolando d20...`;

  return new Promise(resolve => {
    const intervalo = setInterval(() => {
      dadoEl.textContent = Math.floor(Math.random() * 20) + 1;
    }, 55);

    setTimeout(() => {
      clearInterval(intervalo);
      const d1 = Math.floor(Math.random() * 20) + 1;
      const d2 = vantagem ? Math.floor(Math.random() * 20) + 1 : d1;
      let valor = Math.max(d1, d2);
      let usouDadoViciado = false;

      if (valor === 1 && jogador && jogador.reliquias && jogador.reliquias.some(r => r.id === "dadoViciado")) {
        valor = 6;
        usouDadoViciado = true;
      }

      const total = valor + bonus;
      ultimoDadoNatural = valor;

      const detalhe = vantagem ? ` (${d1} e ${d2})` : "";
      const textoBonus = bonus > 0 ? ` + ${bonus} (${total})` : "";

      dadoEl.classList.remove("rolando");
      dadoEl.textContent = valor;

      if (usouDadoViciado) {
        textoEl.textContent = `🎲 Dado Carregado evitou a falha crítica (6${textoBonus})!`;
      } else if (valor === 20) {
        dadoEl.classList.add("critico");
        textoEl.textContent = `${rotulo} tirou 20${detalhe}${textoBonus}! CRÍTICO!`;
      } else if (valor >= 16) {
        textoEl.textContent = `${rotulo} tirou ${valor}${detalhe}${textoBonus}! Dano bônus!`;
      } else if (valor === 1) {
        dadoEl.classList.add("falha");
        textoEl.textContent = `${rotulo} tirou 1${detalhe}${textoBonus}! Falha crítica!`;
      } else {
        textoEl.textContent = `${rotulo} tirou ${valor}${detalhe}${textoBonus}!`;
      }

      rolandoDado = false;
      resolve(total);
    }, 350);
  });
}

// Calcula o dano final a partir do d20 (1 = errou, 2-5 = raspão, 6-15 = normal, 16-19 = bônus, 20 ou 19 com percepção >= 5 = crítico)
function aplicarDadoNoDano(danoBase, valorDado, dadoNatural = valorDado) {
  if (dadoNatural === 1) return { dano: 0, tipo: "Errou" };
  if (dadoNatural === 20 || (jogador && jogador.atributos && jogador.atributos.percepcao >= 5 && dadoNatural === 19)) {
    return { dano: danoBase * 2, tipo: "CRÍTICO" };
  }
  if (valorDado <= 5) return { dano: Math.max(1, Math.floor(danoBase * 0.5)), tipo: "Raspão" };
  if (valorDado <= 15) return { dano: danoBase, tipo: "Acerto" };
  return { dano: Math.round(danoBase * 1.5), tipo: "Dano Bônus" };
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

const SAVE_KEY = "roguelike_rpg_save_v1";
const RECORDES_KEY = "roguelike_rpg_recordes_v1";

function salvarProgresso() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ jogador, rodada, mapaAto, andarAtual, noAtualIndex }));
  } catch (e) {}
}

function limparSave() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch (e) {}
}

function carregarRecordes() {
  try {
    const bruto = localStorage.getItem(RECORDES_KEY);
    if (bruto) {
      const dados = JSON.parse(bruto);
      return {
        maiorRodada: dados.maiorRodada || 1,
        bossesDerrotados: dados.bossesDerrotados || 0,
      };
    }
  } catch (e) {}
  return { maiorRodada: 1, bossesDerrotados: 0 };
}

function registrarRecorde(novaRodada, venceuBoss = false) {
  const rec = carregarRecordes();
  if (novaRodada > rec.maiorRodada) rec.maiorRodada = novaRodada;
  if (venceuBoss) rec.bossesDerrotados += 1;
  try {
    localStorage.setItem(RECORDES_KEY, JSON.stringify(rec));
  } catch (e) {}
}

function montarTelaInicial() {
  const rec = carregarRecordes();
  document.getElementById("recordes-jogo").textContent =
    `🏆 Recorde: Rodada ${rec.maiorRodada} | 👑 Bosses Derrotados: ${rec.bossesDerrotados}`;

  const btnContinuar = document.getElementById("btn-continuar");
  let saveValido = null;
  try {
    const bruto = localStorage.getItem(SAVE_KEY);
    if (bruto) saveValido = JSON.parse(bruto);
  } catch (e) {}

  if (saveValido && saveValido.jogador && saveValido.jogador.classe) {
    btnContinuar.classList.remove("oculto");
    btnContinuar.textContent =
      `▶️ Continuar (${saveValido.jogador.classe.icone} ${saveValido.jogador.classe.nome} — Rodada ${saveValido.rodada})`;
  } else {
    btnContinuar.classList.add("oculto");
  }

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

const RELIQUIAS_POOL = [
  { id: "amuletoVampiro", icone: "🧛", nome: "Presa Vampírica",    descricao: "Cura 5 HP ao derrotar um inimigo" },
  { id: "pedraAmolar",    icone: "🪨", nome: "Pedra de Amolar",     descricao: "+2 de Dano Físico permanente" },
  { id: "olhoFalcao",     icone: "🦅", nome: "Olho de Falcão",      descricao: "+2 Percepção (mais críticos)" },
  { id: "tomoAntigo",     icone: "📕", nome: "Tomo Arcano",         descricao: "+2 Inteligência e +10 Mana Máx." },
  { id: "botasLeves",     icone: "👢", nome: "Botas Élficas",       descricao: "+2 Destreza (melhor esquiva)" },
  { id: "cintoTita",      icone: "🥋", nome: "Cinto do Titã",       descricao: "+2 Força e +15 HP Máx." },
  { id: "dadoViciado",    icone: "🎲", nome: "Dado Carregado",      descricao: "Falhas críticas (1 natural no d20) viram 6" },
  { id: "caliceArcano",   icone: "🏆", nome: "Cálice Arcano",       descricao: "Recupera +6 Mana ao derrotar um inimigo" },
  { id: "escudoEspinhos", icone: "🌵", nome: "Broquel de Espinhos", descricao: "Devolve 4 de dano ao inimigo sempre que você esquivar ou bloquear" },
  { id: "coroaGanancia",  icone: "👑", nome: "Moeda da Fortuna",    descricao: "Aumenta bastante a chance de inimigos deixarem recompensas" },
];

function escolherClasse(classe) {
  const manaMax = classe.mana + classe.atributos.inteligencia * 5;
  const baralhoInicial = (classe.deckInicial || []).map(id => ({ ...CARTAS_BASE[id] }));

  jogador = {
    classe: classe,
    atributos: { ...classe.atributos },
    arma: { ...classe.arma },
    armadura: null,
    acessorio: null,
    reliquias: classe.reliquiaInicial ? [{ ...classe.reliquiaInicial }] : [],
    mochila: { pocaoVida: 1 }, // começa com 1 Poção de Vida na mochila
    pocoes: ["pocaoVida", null, null],
    addons: { bonusMultiplicador: 0, reducaoCusto: 0 },
    hp: classe.hp,
    hpMaximo: classe.hp,
    mana: manaMax,
    manaMaximo: manaMax,
    danoBase: classe.danoBase,
    defesa: classe.defesa,
    esquivando: false,
    oleoAtivo: false,
    postura: "padrao",
    vulneravel: false, // true quando usou Imprudente (inimigo ganha Vantagem)
    focoAtivo: false,  // true quando usou Foco Defensivo (+4 Defesa/Esquiva no turno)
    maldicao: 0,       // turnos restantes de debuff (-2 Dano e -2 Defesa)
    veneno: 0,         // turnos restantes de veneno/sangramento
    buffs: { forca: 0, defesa: 0, criticoGarantido: false, pelePedra: 0, escudo: 0, regen: 0 },
    combateBuffs: { forca: 0, espinhos: 0 },
    ouro: 99,
    baralho: baralhoInicial,
    energiaMax: 3,
    energia: 3,
    bloqueio: 0,
    compra: [],
    mao: [],
    descarte: [],
  };
  rodada = 1;
  mensagemMapa = "Escolha um nó inicial na base da Torre para começar!";
  gerarMapaAto();
  abrirMapa();
}

function modificadorDano() {
  const bonusBuff = jogador.buffs && jogador.buffs.forca > 0 ? 3 : 0;
  const bonusPoder = jogador.combateBuffs ? jogador.combateBuffs.forca : 0;
  return Math.max(jogador.atributos.forca, jogador.atributos.destreza) + bonusBuff + bonusPoder;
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
  const bonusPedra = jogador.reliquias.some(r => r.id === "pedraAmolar") ? 2 : 0;
  const bonusCaminho = jogador.bonusDanoCaminho || 0;
  const penalidade = jogador.maldicao > 0 ? 2 : 0;
  let dano = Math.max(1, jogador.danoBase + jogador.arma.bonus + bonusAcessorio + modificadorDano() + bonusPedra + bonusCaminho - penalidade);
  if (jogador.oleoAtivo) dano = Math.round(dano * 1.6);
  return dano;
}

function defesaTotal() {
  const defArmadura = jogador.armadura ? jogador.armadura.defesa : 0;
  const defAcessorio = jogador.acessorio && jogador.acessorio.defesa ? jogador.acessorio.defesa : 0;
  const bonusFoco = jogador.focoAtivo ? 4 : 0;
  const bonusBuff = jogador.buffs && jogador.buffs.defesa > 0 ? 2 : 0;
  const penalidade = jogador.maldicao > 0 ? 2 : 0;
  return Math.max(0, jogador.defesa + defArmadura + defAcessorio + bonusFoco + bonusBuff - penalidade);
}

function esquivaBonus() {
  const esqArmadura = jogador.armadura ? jogador.armadura.esquiva : 0;
  const esqAcessorio = jogador.acessorio && jogador.acessorio.esquiva ? jogador.acessorio.esquiva : 0;
  return esqArmadura + esqAcessorio;
}

// Cada +5% de esquiva e metade da destreza reduzem o alvo no d20; Foco Defensivo dá +4 (mínimo 2)
function dificuldadeEsquiva() {
  const bonusFoco = (jogador.postura === "foco" || jogador.focoAtivo) ? 4 : 0;
  const bonusDes = Math.floor(jogador.atributos.destreza / 2);
  return Math.max(2, DIFICULDADE_ESQUIVA - Math.round(esquivaBonus() / 5) - bonusDes - bonusFoco);
}

function danoRecebido(danoInimigo) {
  let dano = Math.max(1, danoInimigo - defesaTotal());
  if (jogador.buffs && jogador.buffs.pelePedra > 0) {
    dano = Math.max(1, Math.floor(dano / 2));
  }
  return dano;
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

// ===== Arena Visual (Cenários e Avatares SVG) =====

function indiceAreaAtual(numeroRodada) {
  return Math.floor((numeroRodada - 1) / RODADAS_POR_AREA) % AREAS.length;
}

// Cenário SVG de fundo que muda conforme a área (Floresta, Cavernas, Ruínas, Castelo, Abismo)
function cenarioSVG(indice) {
  const fundos = [
    // 0: Floresta Sombria
    `<svg viewBox="0 0 600 180" preserveAspectRatio="none">
      <circle cx="480" cy="42" r="24" fill="#d9f99d" opacity="0.2"/>
      <path d="M0 150 Q150 95 300 135 T600 130 L600 180 L0 180 Z" fill="#132a1a"/>
      <path d="M35 155 L55 85 L75 155 Z M85 160 L110 70 L135 160 Z M470 155 L495 75 L520 155 Z M525 160 L548 92 L570 160 Z" fill="#0b1a10"/>
      <rect x="0" y="152" width="600" height="28" fill="#09120b"/>
    </svg>`,
    // 1: Cavernas Profundas
    `<svg viewBox="0 0 600 180" preserveAspectRatio="none">
      <path d="M0 0 L600 0 L600 40 L540 18 L480 62 L410 22 L330 58 L250 15 L170 65 L90 25 L35 55 L0 25 Z" fill="#060c14"/>
      <polygon points="110,155 124,115 138,155" fill="#38bdf8" opacity="0.45"/>
      <polygon points="465,155 480,105 495,155" fill="#38bdf8" opacity="0.5"/>
      <polygon points="488,155 500,125 512,155" fill="#7dd3fc" opacity="0.35"/>
      <rect x="0" y="152" width="600" height="28" fill="#050910"/>
    </svg>`,
    // 2: Ruínas Esquecidas
    `<svg viewBox="0 0 600 180" preserveAspectRatio="none">
      <circle cx="300" cy="70" r="55" fill="#f59e0b" opacity="0.1"/>
      <rect x="70" y="65" width="24" height="90" fill="#1f170d"/>
      <rect x="120" y="95" width="22" height="60" fill="#1f170d"/>
      <path d="M440 155 L440 70 L530 70 L530 155 L508 155 L508 92 L462 92 L462 155 Z" fill="#1c140b"/>
      <rect x="0" y="152" width="600" height="28" fill="#120d07"/>
    </svg>`,
    // 3: Castelo Amaldiçoado
    `<svg viewBox="0 0 600 180" preserveAspectRatio="none">
      <circle cx="300" cy="48" r="28" fill="#e11d48" opacity="0.3"/>
      <path d="M40 155 L40 80 L60 80 L60 65 L80 65 L80 80 L100 80 L100 155 Z M470 155 L470 55 L495 30 L520 55 L520 155 Z M230 155 L230 100 L370 100 L370 155 Z" fill="#17080f"/>
      <rect x="0" y="152" width="600" height="28" fill="#10050a"/>
    </svg>`,
    // 4: Abismo
    `<svg viewBox="0 0 600 180" preserveAspectRatio="none">
      <ellipse cx="300" cy="140" rx="180" ry="28" fill="#9333ea" opacity="0.22"/>
      <path d="M40 155 L75 45 L105 155 Z M140 155 L165 80 L190 155 Z M420 155 L445 75 L470 155 Z M495 155 L530 40 L560 155 Z" fill="#12071c"/>
      <rect x="0" y="152" width="600" height="28" fill="#0a0410"/>
    </svg>`,
  ];
  return fundos[indice % fundos.length];
}

// Avatar SVG do herói (costas / ângulo 3/4, escala maior) com gradientes, capa, armadura e arma empunhada
function avatarJogadorSVG() {
  const classe = jogador.classe.nome;
  const temArmadura = Boolean(jogador.armadura);
  const paleta = {
    "Guerreiro": { capa: "#7f1d1d", capaEscura: "#450a0a", armadura: temArmadura ? "#94a3b8" : "#64748b" },
    "Elfo":      { capa: "#14532d", capaEscura: "#052e16", armadura: temArmadura ? "#94a3b8" : "#3f6212" },
    "Anão":      { capa: "#78350f", capaEscura: "#451a03", armadura: temArmadura ? "#cbd5e1" : "#78716c" },
    "Mago":      { capa: "#1e3a8a", capaEscura: "#0f172a", armadura: temArmadura ? "#64748b" : "#312e81" },
    "Druida":    { capa: "#166534", capaEscura: "#052e16", armadura: temArmadura ? "#84cc16" : "#4d7c0f" },
    "Paladino":  { capa: "#92400e", capaEscura: "#451a03", armadura: temArmadura ? "#fde047" : "#cbd5e1" },
  }[classe] || { capa: "#44403c", capaEscura: "#1c1917", armadura: "#78716c" };

  const cabecas = {
    "Guerreiro": `
      <path d="M40 42 C38 22 68 20 68 42 L64 48 L42 48 Z" fill="url(#aco)" stroke="#0b0908" stroke-width="2"/>
      <path d="M50 18 Q54 8 60 18 L57 26 Z" fill="#dc2626" stroke="#0b0908" stroke-width="1.5"/>`,
    "Elfo": `
      <path d="M38 44 Q52 16 68 44 L64 52 L40 52 Z" fill="url(#manto)" stroke="#0b0908" stroke-width="2"/>
      <path d="M64 34 L76 28 L66 40 Z" fill="#e7c6a5" stroke="#0b0908" stroke-width="1.5"/>`,
    "Anão": `
      <path d="M39 42 C39 24 69 24 69 42 Z" fill="url(#aco)" stroke="#0b0908" stroke-width="2"/>
      <path d="M40 31 L27 18 Q36 22 43 27 Z M68 31 L81 18 Q72 22 65 27 Z" fill="url(#ouro)" stroke="#0b0908" stroke-width="1.5"/>`,
    "Mago": `
      <path d="M32 42 L53 8 L74 42 Z" fill="url(#manto)" stroke="#0b0908" stroke-width="2"/>
      <ellipse cx="53" cy="42" rx="26" ry="6" fill="#172554" stroke="#0b0908" stroke-width="2"/>`,
    "Druida": `
      <path d="M40 44 C40 26 66 26 66 44 Z" fill="url(#manto)" stroke="#0b0908" stroke-width="2"/>
      <path d="M44 29 L33 13 M38 21 L32 23 M62 29 L73 13 M68 21 L74 23" stroke="#854d0e" stroke-width="3.5" stroke-linecap="round"/>`,
    "Paladino": `
      <circle cx="53" cy="36" r="22" fill="url(#brilhoMagico)" opacity="0.55"/>
      <path d="M39 43 C38 21 68 21 68 43 L64 49 L42 49 Z" fill="url(#ouro)" stroke="#0b0908" stroke-width="2"/>`,
  };

  const armas = {
    "Espada": `
      <path d="M78 70 L109 22 L113 26 L84 74 Z" fill="url(#aco)" stroke="#0b0908" stroke-width="1.8"/>
      <path d="M74 63 L89 75" stroke="url(#ouro)" stroke-width="5" stroke-linecap="round"/>`,
    "Arco": `
      <path d="M84 22 Q114 54 84 86" fill="none" stroke="url(#ouro)" stroke-width="5" stroke-linecap="round"/>
      <line x1="84" y1="22" x2="84" y2="86" stroke="#e2e8f0" stroke-width="1.5"/>
      <line x1="70" y1="54" x2="112" y2="54" stroke="#e2e8f0" stroke-width="2.5"/>`,
    "Machado": `
      <line x1="76" y1="80" x2="102" y2="26" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
      <path d="M95 28 C117 24 118 54 92 48 Z" fill="url(#aco)" stroke="#0b0908" stroke-width="2"/>`,
    "Cajado": `
      <line x1="88" y1="98" x2="96" y2="26" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
      <circle cx="96" cy="24" r="14" fill="url(#brilhoMagico)"/>
      <circle cx="96" cy="24" r="6" fill="#7dd3fc" stroke="#0b0908" stroke-width="1.5"/>`,
    "Adagas/Garras": `
      <path d="M74 64 L106 46 L94 64 Z M78 74 L110 60 L96 76 Z" fill="url(#aco)" stroke="#0b0908" stroke-width="1.8"/>`,
    "Martelo": `
      <line x1="78" y1="82" x2="100" y2="30" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
      <rect x="86" y="20" width="26" height="16" rx="3" transform="rotate(-20 99 28)" fill="url(#ouro)" stroke="#0b0908" stroke-width="2"/>`,
  };

  return `<svg viewBox="0 0 120 120">
    <defs>
      <linearGradient id="manto" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${paleta.capa}"/>
        <stop offset="100%" stop-color="${paleta.capaEscura}"/>
      </linearGradient>
      <linearGradient id="aco" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f1f5f9"/>
        <stop offset="55%" stop-color="${paleta.armadura}"/>
        <stop offset="100%" stop-color="#1e293b"/>
      </linearGradient>
      <linearGradient id="ouro" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="55%" stop-color="#d4af37"/>
        <stop offset="100%" stop-color="#78350f"/>
      </linearGradient>
      <radialGradient id="brilhoMagico">
        <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.9"/>
        <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <!-- Capa esvoaçante vista de costas (ângulo 3/4) -->
    <path d="M36 46 Q24 82 18 112 L74 112 Q72 80 68 46 Z" fill="url(#manto)" stroke="#0b0908" stroke-width="2"/>
    <path d="M40 54 Q34 82 30 108 M56 54 Q56 82 58 108" stroke="rgba(0,0,0,0.45)" stroke-width="2" fill="none"/>

    <!-- Ombros e costas armaduradas -->
    <path d="M32 52 Q53 42 74 52 L70 84 L36 84 Z" fill="url(#aco)" stroke="#0b0908" stroke-width="2"/>
    <ellipse cx="33" cy="54" rx="10" ry="8" fill="url(#aco)" stroke="#0b0908" stroke-width="2"/>
    <ellipse cx="73" cy="54" rx="10" ry="8" fill="url(#aco)" stroke="#0b0908" stroke-width="2"/>

    <!-- Escudo/braço esquerdo na frente-esquerda -->
    <path d="M18 54 L36 52 L34 80 L20 76 Z" fill="url(#manto)" stroke="url(#ouro)" stroke-width="2"/>

    <!-- Cabeça de costas/3-4 -->
    ${cabecas[classe] || ""}

    <!-- Braço direito empunhando a arma -->
    <path d="M72 56 L86 70" stroke="url(#aco)" stroke-width="9" stroke-linecap="round"/>
    ${armas[jogador.classe.arma.tipo] || ""}
  </svg>`;
}

// Avatar SVG dos inimigos e Bosses (vistos de frente, postura ameaçadora)
function avatarInimigoSVG() {
  const nome = inimigo.nome;

  const defs = `<defs>
    <linearGradient id="peleGoblin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#84cc16"/><stop offset="100%" stop-color="#365314"/>
    </linearGradient>
    <linearGradient id="osso" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f8fafc"/><stop offset="100%" stop-color="#64748b"/>
    </linearGradient>
    <linearGradient id="ferroEscuro" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#64748b"/><stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="fogoDemonio" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#dc2626"/><stop offset="100%" stop-color="#450a0a"/>
    </linearGradient>
    <radialGradient id="auraBoss">
      <stop offset="0%" stop-color="#dc2626" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#dc2626" stop-opacity="0"/>
    </radialGradient>
  </defs>`;

  if (nome.includes("Rei Goblin")) {
    return `<svg viewBox="0 0 120 120">${defs}
      <circle cx="60" cy="60" r="52" fill="url(#auraBoss)"/>
      <path d="M30 48 L22 108 L98 108 L90 48 Z" fill="#3f6212" stroke="#0b0908" stroke-width="2"/>
      <path d="M36 46 Q60 36 84 46 L82 90 L38 90 Z" fill="url(#ferroEscuro)" stroke="#facc15" stroke-width="2"/>
      <path d="M36 34 L16 24 L35 44 M84 34 L104 24 L85 44" fill="url(#peleGoblin)" stroke="#0b0908" stroke-width="2"/>
      <circle cx="60" cy="36" r="16" fill="url(#peleGoblin)" stroke="#0b0908" stroke-width="2"/>
      <path d="M44 22 L49 8 L60 18 L71 8 L76 22 Z" fill="#facc15" stroke="#0b0908" stroke-width="1.8"/>
      <circle cx="53" cy="35" r="3" fill="#ef4444"/><circle cx="67" cy="35" r="3" fill="#ef4444"/>
      <path d="M51 44 Q60 49 69 44" stroke="#0b0908" stroke-width="2" fill="none"/>
      <line x1="28" y1="74" x2="12" y2="30" stroke="#78350f" stroke-width="5"/><circle cx="12" cy="28" r="10" fill="url(#ferroEscuro)" stroke="#0b0908" stroke-width="2"/>
    </svg>`;
  }
  if (nome.includes("Aranha")) {
    return `<svg viewBox="0 0 120 120">${defs}
      <circle cx="60" cy="64" r="50" fill="url(#auraBoss)"/>
      <path d="M44 58 L16 32 L8 62 M42 66 L10 56 L6 86 M44 74 L18 82 L14 106 M76 58 L104 32 L112 62 M78 66 L110 56 L114 86 M76 74 L102 82 L106 106" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="60" cy="54" rx="22" ry="18" fill="#0f172a" stroke="#dc2626" stroke-width="2"/>
      <ellipse cx="60" cy="76" rx="18" ry="15" fill="#1e293b" stroke="#0b0908" stroke-width="2"/>
      <circle cx="51" cy="72" r="3" fill="#ef4444"/><circle cx="60" cy="69" r="4" fill="#ef4444"/><circle cx="69" cy="72" r="3" fill="#ef4444"/>
      <path d="M52 84 L55 92 L58 84 M62 84 L65 92 L68 84" fill="#e2e8f0"/>
    </svg>`;
  }
  if (nome.includes("Lich")) {
    return `<svg viewBox="0 0 120 120">${defs}
      <circle cx="60" cy="56" r="52" fill="url(#auraBoss)"/>
      <path d="M32 48 L22 110 L98 110 L88 48 Z" fill="#1e1b4b" stroke="#f59e0b" stroke-width="2"/>
      <circle cx="60" cy="36" r="15" fill="url(#osso)" stroke="#0b0908" stroke-width="2"/>
      <path d="M42 25 L34 6 L52 20 L60 4 L68 20 L86 6 L78 25 Z" fill="#f59e0b" stroke="#0b0908" stroke-width="1.8"/>
      <circle cx="54" cy="36" r="3.2" fill="#38bdf8"/><circle cx="66" cy="36" r="3.2" fill="#38bdf8"/>
      <line x1="22" y1="104" x2="22" y2="26" stroke="#64748b" stroke-width="4.5"/><circle cx="22" cy="22" r="9" fill="#a855f7" stroke="#0b0908" stroke-width="1.5"/>
    </svg>`;
  }
  if (nome.includes("Vampiro")) {
    return `<svg viewBox="0 0 120 120">${defs}
      <circle cx="60" cy="56" r="52" fill="url(#auraBoss)"/>
      <path d="M24 28 L44 48 L36 110 L84 110 L76 48 L96 28 L76 38 L44 38 Z" fill="#881337" stroke="#0b0908" stroke-width="2"/>
      <path d="M42 48 L78 48 L74 102 L46 102 Z" fill="#18181b" stroke="#0b0908" stroke-width="2"/>
      <circle cx="60" cy="36" r="14" fill="#e2e8f0" stroke="#0b0908" stroke-width="2"/>
      <circle cx="54" cy="34" r="2.8" fill="#ef4444"/><circle cx="66" cy="34" r="2.8" fill="#ef4444"/>
      <path d="M54 44 L56 49 L58 44 M62 44 L64 49 L66 44" fill="#fff"/>
    </svg>`;
  }
  if (nome.includes("Senhor do Abismo")) {
    return `<svg viewBox="0 0 120 120">${defs}
      <circle cx="60" cy="58" r="55" fill="url(#auraBoss)"/>
      <path d="M36 52 L6 16 L18 72 Z M84 52 L114 16 L102 72 Z" fill="#4c1d95" stroke="#0b0908" stroke-width="2"/>
      <path d="M38 46 L82 46 L78 104 L42 104 Z" fill="url(#fogoDemonio)" stroke="#c084fc" stroke-width="2"/>
      <path d="M44 26 Q28 4 48 12 M76 26 Q92 4 72 12" stroke="#f87171" stroke-width="5.5" fill="none" stroke-linecap="round"/>
      <circle cx="60" cy="34" r="15" fill="url(#fogoDemonio)" stroke="#0b0908" stroke-width="2"/>
      <circle cx="54" cy="32" r="3" fill="#fde047"/><circle cx="66" cy="32" r="3" fill="#fde047"/>
    </svg>`;
  }
  if (nome.includes("Morcego")) {
    return `<svg viewBox="0 0 120 120">${defs}
      <path d="M46 56 Q16 20 6 58 Q26 62 36 80 Z M74 56 Q104 20 114 58 Q94 62 84 80 Z" fill="url(#ferroEscuro)" stroke="#0b0908" stroke-width="2"/>
      <ellipse cx="60" cy="60" rx="16" ry="21" fill="#1e293b" stroke="#0b0908" stroke-width="2"/>
      <path d="M49 42 L44 26 L56 38 M71 42 L76 26 L64 38" fill="#1e293b" stroke="#0b0908" stroke-width="1.8"/>
      <circle cx="54" cy="54" r="2.8" fill="#38bdf8"/><circle cx="66" cy="54" r="2.8" fill="#38bdf8"/>
    </svg>`;
  }
  if (nome.includes("Esqueleto")) {
    return `<svg viewBox="0 0 120 120">${defs}
      <circle cx="60" cy="34" r="14" fill="url(#osso)" stroke="#0b0908" stroke-width="2"/>
      <circle cx="54" cy="33" r="3.2" fill="#0b0908"/><circle cx="66" cy="33" r="3.2" fill="#0b0908"/>
      <line x1="60" y1="48" x2="60" y2="92" stroke="url(#osso)" stroke-width="5"/>
      <path d="M44 56 H76 M46 66 H74 M48 76 H72" stroke="url(#osso)" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="44" y1="56" x2="24" y2="70" stroke="url(#osso)" stroke-width="4"/>
      <path d="M24 70 L12 32" stroke="url(#ferroEscuro)" stroke-width="4.5" stroke-linecap="round"/>
    </svg>`;
  }
  if (nome.includes("Cavaleiro")) {
    return `<svg viewBox="0 0 120 120">${defs}
      <path d="M36 48 L84 48 L80 102 L40 102 Z" fill="url(#ferroEscuro)" stroke="#e11d48" stroke-width="2"/>
      <path d="M44 40 C44 18 76 18 76 40 Z" fill="url(#ferroEscuro)" stroke="#0b0908" stroke-width="2"/>
      <circle cx="54" cy="34" r="2.6" fill="#e11d48"/><circle cx="66" cy="34" r="2.6" fill="#e11d48"/>
      <line x1="34" y1="70" x2="14" y2="26" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round"/>
    </svg>`;
  }
  if (nome.includes("Demônio")) {
    return `<svg viewBox="0 0 120 120">${defs}
      <path d="M44 26 Q32 8 48 16 M76 26 Q88 8 72 16" stroke="#c084fc" stroke-width="4.5" fill="none" stroke-linecap="round"/>
      <path d="M40 48 L80 48 L76 98 L44 98 Z" fill="url(#fogoDemonio)" stroke="#0b0908" stroke-width="2"/>
      <circle cx="60" cy="35" r="14" fill="url(#fogoDemonio)" stroke="#0b0908" stroke-width="2"/>
      <circle cx="54" cy="34" r="2.8" fill="#fde047"/><circle cx="66" cy="34" r="2.8" fill="#fde047"/>
    </svg>`;
  }
  // Goblin (inimigo inicial)
  return `<svg viewBox="0 0 120 120">${defs}
    <path d="M42 36 L22 25 L40 44 M78 36 L98 25 L80 44" fill="url(#peleGoblin)" stroke="#0b0908" stroke-width="2"/>
    <path d="M42 50 L78 50 L74 92 L46 92 Z" fill="#4d7c0f" stroke="#0b0908" stroke-width="2"/>
    <path d="M46 56 L74 74" stroke="#78350f" stroke-width="4"/>
    <rect x="48" y="90" width="9" height="18" rx="3" fill="#365314" stroke="#0b0908" stroke-width="1.5"/>
    <rect x="63" y="90" width="9" height="18" rx="3" fill="#365314" stroke="#0b0908" stroke-width="1.5"/>
    <circle cx="60" cy="38" r="14" fill="url(#peleGoblin)" stroke="#0b0908" stroke-width="2"/>
    <circle cx="54" cy="36" r="2.8" fill="#ef4444"/><circle cx="66" cy="36" r="2.8" fill="#ef4444"/>
    <path d="M53 45 L56 42 L60 45 L64 42 L67 45" stroke="#fff" stroke-width="1.5" fill="none"/>
    <path d="M40 68 L18 50" stroke="#cbd5e1" stroke-width="4.5" stroke-linecap="round"/>
  </svg>`;
}

function atualizarArena() {
  const indice = indiceAreaAtual(rodada);
  const arena = document.getElementById("arena");
  arena.className = `arena arena-tema-${indice}`;
  document.getElementById("arena-cenario").innerHTML = cenarioSVG(indice);
  document.getElementById("avatar-jogador").innerHTML = avatarJogadorSVG();

  const elInimigo = document.getElementById("avatar-inimigo");
  elInimigo.classList.toggle("boss", inimigo.boss);
  elInimigo.innerHTML = avatarInimigoSVG();
}

// ===== Efeitos Visuais e Animações de Combate (Parte 2) =====

function esperar(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function animarClasse(elemento, classe, duracao = 400) {
  if (!elemento) return;
  elemento.classList.remove(classe);
  void elemento.offsetWidth; // força reinício da animação CSS
  elemento.classList.add(classe);
  setTimeout(() => elemento.classList.remove(classe), duracao);
}

// Exibe número flutuante sincronizado com o impacto ("dano", "critico", "cura", "esquiva", "errou")
function mostrarNumeroFlutuante(alvo, texto, tipo) {
  const vfx = document.getElementById("arena-vfx");
  const el = document.createElement("span");
  el.className = `numero-flutuante ${tipo}`;
  el.textContent = texto;
  if (alvo === "inimigo") {
    el.style.right = "72px";
    el.style.bottom = "162px";
  } else {
    el.style.left = "82px";
    el.style.bottom = "122px";
  }
  vfx.appendChild(el);
  setTimeout(() => el.remove(), 820);
}

// Partículas de impacto ao redor do alvo
function criarParticulas(alvo, cor = "#fde047") {
  const vfx = document.getElementById("arena-vfx");
  for (let i = 0; i < 6; i++) {
    const p = document.createElement("span");
    p.className = "vfx-particula";
    p.style.background = cor;
    p.style.setProperty("--dx", (Math.random() * 64 - 32).toFixed(0) + "px");
    p.style.setProperty("--dy", (Math.random() * 54 - 32).toFixed(0) + "px");
    if (alvo === "inimigo") {
      p.style.right = "96px";
      p.style.bottom = "142px";
    } else {
      p.style.left = "108px";
      p.style.bottom = "88px";
    }
    vfx.appendChild(p);
    setTimeout(() => p.remove(), 400);
  }
}

function criarCorte(estilo = "") {
  const vfx = document.getElementById("arena-vfx");
  const corte = document.createElement("div");
  corte.className = `vfx-corte ${estilo}`.trim();
  corte.style.right = "56px";
  corte.style.bottom = "140px";
  vfx.appendChild(corte);
  setTimeout(() => corte.remove(), 320);
}

function criarOnda(alvo = "inimigo") {
  const vfx = document.getElementById("arena-vfx");
  const onda = document.createElement("div");
  onda.className = `vfx-onda ${alvo === "jogador" ? "inimigo" : ""}`.trim();
  if (alvo === "jogador") {
    onda.style.left = "74px";
    onda.style.bottom = "56px";
  } else {
    onda.style.right = "68px";
    onda.style.bottom = "110px";
  }
  vfx.appendChild(onda);
  setTimeout(() => onda.remove(), 380);
}

function criarLuzSagrada() {
  const vfx = document.getElementById("arena-vfx");
  const luz = document.createElement("div");
  luz.className = "vfx-luz";
  vfx.appendChild(luz);
  setTimeout(() => luz.remove(), 400);
}

function criarAura(tipo = "vida") {
  const vfx = document.getElementById("arena-vfx");
  const aura = document.createElement("div");
  aura.className = `vfx-aura ${tipo === "mana" ? "mana" : ""}`;
  vfx.appendChild(aura);
  setTimeout(() => aura.remove(), 560);
}

async function dispararProjetil(tipo) {
  const vfx = document.getElementById("arena-vfx");
  const proj = document.createElement("div");
  if (tipo === "Arco" || tipo === "certeira") {
    proj.className = `vfx-projetil flecha ${tipo === "certeira" ? "certeira" : ""}`.trim();
  } else if (tipo === "fogo") {
    proj.className = "vfx-projetil fogo";
    proj.textContent = "🔥";
  } else if (tipo === "gelo") {
    proj.className = "vfx-projetil gelo";
    proj.textContent = "❄️";
  } else if (tipo === "raio") {
    proj.className = "vfx-projetil raio";
    proj.textContent = "⚡";
  } else {
    proj.className = "vfx-projetil";
    proj.textContent = "✨";
  }
  vfx.appendChild(proj);
  await esperar(250);
  proj.remove();
}

// Anima o ataque do jogador conforme o tipo (comum, pesado, fogo, gelo, raio, certeira, selvagem, luz)
async function animarAtaqueJogador(tipoVisual, dano, critico, cura = 0) {
  const avatarJogador = document.getElementById("avatar-jogador");
  const avatarInimigo = document.getElementById("avatar-inimigo");
  const arena = document.getElementById("arena");
  const ehDistancia = ["Arco", "Cajado", "certeira", "fogo", "gelo", "raio"].includes(tipoVisual);
  const ehPesado = ["pesado", "fogo", "raio", "luz"].includes(tipoVisual);

  if (ehDistancia) {
    await dispararProjetil(tipoVisual);
  } else {
    animarClasse(avatarJogador, tipoVisual === "pesado" ? "avanco-pesado" : "avanco", 420);
    await esperar(tipoVisual === "pesado" ? 210 : 150);
    if (dano > 0) {
      if (tipoVisual === "pesado") {
        criarCorte("pesado");
        criarCorte("pesado cruzado");
        criarOnda("inimigo");
      } else if (tipoVisual === "selvagem") {
        criarCorte("selvagem");
        criarCorte("selvagem cruzado");
      } else if (tipoVisual === "luz") {
        criarLuzSagrada();
      } else {
        criarCorte();
      }
    }
  }

  if (dano === 0) {
    mostrarNumeroFlutuante("inimigo", "ERROU!", "errou");
  } else {
    const cores = { fogo: "#f97316", gelo: "#38bdf8", raio: "#fde047", luz: "#fef08a", selvagem: "#4ade80" };
    const corParticula = critico ? "#fde047" : (cores[tipoVisual] || "#ef4444");
    animarClasse(avatarInimigo, tipoVisual === "gelo" ? "acerto-gelo" : "acerto", 380);
    criarParticulas("inimigo", corParticula);
    mostrarNumeroFlutuante("inimigo", critico ? `💥 -${dano}` : `-${dano}`, critico ? "critico" : "dano");
    if (critico || ehPesado) animarClasse(arena, "sacudir", 320);
  }

  if (cura > 0) {
    criarAura("vida");
    mostrarNumeroFlutuante("jogador", `+${cura} HP`, "cura");
  }
  await esperar(180);
}

// ===== Combate =====

function fecharMochila() {
  document.getElementById("painel-mochila").classList.add("oculto");
}

// Retorna os pesos de ação conforme o arquétipo do inimigo ou Boss
function pesosDoInimigo(nome) {
  if (nome.includes("Rei Goblin"))      return { normal: 25, pesado: 25, veloz: 25, bossEspecial: 25 };
  if (nome.includes("Aranha"))          return { normal: 25, veneno: 35, veloz: 15, bossEspecial: 25 };
  if (nome.includes("Lich"))            return { normal: 20, maldicao: 25, perfurante: 25, bossEspecial: 30 };
  if (nome.includes("Vampiro"))         return { normal: 25, veloz: 25, maldicao: 20, bossEspecial: 30 };
  if (nome.includes("Senhor do Abismo")) return { pesado: 25, perfurante: 25, maldicao: 20, bossEspecial: 30 };
  if (nome.includes("Morcego") || nome.includes("Goblin")) return { normal: 40, veloz: 30, pesado: 20, veneno: 10 };
  if (nome.includes("Esqueleto") || nome.includes("Cavaleiro")) return { normal: 35, perfurante: 30, defesa: 25, pesado: 10 };
  return { normal: 30, pesado: 30, perfurante: 25, maldicao: 15 };
}

// Sorteia a próxima ação com pesos por arquétipo, sem repetir Golpe Pesado, Defesa ou Especial seguidos
function sortearIntencao() {
  const anterior = inimigo.intencao;
  const pesos = pesosDoInimigo(inimigo.nome);

  if (anterior === "pesado") pesos.pesado = 0;
  if (anterior === "defesa") pesos.defesa = 0;
  if (anterior === "bossEspecial") pesos.bossEspecial = 0;

  const total = Object.values(pesos).reduce((soma, p) => soma + p, 0);
  let alvo = Math.random() * total;

  for (const [acao, peso] of Object.entries(pesos)) {
    if (peso <= 0) continue;
    alvo -= peso;
    if (alvo <= 0) {
      inimigo.intencao = acao;
      break;
    }
  }

  atualizarIntencaoInimigo();
}

function atualizarIntencaoInimigo() {
  const el = document.getElementById("intencao-inimigo");
  const textos = {
    normal:       `⚔️ Vai atacar (~${inimigo.dano} dano)`,
    pesado:       `💥 Carregando Golpe Pesado (~${Math.round(inimigo.dano * 1.5)} dano)`,
    defesa:       `🛡️ Vai assumir Postura Defensiva`,
    maldicao:     `☠️ Vai lançar Maldição (Debuff)`,
    perfurante:   `🗡️ Ataque Perfurante (~${inimigo.dano} dano, ignora 50% Defesa)`,
    veloz:        `⚡ Ataque Veloz (~${Math.round(inimigo.dano * 0.85)} dano, difícil de esquivar)`,
    veneno:       `🧪 Picada Tóxica (~${Math.round(inimigo.dano * 0.8)} dano + Veneno 2 turnos)`,
    bossEspecial: `👑 Golpe Especial do Boss (~${Math.round(inimigo.dano * 1.35)} dano + Efeito)`,
  };
  const classeCss = inimigo.intencao === "bossEspecial" ? "pesado" : inimigo.intencao;
  el.className = `intencao ${classeCss}`;
  el.textContent = textos[inimigo.intencao];
}

function selecionarPostura(novaPostura) {
  if (!combateAtivo || rolandoDado) return;
  jogador.postura = novaPostura;
  document.querySelectorAll(".btn-postura").forEach(btn => {
    btn.classList.toggle("ativa", btn.dataset.postura === novaPostura);
  });
  const descricoes = {
    padrao:     "1d20 normal",
    imprudente: "Vantagem (2d20, maior) e +35% dano • Inimigo ganha Vantagem",
    foco:       "-25% dano • +4 na Esquiva/Defesa e +10% Mana",
  };
  const infoEl = document.getElementById("postura-info");
  if (infoEl) infoEl.textContent = descricoes[novaPostura];
}

// Prepara os efeitos da postura escolhida para o turno atual do jogador
function prepararPosturaDoTurno() {
  const postura = jogador.postura;
  jogador.vulneravel = postura === "imprudente";
  jogador.focoAtivo = postura === "foco";

  if (postura === "foco") {
    const rec = recuperarMana(Math.max(1, Math.round(jogador.manaMaximo * 0.10)));
    if (rec > 0) {
      criarAura("mana");
      mostrarNumeroFlutuante("jogador", `+${rec} MP`, "esquiva");
    }
  }

  return {
    vantagem: postura === "imprudente",
    fatorDano: postura === "imprudente" ? 1.35 : postura === "foco" ? 0.75 : 1,
  };
}

function embaralhar(lista) {
  const copia = lista.map(c => ({ ...c }));
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function comprarCartas(qtd) {
  for (let i = 0; i < qtd; i++) {
    if (jogador.mao.length >= 8) break;
    if (jogador.compra.length === 0) {
      if (jogador.descarte.length === 0) break;
      jogador.compra = embaralhar(jogador.descarte);
      jogador.descarte = [];
    }
    jogador.mao.push(jogador.compra.pop());
  }
}

function iniciarTurnoJogador() {
  const temBastiao = jogador.reliquias && jogador.reliquias.some(r => r.id === "bastiãoPedra");
  jogador.bloqueio = temBastiao ? Math.min(6, jogador.bloqueio || 0) : 0;
  jogador.energia = jogador.energiaMax;
  comprarCartas(5);
  atualizarCombate();
}

function renderizarMao() {
  const container = document.getElementById("mao-cartas");
  if (!container) return;
  container.innerHTML = "";

  jogador.mao.forEach((carta, indice) => {
    const semEnergia = !combateAtivo || rolandoDado || jogador.energia < carta.custo;
    const card = document.createElement("div");
    card.className = "carta-mao" + (semEnergia ? " sem-energia" : "");
    card.tabIndex = semEnergia ? -1 : 0;
    card.innerHTML = `
      <div class="carta-custo">${carta.custo}</div>
      <div class="carta-icone">${carta.icone}</div>
      <div class="carta-nome">${carta.nome}</div>
      <div class="carta-tipo">${carta.tipo}</div>
      <div class="carta-desc">${carta.descricao}</div>
    `;
    if (!semEnergia) {
      card.addEventListener("click", () => jogarCarta(indice));
      card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          jogarCarta(indice);
        }
      });
    }
    container.appendChild(card);
  });
}

async function jogarCarta(indice) {
  if (!combateAtivo || rolandoDado) return;
  const carta = jogador.mao[indice];
  if (!carta || jogador.energia < carta.custo) return;

  jogador.energia -= carta.custo;
  jogador.mao.splice(indice, 1);

  const exaustao = carta.tipo === "Poder" || (carta.descricao && carta.descricao.includes("Exaustão"));
  if (!exaustao) {
    jogador.descarte.push(carta);
  }

  if (carta.forcaBonus) {
    jogador.combateBuffs = jogador.combateBuffs || { forca: 0, espinhos: 0 };
    jogador.combateBuffs.forca += carta.forcaBonus;
    criarAura("cura");
    registrar(`🔥 ${carta.nome}: +${carta.forcaBonus} Força neste combate!`);
  }

  if (carta.espinhosBonus) {
    jogador.combateBuffs = jogador.combateBuffs || { forca: 0, espinhos: 0 };
    jogador.combateBuffs.espinhos += carta.espinhosBonus;
    criarAura("cura");
    registrar(`🌵 ${carta.nome}: devolve ${carta.espinhosBonus} de dano ao ser atacado!`);
  }

  if (carta.energiaExtra) {
    jogador.energia += carta.energiaExtra;
    mostrarNumeroFlutuante("jogador", `+${carta.energiaExtra} ⚡`, "esquiva");
    registrar(`⚡ ${carta.nome}: +${carta.energiaExtra} de Energia!`);
  }

  if (carta.cura) {
    const curado = curarJogador(carta.cura);
    criarAura("cura");
    mostrarNumeroFlutuante("jogador", `+${curado} HP`, "cura");
    registrar(`✨ ${carta.nome}: curou ${curado} HP${exaustao ? " (Exaustão)" : ""}.`);
  }

  if (carta.bloqueio) {
    jogador.bloqueio += carta.bloqueio;
    criarAura("cura");
    mostrarNumeroFlutuante("jogador", `+${carta.bloqueio} 🛡️`, "esquiva");
    registrar(`🛡️ Você jogou ${carta.nome} e ganhou ${carta.bloqueio} de Bloqueio.`);
  }

  if (carta.venenoInimigo) {
    inimigo.veneno = (inimigo.veneno || 0) + carta.venenoInimigo;
    criarParticulas("inimigo", "#4ade80");
    mostrarNumeroFlutuante("inimigo", `🧪 +${carta.venenoInimigo}`, "dano");
    registrar(`🧪 ${carta.nome} aplicou ${carta.venenoInimigo} de Veneno em ${inimigo.nome}!`);
  }

  if (carta.dano) {
    const hits = carta.hits || 1;
    const bonusEquip = Math.floor(modificadorDano() / 2);
    for (let h = 0; h < hits; h++) {
      let danoCarta = carta.dano + bonusEquip;
      const critico = (inimigo.vulneravel || 0) > 0;
      if (critico) danoCarta = Math.round(danoCarta * 1.5);

      await animarAtaqueJogador(jogador.classe.arma.tipo, danoCarta, critico);
      registrar(`⚔️ Você jogou ${carta.nome} e causou ${danoCarta} de dano${critico ? " (Vulnerável!)" : ""}.`);
      if (causarDano(danoCarta)) return;
    }
  }

  if (carta.vulneravel) {
    inimigo.vulneravel = (inimigo.vulneravel || 0) + carta.vulneravel;
    registrar(`💥 ${inimigo.nome} ficou Vulnerável por ${carta.vulneravel} turnos!`);
  }

  if (carta.comprar) {
    comprarCartas(carta.comprar);
    registrar(`📚 Você comprou ${carta.comprar} carta(s).`);
  }

  atualizarCombate();
}

function iniciarCombate(tipoSala = "normal") {
  tipoCombateAtual = tipoSala;
  salvarProgresso();
  inimigo = criarInimigo(rodada, tipoSala);
  inimigo.vulneravel = 0;
  inimigo.veneno = 0;
  combateAtivo = true;
  rolandoDado = false;
  jogador.esquivando = false;
  jogador.oleoAtivo = false;
  jogador.vulneravel = false;
  jogador.focoAtivo = false;
  jogador.maldicao = 0;
  jogador.veneno = 0;
  jogador.bloqueio = 0;
  jogador.combateBuffs = { forca: 0, espinhos: 0 };
  jogador.buffs = { forca: 0, defesa: 0, criticoGarantido: false, pelePedra: 0, escudo: 0, regen: 0 };
  jogador.compra = embaralhar(jogador.baralho || [
    CARTAS_BASE.golpe, CARTAS_BASE.golpe, CARTAS_BASE.golpe, CARTAS_BASE.golpe,
    CARTAS_BASE.defender, CARTAS_BASE.defender, CARTAS_BASE.defender, CARTAS_BASE.defender,
  ]);
  jogador.mao = [];
  jogador.descarte = [];
  sortearIntencao();
  selecionarPostura("padrao");
  fecharMochila();
  document.getElementById("avatar-jogador").classList.remove("derrota");
  document.getElementById("avatar-inimigo").classList.remove("derrota");
  document.getElementById("arena-vfx").innerHTML = "";
  aplicarVisualDaArea(obterArea(rodada));
  document.getElementById("log").innerHTML = "";
  document.getElementById("card-inimigo").classList.toggle("boss", inimigo.boss);
  const dadoEl = document.getElementById("dado-d20");
  const dadoTextoEl = document.getElementById("dado-texto");
  if (dadoEl) {
    dadoEl.textContent = "20";
    dadoEl.classList.remove("critico", "falha", "rolando");
  }
  if (dadoTextoEl) dadoTextoEl.textContent = "Escolha uma ação para rolar o d20";
  registrar(inimigo.boss ? `⚠️ BOSS: ${inimigo.nome} apareceu!` : `${inimigo.nome} aparece!`);
  iniciarTurnoJogador();

  const temReliquia = id => jogador.reliquias && jogador.reliquias.some(r => r.id === id);
  if (temReliquia("sementeVida")) {
    inimigo.veneno = (inimigo.veneno || 0) + 2;
    registrar("🌿 Semente Ancestral aplicou 2 de Veneno no inimigo!");
  }
  if (temReliquia("brasaoLuz")) {
    jogador.bloqueio += 5;
    registrar("🛡️ Brasão Sagrado concedeu +5 de Bloqueio inicial!");
  }
  if (temReliquia("nucleoArcano")) {
    jogador.energia += 1;
    registrar("🔮 Núcleo Rachado concedeu +1 Energia no 1º turno!");
  }
  if (temReliquia("anelSerpente")) {
    comprarCartas(2);
    registrar("🐍 Anel da Víbora comprou +2 cartas no 1º turno!");
  }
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
  const textoMaldicao = jogador.maldicao > 0 ? ` | ☠️ Amaldiçoado (${jogador.maldicao})` : "";
  const textoVeneno = jogador.veneno > 0 ? ` | 🧪 Veneno (${jogador.veneno})` : "";
  document.getElementById("classe-jogador").textContent = `${classe.icone} ${classe.nome} (💰 ${jogador.ouro || 0} Ouro)`;
  document.getElementById("status-jogador").textContent =
    `⚔️ Dano ${danoDoJogador()} | 🛡️ Defesa ${defesaTotal()} | 🛡️ Bloqueio: ${jogador.bloqueio || 0}${extraEsq}${textoMaldicao}${textoVeneno}`;
  document.getElementById("atributos-jogador").textContent =
    `💪 FOR ${jogador.atributos.forca} | 🏹 DES ${jogador.atributos.destreza} | 🔮 INT ${jogador.atributos.inteligencia} | 👁️ PER ${jogador.atributos.percepcao}`;
  const hpJogadorPct = (jogador.hp / jogador.hpMaximo) * 100 + "%";
  document.getElementById("hp-jogador").textContent = `HP: ${jogador.hp} / ${jogador.hpMaximo}`;
  document.getElementById("barra-jogador").style.width = hpJogadorPct;
  document.getElementById("barra-jogador-rastro").style.width = hpJogadorPct;
  document.getElementById("mp-jogador").textContent = `Mana: ${jogador.mana} / ${jogador.manaMaximo}`;
  document.getElementById("barra-mana").style.width = (jogador.mana / jogador.manaMaximo) * 100 + "%";

  document.getElementById("arma-jogador").innerHTML =
    `${arma.icone} ${arma.nome} <span class="bonus">(+${arma.bonus} Dano)</span>`;
  document.getElementById("armadura-jogador").innerHTML = textoEquipamento(jogador.armadura);
  document.getElementById("acessorio-jogador").innerHTML = textoEquipamento(jogador.acessorio);
  document.getElementById("addons-jogador").innerHTML = textoAddons();
  document.getElementById("reliquias-jogador").innerHTML = jogador.reliquias.length > 0
    ? jogador.reliquias.map(r => `${r.icone} ${r.nome}`).join(", ")
    : `<span class="vazio">Nenhuma</span>`;

  // Inimigo + intenção anunciada
  const hpInimigoPct = (inimigo.hp / inimigo.hpMaximo) * 100 + "%";
  document.getElementById("icone-inimigo").innerHTML = svgIcone(inimigo.boss ? "boss" : "monstro");
  document.getElementById("nome-inimigo").textContent = inimigo.nome;
  document.getElementById("dano-inimigo").textContent = `⚔️ Dano ${inimigo.dano} | 🛡️ Def ${inimigo.defesa || 0}`;
  document.getElementById("hp-inimigo").textContent = `HP: ${inimigo.hp} / ${inimigo.hpMaximo}`;
  document.getElementById("barra-inimigo").style.width = hpInimigoPct;
  document.getElementById("barra-inimigo-rastro").style.width = hpInimigoPct;
  atualizarIntencaoInimigo();

  const energiaEl = document.getElementById("energia-jogador");
  const compraEl = document.getElementById("pilha-compra");
  const descarteEl = document.getElementById("pilha-descarte");
  if (energiaEl) energiaEl.textContent = `⚡ ${jogador.energia} / ${jogador.energiaMax}`;
  if (compraEl) compraEl.textContent = `📚 Compra: ${jogador.compra.length}`;
  if (descarteEl) descarteEl.textContent = `🗑️ Descarte: ${jogador.descarte.length}`;

  renderizarMao();
  atualizarArena();
  atualizarBotoesDeAcao();
  atualizarTopBar();
}

function atualizarBotoesDeAcao() {
  const bloqueado = !combateAtivo || rolandoDado;
  const btnEncerrar = document.getElementById("btn-encerrar-turno");
  if (btnEncerrar) btnEncerrar.disabled = bloqueado;

  const btnHabilidade = document.getElementById("btn-habilidade");
  if (!btnHabilidade) return;

  const habilidade = jogador.classe.habilidade;
  const hab2 = jogador.classe.habilidade2;
  const custo = custoHabilidade();
  const qtdMochila = totalItensMochila();
  const btnHabilidade2 = document.getElementById("btn-habilidade2");
  const btnMochila = document.getElementById("btn-mochila");

  btnHabilidade.textContent = `✨ ${habilidade.nome} (${custo} MP)`;
  btnHabilidade.title = habilidade.descricao;
  btnHabilidade2.textContent = `🔮 ${hab2.nome} (${hab2.custo} MP)`;
  btnHabilidade2.title = hab2.descricao;
  btnMochila.textContent = `🎒 Mochila (${qtdMochila})`;

  document.getElementById("btn-atacar").disabled = bloqueado;
  document.getElementById("btn-esquivar").disabled = bloqueado;
  btnHabilidade.disabled = bloqueado || jogador.mana < custo;
  btnHabilidade2.disabled = bloqueado || jogador.mana < hab2.custo;
  btnMochila.disabled = bloqueado || qtdMochila <= 0;
  document.querySelectorAll(".btn-postura").forEach(b => { b.disabled = bloqueado; });
}

function causarDano(dano) {
  let danoFinal = Math.max(1, dano - (inimigo.defesa || 0));
  if (inimigo.defendendo) {
    danoFinal = Math.max(1, Math.floor(danoFinal * 0.5));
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

// Ação 1: ataque físico normal com d20 e postura tática
async function atacar() {
  if (!combateAtivo || rolandoDado) return;
  fecharMochila();

  const mod = prepararPosturaDoTurno();
  const dado = await rolarD20("Você", mod.vantagem, modificadorDano());
  const danoBase = Math.max(1, Math.round(danoDoJogador() * mod.fatorDano));
  jogador.oleoAtivo = false;
  let resultado = aplicarDadoNoDano(danoBase, dado, ultimoDadoNatural);
  if (jogador.buffs.criticoGarantido) {
    resultado = { dano: danoBase * 2, tipo: "CRÍTICO" };
    jogador.buffs.criticoGarantido = false;
  }

  await animarAtaqueJogador(jogador.classe.arma.tipo, resultado.dano, resultado.tipo === "CRÍTICO");

  if (resultado.dano === 0) {
    registrar(`🎲 d20: ${dado} — Você errou o ataque!`);
  } else {
    registrar(`🎲 d20: ${dado} (${resultado.tipo}) — Você ataca com ${jogador.arma.nome} e causa ${resultado.dano} de dano.`);
    if (causarDano(resultado.dano)) return;
  }

  await turnoDoInimigo();
}

// Ação 2: habilidade especial da classe (gasta Mana + rola d20, com Addons e postura tática)
async function usarHabilidade() {
  const habilidade = jogador.classe.habilidade;
  const custo = custoHabilidade();
  if (!combateAtivo || rolandoDado || jogador.mana < custo) return;
  fecharMochila();

  const mod = prepararPosturaDoTurno();
  jogador.mana -= custo;
  atualizarCombate();

  const dado = await rolarD20(habilidade.nome, mod.vantagem, jogador.atributos.inteligencia);
  const danoBruto = Math.round(danoDoJogador() * multiplicadorHabilidade() * mod.fatorDano);
  jogador.oleoAtivo = false;
  let resultado = aplicarDadoNoDano(danoBruto, dado, ultimoDadoNatural);
  if (jogador.buffs.criticoGarantido) {
    resultado = { dano: danoBruto * 2, tipo: "CRÍTICO" };
    jogador.buffs.criticoGarantido = false;
  }

  let cura = 0;
  if (resultado.dano > 0) {
    if (habilidade.curaVida) cura += curarJogador(jogador.hpMaximo * habilidade.curaVida);
    if (habilidade.rouboVida) cura += curarJogador(resultado.dano * habilidade.rouboVida);
  }

  const visualHabilidade = {
    "Golpe Poderoso":   "pesado",
    "Fúria Anã":        "pesado",
    "Tiro Certeiro":    "certeira",
    "Bola de Fogo":     "fogo",
    "Mordida Selvagem": "selvagem",
    "Luz Sagrada":      "luz",
  }[habilidade.nome] || jogador.classe.arma.tipo;

  await animarAtaqueJogador(visualHabilidade, resultado.dano, resultado.tipo === "CRÍTICO", cura);

  if (resultado.dano === 0) {
    registrar(`🎲 d20: ${dado} — ${habilidade.nome} falhou!`);
  } else {
    const textoCura = cura > 0 ? ` (+${cura} HP)` : "";
    registrar(`🎲 d20: ${dado} (${resultado.tipo}) — ✨ ${habilidade.nome} causa ${resultado.dano} de dano!${textoCura}`);
    if (causarDano(resultado.dano)) return;
  }

  await turnoDoInimigo();
}

// Ação 2.5: segunda habilidade tática/suporte da classe
async function usarHabilidade2() {
  const hab2 = jogador.classe.habilidade2;
  if (!combateAtivo || rolandoDado || jogador.mana < hab2.custo) return;
  fecharMochila();

  jogador.mana -= hab2.custo;
  let tipoAura = "mana";
  let textoFlutuante = hab2.nome;

  if (hab2.tipo === "buffForca") {
    jogador.buffs.forca = hab2.turnos;
    jogador.buffs.defesa = hab2.turnos;
    registrar(`🔮 ${hab2.nome}: +3 Força e +2 Defesa por ${hab2.turnos} turnos!`);
  } else if (hab2.tipo === "garanteCritico") {
    jogador.buffs.criticoGarantido = true;
    textoFlutuante = "CRÍTICO PRONTO!";
    registrar(`🔮 ${hab2.nome}: seu próximo ataque será CRÍTICO garantido!`);
  } else if (hab2.tipo === "pelePedra") {
    jogador.buffs.pelePedra = hab2.turnos;
    textoFlutuante = "PELE DE PEDRA!";
    registrar(`🔮 ${hab2.nome}: dano recebido reduzido pela metade por ${hab2.turnos} turnos!`);
  } else if (hab2.tipo === "escudo") {
    jogador.buffs.escudo += hab2.valor;
    textoFlutuante = `+${hab2.valor} ESCUDO`;
    registrar(`🔮 ${hab2.nome}: escudo arcano de ${jogador.buffs.escudo} HP ativo!`);
  } else if (hab2.tipo === "regen") {
    jogador.buffs.regen = hab2.turnos;
    tipoAura = "vida";
    textoFlutuante = "REGENERAÇÃO!";
    registrar(`🔮 ${hab2.nome}: cura 12% HP e +3 Mana por ${hab2.turnos} turnos!`);
  } else if (hab2.tipo === "purificar") {
    jogador.maldicao = 0;
    const cura = curarJogador(jogador.hpMaximo * 0.15);
    jogador.buffs.defesa = 2;
    tipoAura = "vida";
    textoFlutuante = cura > 0 ? `+${cura} HP` : "PURIFICADO!";
    registrar(`🔮 ${hab2.nome}: maldição removida, +${cura} HP e Defesa aumentada por 2 turnos!`);
  }

  criarAura(tipoAura);
  mostrarNumeroFlutuante("jogador", textoFlutuante, tipoAura === "vida" ? "cura" : "esquiva");
  atualizarCombate();
  await esperar(220);

  await turnoDoInimigo();
}

// Ação 3: tentar esquivar do próximo ataque do inimigo (postura e equipamentos influenciam)
async function esquivar() {
  if (!combateAtivo || rolandoDado) return;
  fecharMochila();

  const mod = prepararPosturaDoTurno();
  const alvo = dificuldadeEsquiva();
  const dado = await rolarD20("Esquiva", mod.vantagem, jogador.atributos.destreza);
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
    criarAura("vida");
    mostrarNumeroFlutuante("jogador", `+${cura} HP`, "cura");
    registrar(`${item.icone} Você usou ${item.nome} e recuperou ${cura} HP!`);
    atualizarCombate();
  } else if (item.tipo === "curaMana") {
    const rec = recuperarMana(jogador.manaMaximo * item.valor);
    criarAura("mana");
    mostrarNumeroFlutuante("jogador", `+${rec} MP`, "esquiva");
    registrar(`${item.icone} Você usou ${item.nome} e recuperou ${rec} Mana!`);
    atualizarCombate();
  } else if (item.tipo === "curaTotal") {
    const cura = curarJogador(jogador.hpMaximo * item.valor);
    const rec = recuperarMana(jogador.manaMaximo * item.valor);
    criarAura("vida");
    mostrarNumeroFlutuante("jogador", `+${cura} HP / +${rec} MP`, "cura");
    registrar(`${item.icone} Você usou ${item.nome} e recuperou ${cura} HP e ${rec} Mana!`);
    atualizarCombate();
  } else if (item.tipo === "esquivaGarantida") {
    jogador.esquivando = true;
    criarAura("mana");
    mostrarNumeroFlutuante("jogador", "💨 FURTIVO!", "esquiva");
    registrar(`${item.icone} Você usou ${item.nome}: esquiva garantida no próximo ataque (ação rápida)!`);
    atualizarCombate();
    return;
  } else if (item.tipo === "buffDano") {
    jogador.oleoAtivo = true;
    criarAura("mana");
    mostrarNumeroFlutuante("jogador", "🛢️ +60% DANO!", "critico");
    registrar(`${item.icone} Você aplicou ${item.nome}: próximo ataque terá +60% de dano (ação rápida)!`);
    atualizarCombate();
    return;
  } else if (item.tipo === "purificar") {
    jogador.maldicao = 0;
    jogador.veneno = 0;
    const cura = curarJogador(jogador.hpMaximo * 0.20);
    criarAura("vida");
    mostrarNumeroFlutuante("jogador", `+${cura} HP`, "cura");
    registrar(`${item.icone} Você usou ${item.nome}, removeu maldições e venenos e recuperou ${cura} HP!`);
    atualizarCombate();
  } else if (item.tipo === "dreno") {
    const mod = prepararPosturaDoTurno();
    const dado = await rolarD20(item.nome, mod.vantagem, jogador.atributos.inteligencia);
    const danoBruto = Math.round((Math.round(danoDoJogador() * item.fator) + rodada * 2) * mod.fatorDano);
    jogador.oleoAtivo = false;
    const resultado = aplicarDadoNoDano(danoBruto, dado, ultimoDadoNatural);

    await animarAtaqueJogador("fogo", resultado.dano, resultado.tipo === "CRÍTICO");

    if (resultado.dano === 0) {
      registrar(`🎲 d20: ${dado} — ${item.icone} ${item.nome} falhou!`);
    } else {
      const cura = curarJogador(resultado.dano * 0.5);
      criarAura("vida");
      mostrarNumeroFlutuante("jogador", `+${cura} HP`, "cura");
      registrar(`🎲 d20: ${dado} (${resultado.tipo}) — ${item.icone} ${item.nome} causou ${resultado.dano} de dano e drenou +${cura} HP!`);
      if (causarDano(resultado.dano)) return;
    }
  } else if (item.tipo === "dano") {
    const mod = prepararPosturaDoTurno();
    const dado = await rolarD20(item.nome, mod.vantagem);
    const danoBruto = Math.round((Math.round(danoDoJogador() * item.fator) + rodada * 2) * mod.fatorDano);
    jogador.oleoAtivo = false;
    const resultado = aplicarDadoNoDano(danoBruto, dado, ultimoDadoNatural);
    const tipoProj = item.id === "pergaminhoRaio" ? "raio" : item.id === "pergaminhoGelo" ? "gelo" : "fogo";

    await animarAtaqueJogador(tipoProj, resultado.dano, resultado.tipo === "CRÍTICO");

    if (resultado.dano === 0) {
      registrar(`🎲 d20: ${dado} — ${item.icone} ${item.nome} falhou!`);
    } else {
      registrar(`🎲 d20: ${dado} (${resultado.tipo}) — ${item.icone} ${item.nome} causa ${resultado.dano} de dano elemental!`);
      if (causarDano(resultado.dano)) return;
    }
  }

  await turnoDoInimigo();
}

// Aplica dano ao jogador respeitando bloqueio de cartas e escudo arcano
function aplicarDanoAoJogador(danoBruto) {
  let danoSofrido = danoBruto;
  let msgEscudo = "";
  if ((jogador.bloqueio || 0) > 0) {
    const bloqAbsorvido = Math.min(jogador.bloqueio, danoSofrido);
    jogador.bloqueio -= bloqAbsorvido;
    danoSofrido -= bloqAbsorvido;
    msgEscudo += ` (🛡️ Bloqueio absorveu ${bloqAbsorvido})`;
  }
  if (jogador.buffs.escudo > 0 && danoSofrido > 0) {
    const absorvido = Math.min(jogador.buffs.escudo, danoSofrido);
    jogador.buffs.escudo -= absorvido;
    danoSofrido -= absorvido;
    msgEscudo += ` (🛡️ Escudo absorveu ${absorvido})`;
  }
  jogador.hp = Math.max(0, jogador.hp - danoSofrido);
  return { danoSofrido, msgEscudo };
}

// Turno do inimigo: executa exatamente a intenção anunciada e sorteia a próxima
async function turnoDoInimigo() {
  if (!combateAtivo) return;
  if (jogador.mao && jogador.mao.length > 0) {
    jogador.descarte.push(...jogador.mao);
    jogador.mao = [];
  }
  if ((inimigo.veneno || 0) > 0) {
    const danoVenenoInimigo = inimigo.veneno;
    inimigo.veneno = Math.max(0, inimigo.veneno - 1);
    mostrarNumeroFlutuante("inimigo", `🧪 -${danoVenenoInimigo}`, "dano");
    registrar(`🧪 Veneno causou ${danoVenenoInimigo} de dano em ${inimigo.nome}!`);
    if (causarDano(danoVenenoInimigo)) return;
  }
  const acao = inimigo.intencao;
  const ehOfensivo = acao !== "defesa" && acao !== "maldicao";
  const bonusInimigo = ehOfensivo ? Math.floor(rodada / 3) + (inimigo.boss ? 2 : 0) : 0;
  const dado = await rolarD20(inimigo.nome, jogador.vulneravel, bonusInimigo);
  const avatarInimigo = document.getElementById("avatar-inimigo");
  const avatarJogador = document.getElementById("avatar-jogador");
  const arena = document.getElementById("arena");
  const temEspinhos = jogador.reliquias.some(r => r.id === "escudoEspinhos");

  if (acao === "defesa") {
    if (dado === 1) {
      registrar(`🎲 d20: ${dado} — ${inimigo.nome} tentou entrar em Postura Defensiva, mas falhou!`);
    } else {
      inimigo.defendendo = true;
      mostrarNumeroFlutuante("inimigo", "🛡️ DEFESA", "esquiva");
      registrar(`🎲 d20: ${dado} — 🛡️ ${inimigo.nome} assumiu Postura Defensiva (próximo ataque reduzido pela metade)!`);
    }
  } else if (acao === "maldicao") {
    if (jogador.esquivando) {
      animarClasse(avatarJogador, "esquiva", 420);
      mostrarNumeroFlutuante("jogador", "ESQUIVOU!", "esquiva");
      registrar(`💨 Você esquivou da Maldição de ${inimigo.nome} (d20: ${dado})!`);
      if (temEspinhos) {
        registrar(`🌵 Broquel de Espinhos devolveu 4 de dano!`);
        mostrarNumeroFlutuante("inimigo", "-4", "dano");
        if (causarDano(4)) return;
      }
    } else if (dado === 1) {
      mostrarNumeroFlutuante("jogador", "RESISTIU!", "esquiva");
      registrar(`🎲 d20: ${dado} — ${inimigo.nome} tentou lançar Maldição, mas falhou!`);
    } else {
      jogador.maldicao = 2;
      animarClasse(avatarJogador, "acerto", 350);
      criarParticulas("jogador", "#a855f7");
      mostrarNumeroFlutuante("jogador", "☠️ MALDIÇÃO!", "critico");
      registrar(`🎲 d20: ${dado} — ☠️ ${inimigo.nome} lançou Maldição (-2 Dano e Defesa por 2 turnos)!`);
    }
  } else {
    const ehPesado = acao === "pesado" || acao === "bossEspecial";
    animarClasse(avatarInimigo, ehPesado ? "avanco-pesado" : "avanco", 420);
    await esperar(ehPesado ? 210 : 150);

    // Ataque veloz tem 50% de chance de acertar mesmo com esquiva ativa
    const velozAcertouEsquiva = acao === "veloz" && jogador.esquivando && Math.random() < 0.5;
    if (jogador.esquivando && !velozAcertouEsquiva) {
      animarClasse(avatarJogador, "esquiva", 420);
      mostrarNumeroFlutuante("jogador", "ESQUIVOU!", "esquiva");
      registrar(`💨 Você esquivou do ataque de ${inimigo.nome} (d20: ${dado})!`);
      if (temEspinhos) {
        registrar(`🌵 Broquel de Espinhos devolveu 4 de dano!`);
        mostrarNumeroFlutuante("inimigo", "-4", "dano");
        if (causarDano(4)) return;
      }
    } else {
      let mult = 1;
      let nomeAcao = "Ataque Normal";
      if (acao === "pesado") { mult = 1.5; nomeAcao = "💥 Golpe Pesado"; }
      else if (acao === "veloz") { mult = 0.85; nomeAcao = velozAcertouEsquiva ? "⚡ Ataque Veloz (furou esquiva!)" : "⚡ Ataque Veloz"; }
      else if (acao === "perfurante") { mult = 1.0; nomeAcao = "🗡️ Ataque Perfurante"; }
      else if (acao === "veneno") { mult = 0.8; nomeAcao = "🧪 Picada Tóxica"; }
      else if (acao === "bossEspecial") { mult = 1.35; nomeAcao = "👑 Golpe Especial"; }

      const danoBaseInimigo = Math.round(inimigo.dano * mult);
      const resultado = aplicarDadoNoDano(danoBaseInimigo, dado);

      if (resultado.dano === 0) {
        mostrarNumeroFlutuante("jogador", "ERROU!", "errou");
        registrar(`🎲 d20: ${dado} — ${inimigo.nome} usou ${nomeAcao} e errou!`);
      } else if (acao === "bossEspecial" && inimigo.nome.includes("Rei Goblin")) {
        // Frenesi Goblin: 2 golpes rápidos
        const golpe = danoRecebido(Math.round(resultado.dano * 0.65));
        const r1 = aplicarDanoAoJogador(golpe);
        const r2 = aplicarDanoAoJogador(golpe);
        animarClasse(avatarJogador, "acerto", 350);
        criarParticulas("jogador", "#f59e0b");
        animarClasse(arena, "sacudir", 320);
        mostrarNumeroFlutuante("jogador", `-${r1.danoSofrido + r2.danoSofrido}`, "critico");
        registrar(`🎲 d20: ${dado} — 👑 Frenesi Goblin! Acertou 2 golpes (${r1.danoSofrido} + ${r2.danoSofrido} de dano).`);
      } else {
        let danoCalculado;
        if (acao === "perfurante" || (acao === "bossEspecial" && (inimigo.nome.includes("Lich") || inimigo.nome.includes("Senhor do Abismo")))) {
          danoCalculado = Math.max(1, resultado.dano - Math.floor(defesaTotal() / 2));
          if (jogador.buffs.pelePedra > 0) danoCalculado = Math.max(1, Math.floor(danoCalculado / 2));
        } else {
          danoCalculado = danoRecebido(resultado.dano);
        }

        const { danoSofrido, msgEscudo } = aplicarDanoAoJogador(danoCalculado);
        animarClasse(avatarJogador, "acerto", 350);
        criarParticulas("jogador", ehPesado ? "#f59e0b" : "#ef4444");
        if (ehPesado) criarOnda("jogador");
        mostrarNumeroFlutuante("jogador", danoSofrido > 0 ? `-${danoSofrido}` : "ABSORVIDO!", danoSofrido > 0 ? (dado === 20 ? "critico" : "dano") : "esquiva");
        if (dado === 20 || inimigo.boss || ehPesado) animarClasse(arena, "sacudir", 320);

        let extraMsg = "";
        if (acao === "veneno") {
          jogador.veneno = 2;
          extraMsg = " Você foi envenenado por 2 turnos!";
        } else if (acao === "bossEspecial") {
          if (inimigo.nome.includes("Aranha")) {
            jogador.veneno = 3;
            extraMsg = " 🕸️ Teia Venenosa aplicou veneno por 3 turnos!";
          } else if (inimigo.nome.includes("Lich")) {
            const drenada = Math.min(jogador.mana, 15);
            jogador.mana -= drenada;
            extraMsg = ` 💀 Dreno de Alma drenou ${drenada} Mana!`;
          } else if (inimigo.nome.includes("Vampiro") && danoSofrido > 0) {
            inimigo.hp = Math.min(inimigo.hpMaximo, inimigo.hp + danoSofrido);
            mostrarNumeroFlutuante("inimigo", `+${danoSofrido} HP`, "cura");
            extraMsg = ` 🧛 Mordida Vampírica curou o Boss em ${danoSofrido} HP!`;
          } else if (inimigo.nome.includes("Senhor do Abismo")) {
            jogador.veneno = 2;
            extraMsg = " 🔥 Chama Infernal aplicou queimadura por 2 turnos!";
          }
        }
        registrar(`🎲 d20: ${dado} (${resultado.tipo}) — ${inimigo.nome} usou ${nomeAcao} e causou ${danoSofrido} de dano.${msgEscudo}${extraMsg}`);
        const danoEspinhos = jogador.combateBuffs ? jogador.combateBuffs.espinhos : 0;
        if (danoEspinhos > 0) {
          mostrarNumeroFlutuante("inimigo", `🌵 -${danoEspinhos}`, "dano");
          registrar(`🌵 Manto de Espinhos devolveu ${danoEspinhos} de dano!`);
          if (causarDano(danoEspinhos)) return;
        }
      }
    }
  }

  // Fim do turno: veneno contínuo, limpa flags, regen, buffs e sorteia próxima intenção
  if (jogador.veneno > 0 && jogador.hp > 0) {
    const danoVeneno = Math.max(2, Math.round(jogador.hpMaximo * 0.06));
    jogador.hp = Math.max(0, jogador.hp - danoVeneno);
    mostrarNumeroFlutuante("jogador", `🧪 -${danoVeneno}`, "dano");
    registrar(`🧪 Veneno causou ${danoVeneno} de dano contínuo.`);
    jogador.veneno--;
  }

  jogador.esquivando = false;
  jogador.vulneravel = false;
  jogador.focoAtivo = false;
  if (jogador.maldicao > 0) jogador.maldicao--;

  if (jogador.buffs.regen > 0) {
    const curaRegen = curarJogador(jogador.hpMaximo * 0.12);
    const manaRegen = recuperarMana(3);
    registrar(`🌿 Regeneração: +${curaRegen} HP e +${manaRegen} Mana.`);
  }
  ["forca", "defesa", "pelePedra", "regen"].forEach(chave => {
    if (jogador.buffs[chave] > 0) jogador.buffs[chave]--;
  });

  recuperarMana(REGEN_MANA_TURNO);
  sortearIntencao();

  if (jogador.hp <= 0) {
    atualizarCombate();
    perder();
    return;
  }

  if (inimigo.hp > 0) {
    inimigo.vulneravel = Math.max(0, (inimigo.vulneravel || 0) - 1);
    iniciarTurnoJogador();
  } else {
    atualizarCombate();
  }
}

// ===== Fim de combate =====

function vencer() {
  combateAtivo = false;
  atualizarBotoesDeAcao();
  document.getElementById("avatar-inimigo").classList.add("derrota");
  veioDeBoss = inimigo.boss;
  registrarRecorde(rodada, inimigo.boss);

  const curaBase = curarJogador(jogador.hpMaximo * CURA_POR_VITORIA);
  const curaVampiro = jogador.reliquias.some(r => r.id === "amuletoVampiro") ? curarJogador(5) : 0;
  const curaSangue = jogador.reliquias.some(r => r.id === "sangueArdente") ? curarJogador(6) : 0;
  const cura = curaBase + curaVampiro + curaSangue;
  const manaExtra = jogador.reliquias.some(r => r.id === "caliceArcano") ? 6 : 0;
  const manaRec = recuperarMana(REGEN_MANA_TURNO + manaExtra);

  jogador.bonusDanoCaminho = 0;

  const ouroGanho = (inimigo.boss ? 45 : inimigo.elite ? 28 : 15) + Math.floor(Math.random() * 10);
  jogador.ouro = (jogador.ouro || 0) + ouroGanho;

  let texto = `Você derrotou ${inimigo.nome} na Rodada ${rodada}! ` +
    `(+${cura} HP, +${manaRec} Mana, +${ouroGanho} 💰 Ouro)`;

  if (Math.random() < 0.40 && jogador.pocoes) {
    const slotLivre = jogador.pocoes.indexOf(null);
    if (slotLivre !== -1) {
      const chaves = Object.keys(POCOES_SPIRE);
      const pid = chaves[Math.floor(Math.random() * chaves.length)];
      jogador.pocoes[slotLivre] = pid;
      const pocao = POCOES_SPIRE[pid];
      texto += ` Poção encontrada: ${pocao.icone} ${pocao.nome}!`;
    }
  }

  if (inimigo.boss || tipoCombateAtual === "elite") {
    const relGanha = gerarReliquia();
    if (relGanha) {
      const rel = relGanha.reliquia;
      jogador.reliquias.push(rel);
      if (rel.id === "olhoFalcao") jogador.atributos.percepcao += 2;
      else if (rel.id === "tomoAntigo") { jogador.atributos.inteligencia += 2; jogador.manaMaximo += 10; jogador.mana += 10; }
      else if (rel.id === "botasLeves") jogador.atributos.destreza += 2;
      else if (rel.id === "cintoTita") { jogador.atributos.forca += 2; jogador.hpMaximo += 15; jogador.hp += 15; }
      texto += ` Relíquia obtida: ${rel.icone} ${rel.nome}!`;
    }
  }

  if (inimigo.boss) {
    texto += ` Nova área liberada: ${obterArea(rodada + 1).nome}!`;
    gerarMapaAto();
    mensagemMapa = `👑 Boss derrotado! Bem-vindo(a) à área: ${obterArea(rodada + 1).nome}.`;
  }

  document.getElementById("texto-vitoria").textContent = texto;
  atualizarTopBar();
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

// Gera uma relíquia passiva que o jogador ainda não possui
function gerarReliquia() {
  const disponiveis = RELIQUIAS_POOL.filter(r => !jogador.reliquias.some(j => j.id === r.id));
  if (disponiveis.length === 0) return null;
  const rel = disponiveis[Math.floor(Math.random() * disponiveis.length)];
  return {
    categoria: "reliquia",
    reliquia: rel,
    icone: rel.icone,
    nome: rel.nome,
    descricao: rel.descricao,
  };
}

// Sorteia 3 cartas aleatórias (excluindo Golpe e Defender básicos) para adicionar ao baralho
function montarRecompensas(deBoss) {
  recompensaEscolhida = false;
  document.getElementById("btn-proxima").disabled = true;
  const btnPular = document.getElementById("btn-pular-carta");
  if (btnPular) btnPular.disabled = false;
  document.getElementById("titulo-recompensa").textContent =
    deBoss ? "👑 Vitória contra Boss! Escolha 1 carta para o baralho:" : "Escolha 1 carta para adicionar ao baralho:";

  const lista = document.getElementById("lista-recompensas");
  lista.innerHTML = "";

  const poolCartas = Object.values(CARTAS_BASE).filter(c => c.id !== "golpe" && c.id !== "defender" && c.id !== "maldicao");
  const opcoes = sortear(poolCartas, 3);

  opcoes.forEach(carta => {
    const card = document.createElement("div");
    card.className = "card arma recompensa";
    card.tabIndex = 0;

    card.innerHTML = `
      <div class="carta-custo">${carta.custo}</div>
      <div class="icone">${carta.icone}</div>
      <h3>${carta.nome}</h3>
      <p class="bonus">${carta.tipo}</p>
      <p class="descricao">${carta.descricao}</p>
    `;
    const escolher = () => escolherRecompensa(carta, card);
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

// Adiciona a carta escolhida ao baralho do jogador
function escolherRecompensa(carta, card) {
  if (recompensaEscolhida) return;
  recompensaEscolhida = true;

  jogador.baralho.push({ ...carta });

  document.querySelectorAll("#lista-recompensas .recompensa").forEach(c => {
    c.classList.add(c === card ? "escolhida" : "descartada");
  });
  const btnPular = document.getElementById("btn-pular-carta");
  if (btnPular) btnPular.disabled = true;
  document.getElementById("resumo-jogador").textContent =
    `❤️ ${jogador.hp}/${jogador.hpMaximo} | 💰 ${jogador.ouro || 0} Ouro | 🃏 Baralho: ${jogador.baralho.length} cartas`;
  document.getElementById("btn-proxima").disabled = false;
}

function perder() {
  combateAtivo = false;
  fecharMochila();
  atualizarBotoesDeAcao();
  registrarRecorde(rodada, false);
  limparSave();
  document.getElementById("avatar-jogador").classList.add("derrota");
  document.getElementById("texto-derrota").textContent =
    `Você foi derrotado na Rodada ${rodada} (${obterArea(rodada).nome}).`;
  setTimeout(() => mostrarTela("tela-derrota"), 600);
}

function proximaRodada() {
  if (!recompensaEscolhida) return;
  document.getElementById("resumo-jogador").textContent = "";
  abrirMapa();
}

function atualizarTopBar() {
  if (!jogador) return;
  const areaNum = Math.floor((Math.max(1, rodada) - 1) / 12) + 1;
  const andarExibido = Math.max(0, andarAtual + 1);
  document.getElementById("top-classe").textContent = `${jogador.classe.icone} ${jogador.classe.nome}`;
  document.getElementById("top-hp").textContent = `❤️ ${jogador.hp}/${jogador.hpMaximo}`;
  document.getElementById("top-ouro").textContent = `💰 ${jogador.ouro || 0}`;
  document.getElementById("top-andar").textContent = `🗺️ Ato ${areaNum} — Andar ${andarExibido}/12`;

  const pocoesEl = document.getElementById("top-pocoes");
  if (pocoesEl) {
    pocoesEl.innerHTML = "";
    const slots = jogador.pocoes || [null, null, null];
    slots.forEach((pid, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-pocao-slot" + (pid ? "" : " vazio");
      if (pid && POCOES_SPIRE[pid]) {
        const p = POCOES_SPIRE[pid];
        btn.textContent = p.icone;
        btn.title = `${p.nome}: ${p.descricao}`;
        btn.disabled = !combateAtivo;
        btn.addEventListener("click", () => usarPocaoRapida(idx));
      } else {
        btn.textContent = "▫";
        btn.title = "Slot de Poção Vazio";
        btn.disabled = true;
      }
      pocoesEl.appendChild(btn);
    });
  }

  const relEl = document.getElementById("top-reliquias");
  relEl.innerHTML = "";
  (jogador.reliquias || []).forEach(r => {
    const span = document.createElement("span");
    span.textContent = r.icone;
    span.title = `${r.nome}: ${r.descricao}`;
    relEl.appendChild(span);
  });
}

function usarPocaoRapida(indice) {
  if (!combateAtivo || rolandoDado || !jogador.pocoes) return;
  const pid = jogador.pocoes[indice];
  const pocao = pid && POCOES_SPIRE[pid];
  if (!pocao) return;

  jogador.pocoes[indice] = null;

  if (pid === "pocaoVida") {
    const curado = curarJogador(20);
    criarAura("cura");
    mostrarNumeroFlutuante("jogador", `+${curado} HP`, "cura");
    registrar(`🧪 ${pocao.nome}: curou ${curado} HP!`);
  } else if (pid === "pocaoEnergia") {
    jogador.energia += 2;
    mostrarNumeroFlutuante("jogador", "+2 ⚡", "esquiva");
    registrar(`⚡ ${pocao.nome}: ganhou +2 Energia!`);
  } else if (pid === "pocaoForca") {
    jogador.combateBuffs = jogador.combateBuffs || { forca: 0, espinhos: 0 };
    jogador.combateBuffs.forca += 3;
    criarAura("cura");
    registrar(`💪 ${pocao.nome}: ganhou +3 Força neste combate!`);
  } else if (pid === "pocaoFogo") {
    mostrarNumeroFlutuante("inimigo", "-20 🔥", "critico");
    registrar(`🔥 ${pocao.nome}: causou 20 de dano em ${inimigo.nome}!`);
    if (causarDano(20)) {
      atualizarTopBar();
      return;
    }
  }

  atualizarCombate();
  atualizarTopBar();
}

function sortearTipoNo() {
  const r = Math.random();
  if (r < 0.45) return { tipo: "monstro", icone: "⚔️", rotulo: "Monstro" };
  if (r < 0.65) return { tipo: "evento",  icone: "❓", rotulo: "Evento" };
  if (r < 0.80) return { tipo: "elite",   icone: "🔥", rotulo: "Elite" };
  if (r < 0.90) return { tipo: "mercador",icone: "💰", rotulo: "Mercador" };
  return { tipo: "fogueira", icone: "⛺", rotulo: "Fogueira" };
}

function gerarMapaAto() {
  mapaAto = [];
  andarAtual = -1;
  noAtualIndex = -1;

  for (let andar = 0; andar <= 10; andar++) {
    const qtdNos = Math.random() < 0.5 ? 2 : 3;
    const linha = [];
    for (let col = 0; col < qtdNos; col++) {
      let info;
      if (andar === 0) info = { tipo: "monstro", icone: "⚔️", rotulo: "Monstro" };
      else if (andar === 5) info = { tipo: "tesouro", icone: "📦", rotulo: "Tesouro" };
      else if (andar === 10) info = { tipo: "fogueira", icone: "⛺", rotulo: "Fogueira" };
      else info = sortearTipoNo();

      linha.push({
        id: `a${andar}-c${col}`,
        andar,
        col,
        tipo: info.tipo,
        icone: info.icone,
        rotulo: info.rotulo,
        conexoes: [],
        visitado: false,
      });
    }
    mapaAto.push(linha);
  }

  // Andar 11: Boss único
  mapaAto.push([
    { id: "a11-c0", andar: 11, col: 0, tipo: "boss", icone: "👑", rotulo: "Boss", conexoes: [], visitado: false },
  ]);

  // Conecta cada andar (0..9) ao andar seguinte garantindo que todos recebam ao menos 1 conexão
  for (let andar = 0; andar < 10; andar++) {
    const atual = mapaAto[andar];
    const prox = mapaAto[andar + 1];
    const recebidos = new Set();

    atual.forEach((no, idx) => {
      const alvoPrincipal = Math.min(prox.length - 1, Math.round((idx / Math.max(1, atual.length - 1)) * (prox.length - 1)));
      no.conexoes.push(alvoPrincipal);
      recebidos.add(alvoPrincipal);

      const vizinho = alvoPrincipal + (Math.random() < 0.5 ? 1 : -1);
      if (vizinho >= 0 && vizinho < prox.length && Math.random() < 0.65 && !no.conexoes.includes(vizinho)) {
        no.conexoes.push(vizinho);
        recebidos.add(vizinho);
      }
    });

    prox.forEach((_, idxProx) => {
      if (!recebidos.has(idxProx)) {
        const maisProximo = Math.min(atual.length - 1, Math.round((idxProx / Math.max(1, prox.length - 1)) * (atual.length - 1)));
        if (!atual[maisProximo].conexoes.includes(idxProx)) {
          atual[maisProximo].conexoes.push(idxProx);
        }
      }
    });
  }

  // Andar 10 conecta todos os nós ao Boss único do Andar 11
  mapaAto[10].forEach(no => {
    no.conexoes = [0];
  });
}

function abrirMapa() {
  if (!mapaAto || mapaAto.length === 0) gerarMapaAto();

  document.getElementById("mapa-area").textContent = `📍 ${obterArea(rodada).nome}`;
  const avisoEl = document.getElementById("mapa-aviso");
  if (avisoEl) {
    avisoEl.textContent = mensagemMapa || "Escolha um nó conectado ao seu caminho atual para subir rumo ao Boss:";
    mensagemMapa = "";
  }

  const arvore = document.getElementById("mapa-arvore");
  arvore.innerHTML = "";

  const proxAndar = andarAtual + 1;
  const conexoesPermitidas = andarAtual === -1
    ? null
    : (mapaAto[andarAtual]?.[noAtualIndex]?.conexoes || []);

  mapaAto.forEach((nosDoAndar, idxAndar) => {
    const linhaEl = document.createElement("div");
    linhaEl.className = "mapa-andar";

    nosDoAndar.forEach((no, idxCol) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "no-mapa";
      if (no.visitado) btn.classList.add("visitado");

      const disponivel = idxAndar === proxAndar && (andarAtual === -1 || conexoesPermitidas.includes(idxCol));
      if (disponivel) btn.classList.add("disponivel");
      btn.disabled = !disponivel;

      btn.innerHTML = `<span>${no.icone}</span><small>${no.rotulo}</small>`;
      btn.title = `${no.rotulo} (Andar ${idxAndar + 1})`;
      if (disponivel) {
        btn.addEventListener("click", () => entrarNoMapa(no));
      }
      linhaEl.appendChild(btn);
    });

    arvore.appendChild(linhaEl);
  });

  salvarProgresso();
  mostrarTela("tela-mapa");
}

function entrarNoMapa(no) {
  andarAtual = no.andar;
  noAtualIndex = no.col;
  no.visitado = true;
  rodada++;
  salvarProgresso();

  if (no.tipo === "monstro") {
    iniciarCombate("normal");
  } else if (no.tipo === "elite") {
    iniciarCombate("elite");
  } else if (no.tipo === "boss") {
    iniciarCombate("boss");
  } else if (no.tipo === "fogueira") {
    abrirFogueira();
  } else if (no.tipo === "mercador") {
    abrirMercador();
  } else if (no.tipo === "tesouro") {
    const relGanha = gerarReliquia();
    if (relGanha) {
      const rel = relGanha.reliquia;
      jogador.reliquias.push(rel);
      if (rel.id === "olhoFalcao") jogador.atributos.percepcao += 2;
      else if (rel.id === "tomoAntigo") { jogador.atributos.inteligencia += 2; jogador.manaMaximo += 10; jogador.mana += 10; }
      else if (rel.id === "botasLeves") jogador.atributos.destreza += 2;
      else if (rel.id === "cintoTita") { jogador.atributos.forca += 2; jogador.hpMaximo += 15; jogador.hp += 15; }
      mensagemMapa = `📦 Tesouro encontrado! Você obteve ${rel.icone} ${rel.nome} (${rel.descricao}).`;
    } else {
      jogador.ouro = (jogador.ouro || 0) + 50;
      mensagemMapa = "📦 Baú de Tesouro! Todas as relíquias já foram coletadas — você ganhou +50 💰 Ouro!";
    }
    abrirMapa();
  } else if (no.tipo === "evento") {
    abrirEvento();
  }
}

function abrirFogueira() {
  acaoAcampamentoUsada = false;
  ["btn-fogueira-curar", "btn-fogueira-forjar"].forEach(id => {
    document.getElementById(id)?.classList.remove("escolhida", "descartada");
  });
  document.getElementById("fogueira-status").textContent =
    `❤️ ${jogador.hp}/${jogador.hpMaximo} HP | 🃏 Baralho: ${jogador.baralho.length} cartas`;
  document.getElementById("fogueira-lista-cartas").innerHTML = "";
  mostrarTela("tela-fogueira");
}

function abrirMercador() {
  const ouroEl = document.getElementById("mercador-ouro");
  const itensEl = document.getElementById("mercador-itens");
  const atualizarMercador = () => {
    ouroEl.textContent = `💰 Seu Ouro: ${jogador.ouro || 0}`;
    atualizarTopBar();
  };
  atualizarMercador();
  itensEl.innerHTML = "";

  const poolCartas = sortear(Object.values(CARTAS_BASE).filter(c => c.id !== "golpe" && c.id !== "defender"), 3);
  poolCartas.forEach(carta => {
    const preco = 35 + carta.custo * 15;
    const card = document.createElement("div");
    card.className = "card arma";
    card.tabIndex = 0;
    card.innerHTML = `
      <div class="carta-custo">${carta.custo}</div>
      <div class="icone">${carta.icone}</div>
      <h3>${carta.nome}</h3>
      <p class="bonus">💰 ${preco} Ouro</p>
      <p class="descricao">${carta.descricao}</p>
    `;
    card.addEventListener("click", () => {
      if (card.classList.contains("descartada")) return;
      if ((jogador.ouro || 0) < preco) {
        ouroEl.textContent = `💰 Ouro insuficiente (${jogador.ouro || 0}/${preco})!`;
        return;
      }
      jogador.ouro -= preco;
      jogador.baralho.push({ ...carta });
      card.classList.add("descartada");
      atualizarMercador();
      ouroEl.textContent = `✅ Comprou ${carta.nome}! 💰 Ouro restante: ${jogador.ouro}`;
    });
    itensEl.appendChild(card);
  });

  // Poção de Vida
  const cardPocao = document.createElement("div");
  cardPocao.className = "card arma";
  cardPocao.tabIndex = 0;
  cardPocao.innerHTML = `
    <div class="icone">🧪</div>
    <h3>Poção de Vida</h3>
    <p class="bonus">💰 25 Ouro</p>
    <p class="descricao">Adiciona +1 Poção de Vida à mochila</p>
  `;
  cardPocao.addEventListener("click", () => {
    if (cardPocao.classList.contains("descartada")) return;
    if ((jogador.ouro || 0) < 25) {
      ouroEl.textContent = `💰 Ouro insuficiente (${jogador.ouro || 0}/25)!`;
      return;
    }
    jogador.ouro -= 25;
    jogador.mochila.pocaoVida = (jogador.mochila.pocaoVida || 0) + 1;
    cardPocao.classList.add("descartada");
    atualizarMercador();
    ouroEl.textContent = `✅ Comprou Poção de Vida! 💰 Ouro restante: ${jogador.ouro}`;
  });
  itensEl.appendChild(cardPocao);

  // Remoção de carta básica
  const cardRemover = document.createElement("div");
  cardRemover.className = "card arma";
  cardRemover.tabIndex = 0;
  cardRemover.innerHTML = `
    <div class="icone">🔥</div>
    <h3>Remover Carta</h3>
    <p class="bonus">💰 40 Ouro</p>
    <p class="descricao">Remove 1 Golpe ou Defender básico do baralho</p>
  `;
  cardRemover.addEventListener("click", () => {
    if (cardRemover.classList.contains("descartada")) return;
    const idxBasica = jogador.baralho.findIndex(c => c.id === "golpe" || c.id === "defender");
    if (idxBasica === -1) {
      ouroEl.textContent = "Não há cartas básicas para remover!";
      return;
    }
    if ((jogador.ouro || 0) < 40) {
      ouroEl.textContent = `💰 Ouro insuficiente (${jogador.ouro || 0}/40)!`;
      return;
    }
    jogador.ouro -= 40;
    const removida = jogador.baralho.splice(idxBasica, 1)[0];
    cardRemover.classList.add("descartada");
    atualizarMercador();
    ouroEl.textContent = `✅ Removeu ${removida.nome}! 💰 Ouro restante: ${jogador.ouro}`;
  });
  itensEl.appendChild(cardRemover);

  mostrarTela("tela-mercador");
}

const EVENTOS_TORRE = [
  {
    titulo: "Santuário Dourado",
    texto: "Diante de você ergue-se um altar antigo coberto de oferendas de ouro e velas acesas.",
    opcoes: [
      {
        icone: "🙏",
        nome: "Rezar",
        descricao: "Recupera 25% do seu HP Máximo",
        acao: () => {
          const cura = curarJogador(jogador.hpMaximo * 0.25);
          return `🙏 Você rezou no Santuário Dourado e recuperou +${cura} HP!`;
        },
      },
      {
        icone: "💀",
        nome: "Profanar",
        descricao: "Ganha +100 Ouro, mas adiciona 1 Maldição (custo 1) ao baralho",
        acao: () => {
          jogador.ouro = (jogador.ouro || 0) + 100;
          jogador.baralho.push({ ...CARTAS_BASE.maldicao });
          return "💀 Você saqueou +100 💰 Ouro, mas recebeu uma Maldição no baralho!";
        },
      },
    ],
  },
  {
    titulo: "O Forjador Cego",
    texto: "Um velho ferreiro bate o martelo em uma bigorna fria, guiado apenas pelo som do metal.",
    opcoes: [
      {
        icone: "⚒️",
        nome: "Forjar (30 Ouro)",
        descricao: "Paga 30 Ouro para aprimorar (+) 1 carta aleatória do deck",
        disponivel: () => (jogador.ouro || 0) >= 30 && (jogador.baralho || []).some(c => !c.nome.includes("+")),
        acao: () => {
          jogador.ouro -= 30;
          const melhoraveis = jogador.baralho.filter(c => !c.nome.includes("+"));
          const escolhida = melhoraveis[Math.floor(Math.random() * melhoraveis.length)];
          aprimorarCarta(escolhida);
          return `⚒️ O Forjador Cego aprimorou ${escolhida.nome}!`;
        },
      },
      {
        icone: "🚶",
        nome: "Ignorar",
        descricao: "Agradece e segue pela escadaria",
        acao: () => "🚶 Você seguiu adiante sem usar a bigorna.",
      },
    ],
  },
  {
    titulo: "Altar de Sangue",
    texto: "Uma taça de obsidiana pulsa com energia antiga, exigindo um tributo vital.",
    opcoes: [
      {
        icone: "🩸",
        nome: "Sacrificar Sangue",
        descricao: "Perde 15% do HP Máximo para ganhar 1 Relíquia aleatória",
        disponivel: () => jogador.hp > Math.max(1, Math.round(jogador.hpMaximo * 0.15)),
        acao: () => {
          const custoHp = Math.max(1, Math.round(jogador.hpMaximo * 0.15));
          jogador.hp = Math.max(1, jogador.hp - custoHp);
          const relGanha = gerarReliquia();
          if (relGanha) {
            const rel = relGanha.reliquia;
            jogador.reliquias.push(rel);
            if (rel.id === "olhoFalcao") jogador.atributos.percepcao += 2;
            else if (rel.id === "tomoAntigo") { jogador.atributos.inteligencia += 2; jogador.manaMaximo += 10; jogador.mana += 10; }
            else if (rel.id === "botasLeves") jogador.atributos.destreza += 2;
            else if (rel.id === "cintoTita") { jogador.atributos.forca += 2; jogador.hpMaximo += 15; jogador.hp += 15; }
            return `🩸 Sacrificou ${custoHp} HP e recebeu ${rel.icone} ${rel.nome}!`;
          }
          jogador.ouro = (jogador.ouro || 0) + 60;
          return `🩸 Sacrificou ${custoHp} HP e recebeu +60 💰 Ouro!`;
        },
      },
      {
        icone: "🚪",
        nome: "Recusar",
        descricao: "Afasta-se do altar sem tocar na taça",
        acao: () => "🚪 Você recusou o pacto do Altar de Sangue.",
      },
    ],
  },
  {
    titulo: "Mercador de Poções",
    texto: "Uma alquimista encapuzada oferece frascos borbulhantes e rituais de purificação.",
    opcoes: [
      {
        icone: "🧪",
        nome: "Encher Poções (35 Ouro)",
        descricao: "Preenche todos os slots vazios de poção por 35 Ouro",
        disponivel: () => (jogador.ouro || 0) >= 35 && (jogador.pocoes || []).includes(null),
        acao: () => {
          jogador.ouro -= 35;
          const chaves = Object.keys(POCOES_SPIRE);
          let qtd = 0;
          jogador.pocoes = jogador.pocoes.map(p => {
            if (p !== null) return p;
            qtd++;
            return chaves[Math.floor(Math.random() * chaves.length)];
          });
          return `🧪 Comprou ${qtd} poção(ões) rápida(s) por 35 💰 Ouro!`;
        },
      },
      {
        icone: "🔥",
        nome: "Remover Carta (25 Ouro)",
        descricao: "Remove 1 carta aleatória do baralho por 25 Ouro",
        disponivel: () => (jogador.ouro || 0) >= 25 && (jogador.baralho || []).length > 4,
        acao: () => {
          jogador.ouro -= 25;
          const idx = Math.floor(Math.random() * jogador.baralho.length);
          const removida = jogador.baralho.splice(idx, 1)[0];
          return `🔥 Removeu ${removida.nome} do baralho por 25 💰 Ouro!`;
        },
      },
      {
        icone: "👋",
        nome: "Sair",
        descricao: "Deixa a barraca da alquimista",
        acao: () => "👋 Você seguiu caminho sem negociar.",
      },
    ],
  },
];

function abrirEvento() {
  const evento = EVENTOS_TORRE[Math.floor(Math.random() * EVENTOS_TORRE.length)];
  document.getElementById("evento-titulo").textContent = evento.titulo;
  document.getElementById("evento-texto").textContent = evento.texto;

  const opcoesEl = document.getElementById("evento-opcoes");
  opcoesEl.innerHTML = "";

  evento.opcoes.forEach(op => {
    const pode = !op.disponivel || op.disponivel();
    const card = document.createElement("div");
    card.className = "card arma" + (pode ? "" : " descartada");
    card.tabIndex = pode ? 0 : -1;
    card.innerHTML = `
      <div class="icone">${op.icone}</div>
      <h3>${op.nome}</h3>
      <p class="descricao">${op.descricao}</p>
    `;
    if (pode) {
      const escolher = () => {
        mensagemMapa = op.acao();
        abrirMapa();
      };
      card.addEventListener("click", escolher);
      card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          escolher();
        }
      });
    }
    opcoesEl.appendChild(card);
  });

  mostrarTela("tela-evento");
}

function aprimorarCarta(carta) {
  carta.nome += "+";
  if (carta.upgradeCusto) carta.custo = Math.max(0, carta.custo - carta.upgradeCusto);
  if (carta.dano) carta.dano += (carta.upgradeDano || 3);
  if (carta.bloqueio) carta.bloqueio += (carta.upgradeBloqueio || 3);
  if (carta.venenoInimigo) carta.venenoInimigo += (carta.upgradeVeneno || 3);
  if (carta.cura) carta.cura += (carta.upgradeCura || 4);
  if (carta.espinhosBonus) carta.espinhosBonus += (carta.upgradeEspinhos || 2);
  if (carta.upgradeComprar) carta.comprar = (carta.comprar || 0) + carta.upgradeComprar;

  const partes = [];
  if (carta.dano) partes.push(`Causa ${carta.dano} de dano${carta.hits > 1 ? ` ${carta.hits} vezes` : ""}`);
  if (carta.vulneravel) partes.push(`aplica ${carta.vulneravel} Vulnerável`);
  if (carta.bloqueio) partes.push(`Ganha ${carta.bloqueio} de Bloqueio`);
  if (carta.venenoInimigo) partes.push(`Aplica ${carta.venenoInimigo} de Veneno`);
  if (carta.energiaExtra) partes.push(`Ganha +${carta.energiaExtra} Energia`);
  if (carta.comprar) partes.push(`compra ${carta.comprar} carta(s)`);
  if (carta.forcaBonus) partes.push(`Poder: +${carta.forcaBonus} Força no combate`);
  if (carta.espinhosBonus) partes.push(`Poder: Devolve ${carta.espinhosBonus} de dano ao ser atacado`);
  if (carta.cura) partes.push(`Cura ${carta.cura} de HP (Exaustão)`);
  if (partes.length > 0) carta.descricao = partes.join(" e ") + ".";
}

function reiniciar() {
  aplicarVisualDaArea(AREAS[0]);
  montarTelaInicial();
  mostrarTela("tela-inicial");
}

// ===== Eventos =====

document.querySelectorAll(".btn-postura").forEach(btn => {
  btn.addEventListener("click", () => selecionarPostura(btn.dataset.postura));
});
document.getElementById("btn-atacar")?.addEventListener("click", atacar);
document.getElementById("btn-habilidade")?.addEventListener("click", usarHabilidade);
document.getElementById("btn-habilidade2")?.addEventListener("click", usarHabilidade2);
document.getElementById("btn-esquivar")?.addEventListener("click", esquivar);
document.getElementById("btn-mochila")?.addEventListener("click", toggleMochila);
document.getElementById("btn-encerrar-turno")?.addEventListener("click", turnoDoInimigo);
document.getElementById("btn-pular-carta")?.addEventListener("click", () => {
  if (recompensaEscolhida) return;
  recompensaEscolhida = true;
  jogador.ouro = (jogador.ouro || 0) + 10;
  document.querySelectorAll("#lista-recompensas .recompensa").forEach(c => c.classList.add("descartada"));
  document.getElementById("btn-pular-carta").disabled = true;
  document.getElementById("resumo-jogador").textContent =
    `⏭️ Carta pulada (+10 💰 Ouro)! Total: ${jogador.ouro} Ouro | 🃏 Baralho: ${jogador.baralho.length} cartas`;
  atualizarTopBar();
  document.getElementById("btn-proxima").disabled = false;
});
document.getElementById("btn-proxima").addEventListener("click", proximaRodada);
document.getElementById("btn-reiniciar").addEventListener("click", reiniciar);
document.getElementById("btn-sair-mercador")?.addEventListener("click", abrirMapa);
document.getElementById("btn-continuar").addEventListener("click", () => {
  try {
    const dados = JSON.parse(localStorage.getItem(SAVE_KEY));
    if (!dados || !dados.jogador) return;
    jogador = dados.jogador;
    rodada = dados.rodada || 1;
    mapaAto = dados.mapaAto || [];
    andarAtual = typeof dados.andarAtual === "number" ? dados.andarAtual : -1;
    noAtualIndex = typeof dados.noAtualIndex === "number" ? dados.noAtualIndex : -1;
    abrirMapa();
  } catch (e) {}
});

document.getElementById("btn-fogueira-curar")?.addEventListener("click", () => {
  if (acaoAcampamentoUsada) return;
  acaoAcampamentoUsada = true;
  const cura = curarJogador(jogador.hpMaximo * 0.35);
  mensagemMapa = `⛺ Fogueira: você descansou e recuperou +${cura} HP!`;
  abrirMapa();
});

document.getElementById("btn-fogueira-forjar")?.addEventListener("click", () => {
  if (acaoAcampamentoUsada) return;
  const melhoraveis = (jogador.baralho || []).filter(c => !c.nome.includes("+"));
  const lista = document.getElementById("fogueira-lista-cartas");
  if (melhoraveis.length === 0) {
    acaoAcampamentoUsada = true;
    mensagemMapa = "⚒️ Todas as cartas do seu baralho já estão aprimoradas!";
    abrirMapa();
    return;
  }

  document.getElementById("btn-fogueira-forjar").classList.add("escolhida");
  document.getElementById("btn-fogueira-curar").classList.add("descartada");
  document.getElementById("fogueira-status").textContent = "⚒️ Escolha qual carta deseja aprimorar (+):";
  lista.innerHTML = "";
  melhoraveis.forEach(carta => {
    const card = document.createElement("div");
    card.className = "card arma";
    card.tabIndex = 0;
    card.innerHTML = `
      <div class="carta-custo">${carta.custo}</div>
      <div class="icone">${carta.icone}</div>
      <h3>${carta.nome}</h3>
      <p class="bonus">${carta.tipo}</p>
      <p class="descricao">${carta.descricao}</p>
    `;
    const escolher = () => {
      if (acaoAcampamentoUsada) return;
      acaoAcampamentoUsada = true;
      aprimorarCarta(carta);
      mensagemMapa = `⚒️ ${carta.nome} aprimorada na fogueira!`;
      abrirMapa();
    };
    card.addEventListener("click", escolher);
    card.addEventListener("keydown", evento => {
      if (evento.key === "Enter" || evento.key === " ") {
        evento.preventDefault();
        escolher();
      }
    });
    lista.appendChild(card);
  });
});

montarTelaInicial();
