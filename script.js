"use strict";

/* =========================================================
   ARQUIVOS DO PROJETO

   Todos os arquivos devem ficar na mesma pasta do index.html:

   - index.html
   - style.css
   - script.js
   - capa.jpg
   - img01.jpg até img20.jpg

   Não são necessárias pastas nem imagens com os prefixos
   itxt ou texto.
========================================================= */

const EXTENSAO_IMAGENS = "jpg";
const IMAGEM_CAPA = `capa.${EXTENSAO_IMAGENS}`;

/* =========================================================
   CONFIGURAÇÃO DOS NÍVEIS
========================================================= */

const niveis = {
  1: {
    titulo: "NÍVEL 1",
    instrucao: "Encontre os pares ilustrados de cada animal e seu coletivo."
  },

  2: {
    titulo: "NÍVEL 2",
    instrucao: "Relacione a imagem de cada animal ao coletivo escrito em caixa alta."
  },

  3: {
    titulo: "NÍVEL 3",
    instrucao: "Relacione o nome de cada animal ao seu coletivo correspondente."
  }
};

/* =========================================================
   BANCO DE DADOS DOS PARES

   NÍVEL 1
   01 e 02: peixe e cardume
   03 e 04: elefante e manada
   05 e 06: cão e matilha
   07 e 08: abelha e enxame
   09 e 10: ovelha e rebanho
   11 e 12: lobo e alcatéia
   13 e 14: pássaro e bando
   15 e 16: camelo e cáfila
   17 e 18: boi e boiada
   19 e 20: borboleta e panapaná

   NÍVEL 2
   Utiliza somente as imagens ímpares dos animais.
   O segundo cartão de cada par é criado por texto.

   NÍVEL 3
   Os dois cartões de cada par são criados por texto.
========================================================= */

const pares = [
  {
    id: 1,
    animal: "Peixe",
    coletivo: "Cardume",
    imagemAnimal: 1,
    imagemColetivo: 2
  },
  {
    id: 2,
    animal: "Elefante",
    coletivo: "Manada",
    imagemAnimal: 3,
    imagemColetivo: 4
  },
  {
    id: 3,
    animal: "Cão",
    coletivo: "Matilha",
    imagemAnimal: 5,
    imagemColetivo: 6
  },
  {
    id: 4,
    animal: "Abelha",
    coletivo: "Enxame",
    imagemAnimal: 7,
    imagemColetivo: 8
  },
  {
    id: 5,
    animal: "Ovelha",
    coletivo: "Rebanho",
    imagemAnimal: 9,
    imagemColetivo: 10
  },
  {
    id: 6,
    animal: "Lobo",
    coletivo: "Alcatéia",
    imagemAnimal: 11,
    imagemColetivo: 12
  },
  {
    id: 7,
    animal: "Pássaro",
    coletivo: "Bando",
    imagemAnimal: 13,
    imagemColetivo: 14
  },
  {
    id: 8,
    animal: "Camelo",
    coletivo: "Cáfila",
    imagemAnimal: 15,
    imagemColetivo: 16
  },
  {
    id: 9,
    animal: "Boi",
    coletivo: "Boiada",
    imagemAnimal: 17,
    imagemColetivo: 18
  },
  {
    id: 10,
    animal: "Borboleta",
    coletivo: "Panapaná",
    imagemAnimal: 19,
    imagemColetivo: 20
  }
];

/* =========================================================
   REFERÊNCIAS DO HTML
========================================================= */

const telaInicial = document.getElementById("telaInicial");
const telaJogo = document.getElementById("telaJogo");
const botoesNivel = document.querySelectorAll("[data-nivel]");
const botaoVoltar = document.getElementById("voltar");
const botaoReiniciar = document.getElementById("reiniciar");
const tabuleiro = document.getElementById("tabuleiro");
const tentativasTexto = document.getElementById("tentativas");
const paresEncontradosTexto = document.getElementById("paresEncontrados");
const nivelAtualTexto = document.getElementById("nivelAtual");
const instrucaoNivelTexto = document.getElementById("instrucaoNivel");
const mensagem = document.getElementById("mensagem");
const previewNivel1 = document.getElementById("previewNivel1");
const previewNivel2 = document.getElementById("previewNivel2");
const previewNivel3 = document.getElementById("previewNivel3");

/* =========================================================
   ESTADO DO JOGO
========================================================= */

let nivelAtual = 1;
let cartas = [];
let primeiraCarta = null;
let segundaCarta = null;
let bloqueio = false;
let tentativas = 0;
let quantidadeParesEncontrados = 0;

const ultimaMiniaturaPorNivel = {
  1: 0,
  2: 0
};

/* =========================================================
   FUNÇÕES UTILITÁRIAS
========================================================= */

