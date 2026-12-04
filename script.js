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

// Recompensas: o jogador escolhe 1 entre 3 após cada vitória.
const RECOMPENSAS = [
  { id: "dano",   icone: "⚔️", nome: "Treinamento",  normal: 3,   boss: 6,  texto: v => `+${v} Dano Base` },
  { id: "vida",   icone: "❤️", nome: "Vigor",        normal: 15,  boss: 30, texto: v => `+${v} Vida Máxima` },
  { id: "mana",   icone: "💧", nome: "Sabedoria",    normal: 15,  boss: 30, texto: v => `+${v} Mana Máxima` },
  { id: "defesa", icone: "🛡️", nome: "Armadura",     normal: 1,   boss: 2,  texto: v => `+${v} Defesa` },
  { id: "arma",   icone: "🔥", nome: "Forjar Arma",  normal: 2,   boss: 4,  texto: v => `+${v} bônus na arma` },
  { id: "cura",   icone: "✨", nome: "Descanso",     normal: 0.5, boss: 1,  texto: v => `Cura ${v * 100}% da vida` },
];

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

function montarTelaInicial() {
  const lista = document.getElementById("lista-classes");
  lista.innerHTML = "";

  CLASSES.forEach(classe => {
    const card = document.createElement("div");
    card.className = "card arma";
    card.tabIndex = 0;
    card.innerHTML = `
      <div class="icone">${classe.icone}</div>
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
    arma: { ...classe.arma, nivel: 0 },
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

function danoDoJogador() {
  return jogador.danoBase + jogador.arma.bonus;
}

function danoRecebido(danoInimigo) {
  return Math.max(1, danoInimigo - jogador.defesa);
}

function nomeDaArma() {
  const arma = jogador.arma;
  return arma.nivel > 0 ? `${arma.nome} +${arma.nivel}` : arma.nome;
}

// ===== Combate =====

function iniciarCombate() {
  inimigo = criarInimigo(rodada);
  combateAtivo = true;
  rolandoDado = false;
  jogador.esquivando = false;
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

  // Jogador: classe, arma, status, HP e Mana
  const classe = jogador.classe;
  const arma = jogador.arma;
  document.getElementById("classe-jogador").textContent = `${classe.icone} ${classe.nome}`;
  document.getElementById("arma-jogador").innerHTML =
    `${arma.icone} ${nomeDaArma()} <span class="bonus">+${arma.bonus} dano</span>`;
  document.getElementById("status-jogador").textContent =
    `⚔️ Dano ${danoDoJogador()} (${jogador.danoBase} + ${arma.bonus}) | 🛡️ Defesa ${jogador.defesa}`;
  document.getElementById("hp-jogador").textContent = `HP: ${jogador.hp} / ${jogador.hpMaximo}`;
  document.getElementById("barra-jogador").style.width = (jogador.hp / jogador.hpMaximo) * 100 + "%";
  document.getElementById("mp-jogador").textContent = `Mana: ${jogador.mana} / ${jogador.manaMaximo}`;
  document.getElementById("barra-mana").style.width = (jogador.mana / jogador.manaMaximo) * 100 + "%";

  // Inimigo
  document.getElementById("nome-inimigo").textContent = inimigo.nome;
  document.getElementById("dano-inimigo").textContent = `⚔️ Dano ${inimigo.dano}`;
  document.getElementById("hp-inimigo").textContent = `HP: ${inimigo.hp} / ${inimigo.hpMaximo}`;
  document.getElementById("barra-inimigo").style.width = (inimigo.hp / inimigo.hpMaximo) * 100 + "%";

  atualizarBotoesDeAcao();
}

function atualizarBotoesDeAcao() {
  const habilidade = jogador.classe.habilidade;
  const btnHabilidade = document.getElementById("btn-habilidade");
  const bloqueado = !combateAtivo || rolandoDado;

  btnHabilidade.textContent = `✨ ${habilidade.nome} (${habilidade.custo} MP)`;
  btnHabilidade.title = habilidade.descricao;

  document.getElementById("btn-atacar").disabled = bloqueado;
  document.getElementById("btn-esquivar").disabled = bloqueado;
  btnHabilidade.disabled = bloqueado || jogador.mana < habilidade.custo;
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

  const dado = await rolarD20("Você");
  const resultado = aplicarDadoNoDano(danoDoJogador(), dado);

  if (resultado.dano === 0) {
    registrar(`🎲 d20: ${dado} — Você errou o ataque!`);
  } else {
    registrar(`🎲 d20: ${dado} (${resultado.tipo}) — Você ataca com ${nomeDaArma()} e causa ${resultado.dano} de dano.`);
    if (causarDano(resultado.dano)) return;
  }

  await turnoDoInimigo();
}

// Ação 2: habilidade especial da classe (gasta Mana + rola d20)
async function usarHabilidade() {
  const habilidade = jogador.classe.habilidade;
  if (!combateAtivo || rolandoDado || jogador.mana < habilidade.custo) return;

  jogador.mana -= habilidade.custo;
  atualizarCombate();

  const dado = await rolarD20(habilidade.nome);
  const danoBruto = Math.round(danoDoJogador() * habilidade.multiplicador);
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

// Ação 3: tentar esquivar do próximo ataque do inimigo (rola d20; >= 10 funciona)
async function esquivar() {
  if (!combateAtivo || rolandoDado) return;

  const dado = await rolarD20("Esquiva");
  if (dado >= DIFICULDADE_ESQUIVA) {
    jogador.esquivando = true;
    registrar(`🎲 d20: ${dado} — 💨 Você se prepara para esquivar!`);
  } else {
    jogador.esquivando = false;
    registrar(`🎲 d20: ${dado} — Você tropeçou e não conseguiu esquivar!`);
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

function montarRecompensas(deBoss) {
  recompensaEscolhida = false;
  document.getElementById("btn-proxima").disabled = true;
  document.getElementById("titulo-recompensa").textContent =
    deBoss ? "👑 Recompensa de Boss! Escolha 1:" : "Escolha 1 recompensa:";

  const lista = document.getElementById("lista-recompensas");
  lista.innerHTML = "";

  sortear(RECOMPENSAS, 3).forEach(recompensa => {
    const valor = deBoss ? recompensa.boss : recompensa.normal;
    const card = document.createElement("div");
    card.className = "card arma recompensa";
    card.tabIndex = 0;
    card.innerHTML = `
      <div class="icone">${recompensa.icone}</div>
      <h3>${recompensa.nome}</h3>
      <p>${recompensa.texto(valor)}</p>
    `;
    const escolher = () => escolherRecompensa(recompensa, valor, card);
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

function escolherRecompensa(recompensa, valor, card) {
  if (recompensaEscolhida) return;
  recompensaEscolhida = true;

  switch (recompensa.id) {
    case "dano":   jogador.danoBase += valor; break;
    case "vida":   jogador.hpMaximo += valor; jogador.hp += valor; break;
    case "mana":   jogador.manaMaximo += valor; jogador.mana += valor; break;
    case "defesa": jogador.defesa += valor; break;
    case "arma":   jogador.arma.bonus += valor; jogador.arma.nivel++; break;
    case "cura":   curarJogador(jogador.hpMaximo * valor); break;
  }

  document.querySelectorAll("#lista-recompensas .recompensa").forEach(c => {
    c.classList.add(c === card ? "escolhida" : "descartada");
  });
  document.getElementById("resumo-jogador").textContent =
    `❤️ ${jogador.hp}/${jogador.hpMaximo} | 💧 ${jogador.mana}/${jogador.manaMaximo} | ⚔️ ${danoDoJogador()} | 🛡️ ${jogador.defesa}`;
  document.getElementById("btn-proxima").disabled = false;
}

function perder() {
  combateAtivo = false;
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
document.getElementById("btn-proxima").addEventListener("click", proximaRodada);
document.getElementById("btn-reiniciar").addEventListener("click", reiniciar);

montarTelaInicial();