function trocarTela(telaAtual, proximaTela) {
  telaAtual.classList.add("saindo");

  window.setTimeout(() => {
    telaAtual.classList.remove("ativa");
    telaAtual.classList.remove("saindo");
    proximaTela.classList.add("ativa");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, 450);
}

function formatarNumero(numero) {
  return String(numero).padStart(2, "0");
}

function criarNomeArquivoImagem(numero) {
  return `img${formatarNumero(numero)}.${EXTENSAO_IMAGENS}`;
}

function converterParaCaixaAlta(texto) {
  return texto.toLocaleUpperCase("pt-BR");
}

function embaralhar(lista) {
  const copia = [...lista];

  for (let indice = copia.length - 1; indice > 0; indice -= 1) {
    const indiceAleatorio = Math.floor(Math.random() * (indice + 1));

    [copia[indice], copia[indiceAleatorio]] = [
      copia[indiceAleatorio],
      copia[indice]
    ];
  }

  return copia;
}

function sortearDaListaSemRepetir(lista, anterior) {
  const opcoesDisponiveis = lista.filter((numero) => numero !== anterior);
  const indice = Math.floor(Math.random() * opcoesDisponiveis.length);

  return opcoesDisponiveis[indice];
}

function atualizarMiniaturasDaTelaInicial() {
  const imagensNivel1 = pares.flatMap((par) => [
    par.imagemAnimal,
    par.imagemColetivo
  ]);

  const imagensNivel2 = pares.map((par) => par.imagemAnimal);

  const numeroNivel1 = sortearDaListaSemRepetir(
    imagensNivel1,
    ultimaMiniaturaPorNivel[1]
  );

  const numeroNivel2 = sortearDaListaSemRepetir(
    imagensNivel2,
    ultimaMiniaturaPorNivel[2]
  );

  ultimaMiniaturaPorNivel[1] = numeroNivel1;
  ultimaMiniaturaPorNivel[2] = numeroNivel2;

  previewNivel1.src = criarNomeArquivoImagem(numeroNivel1);
  previewNivel2.src = criarNomeArquivoImagem(numeroNivel2);
  previewNivel3.src = IMAGEM_CAPA;
}

function configurarFalhaDasMiniaturas() {
  [previewNivel1, previewNivel2, previewNivel3].forEach((imagem) => {
    imagem.addEventListener("error", () => {
      if (imagem.src.endsWith(IMAGEM_CAPA)) return;
      imagem.src = IMAGEM_CAPA;
    });
  });
}

function aplicarFalhaDeImagem(imagem) {
  imagem.addEventListener(
    "error",
    () => {
      imagem.classList.add("imagem-indisponivel");
      imagem.alt = "Imagem não encontrada";
    },
    { once: true }
  );
}

/* =========================================================
   CRIAÇÃO DAS CARTAS DE CADA NÍVEL
========================================================= */

function criarCartaComImagem(par, tipo, nome, numeroImagem) {
  return {
    id: par.id,
    tipo,
    formato: "imagem",
    nome,
    imagem: criarNomeArquivoImagem(numeroImagem)
  };
}

function criarCartaComTexto(par, tipo, nome) {
  return {
    id: par.id,
    tipo,
    formato: "texto",
    nome,
    texto: converterParaCaixaAlta(nome)
  };
}

function criarCartasDoNivel1() {
  return pares.flatMap((par) => [
    criarCartaComImagem(
      par,
      "animal",
      par.animal,
      par.imagemAnimal
    ),
    criarCartaComImagem(
      par,
      "coletivo",
      par.coletivo,
      par.imagemColetivo
    )
  ]);
}

function criarCartasDoNivel2() {
  return pares.flatMap((par) => [
    criarCartaComImagem(
      par,
      "animal",
      par.animal,
      par.imagemAnimal
    ),
    criarCartaComTexto(
      par,
      "coletivo",
      par.coletivo
    )
  ]);
}

function criarCartasDoNivel3() {
  return pares.flatMap((par) => [
    criarCartaComTexto(
      par,
      "animal",
      par.animal
    ),
    criarCartaComTexto(
      par,
      "coletivo",
      par.coletivo
    )
  ]);
}

function criarCartas() {
  let novasCartas = [];

  if (nivelAtual === 1) {
    novasCartas = criarCartasDoNivel1();
  } else if (nivelAtual === 2) {
    novasCartas = criarCartasDoNivel2();
  } else {
    novasCartas = criarCartasDoNivel3();
  }

  cartas = embaralhar(novasCartas);
}

function criarConteudoDaFrente(carta) {
  if (carta.formato === "imagem") {
    return `
      <span class="face frente frente-imagem">
        <img
          src="${carta.imagem}"
          alt="${carta.nome}"
          draggable="false"
        />
      </span>
    `;
  }

  return `
    <span class="face frente frente-texto">
      <span class="texto-carta">${carta.texto}</span>
    </span>
  `;
}

function criarElementoCarta(carta, indice) {
  const elementoCarta = document.createElement("button");

  elementoCarta.className = `carta carta-${carta.formato}`;
  elementoCarta.type = "button";
  elementoCarta.dataset.id = String(carta.id);
  elementoCarta.dataset.tipo = carta.tipo;
  elementoCarta.style.animationDelay = `${indice * 0.04}s`;
  elementoCarta.setAttribute(
    "aria-label",
    "Carta fechada. Toque para revelar."
  );

  elementoCarta.innerHTML = `
    <span class="carta-interna">

      <span class="face verso">
        <img
          src="${IMAGEM_CAPA}"
          alt="Face fechada da carta"
          draggable="false"
        />
      </span>

      ${criarConteudoDaFrente(carta)}

    </span>
  `;

  elementoCarta
    .querySelectorAll("img")
    .forEach(aplicarFalhaDeImagem);

  elementoCarta.addEventListener("click", virarCarta);

  return elementoCarta;
}

function montarTabuleiro() {
  tabuleiro.innerHTML = "";

  cartas.forEach((carta, indice) => {
    tabuleiro.appendChild(
      criarElementoCarta(carta, indice)
    );
  });
}

/* =========================================================
   FUNCIONAMENTO DO JOGO
========================================================= */

function virarCarta(evento) {
  const cartaSelecionada = evento.currentTarget;

  if (bloqueio) return;
  if (cartaSelecionada.classList.contains("virada")) return;
  if (cartaSelecionada.classList.contains("encontrada")) return;

  cartaSelecionada.classList.add("virada");
  cartaSelecionada.setAttribute("aria-label", "Carta revelada");

  if (!primeiraCarta) {
    primeiraCarta = cartaSelecionada;
    return;
  }

  segundaCarta = cartaSelecionada;
  tentativas += 1;
  tentativasTexto.textContent = String(tentativas);

  verificarPar();
}

function verificarPar() {
  const idPrimeiraCarta = primeiraCarta.dataset.id;
  const idSegundaCarta = segundaCarta.dataset.id;
  const tipoPrimeiraCarta = primeiraCarta.dataset.tipo;
  const tipoSegundaCarta = segundaCarta.dataset.tipo;

  const mesmoPar = idPrimeiraCarta === idSegundaCarta;
  const tiposDiferentes = tipoPrimeiraCarta !== tipoSegundaCarta;

  if (mesmoPar && tiposDiferentes) {
    confirmarPar();
  } else {
    fecharCartasIncorretas();
  }
}

function confirmarPar() {
  primeiraCarta.classList.add("encontrada");
  segundaCarta.classList.add("encontrada");

  primeiraCarta.setAttribute("aria-label", "Par encontrado");
  segundaCarta.setAttribute("aria-label", "Par encontrado");

  quantidadeParesEncontrados += 1;
  paresEncontradosTexto.textContent = String(quantidadeParesEncontrados);

  limparSelecao();

  if (quantidadeParesEncontrados === pares.length) {
    mensagem.textContent =
      `Parabéns! Você concluiu o ${niveis[nivelAtual].titulo} ` +
      `em ${tentativas} tentativas.`;

    mensagem.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }
}

function fecharCartasIncorretas() {
  bloqueio = true;

  window.setTimeout(() => {
    primeiraCarta.classList.remove("virada");
    segundaCarta.classList.remove("virada");

    primeiraCarta.setAttribute(
      "aria-label",
      "Carta fechada. Toque para revelar."
    );

    segundaCarta.setAttribute(
      "aria-label",
      "Carta fechada. Toque para revelar."
    );

    limparSelecao();
  }, 1000);
}

function limparSelecao() {
  primeiraCarta = null;
  segundaCarta = null;
  bloqueio = false;
}

function iniciarJogo(nivel = nivelAtual) {
  nivelAtual = Number(nivel);
  tentativas = 0;
  quantidadeParesEncontrados = 0;
  primeiraCarta = null;
  segundaCarta = null;
  bloqueio = false;

  tentativasTexto.textContent = "0";
  paresEncontradosTexto.textContent = "0";
  nivelAtualTexto.textContent = niveis[nivelAtual].titulo;
  instrucaoNivelTexto.textContent = niveis[nivelAtual].instrucao;
  mensagem.textContent = "";

  criarCartas();
  montarTabuleiro();
}

/* =========================================================
   EVENTOS
========================================================= */

botoesNivel.forEach((botao) => {
  botao.addEventListener("click", () => {
    const nivelSelecionado = Number(botao.dataset.nivel);

    iniciarJogo(nivelSelecionado);
    trocarTela(telaInicial, telaJogo);
  });
});

botaoReiniciar.addEventListener("click", () => {
  iniciarJogo(nivelAtual);
});

botaoVoltar.addEventListener("click", () => {
  limparSelecao();
  atualizarMiniaturasDaTelaInicial();
  trocarTela(telaJogo, telaInicial);
});

configurarFalhaDasMiniaturas();
atualizarMiniaturasDaTelaInicial();