import { perguntas } from "./perguntas.js";
import { aleatorio, nome } from "./aleatorio.js";

let indiceAtual = 0;
let historico = [];

const telaInicial = document.getElementById("tela-inicial");
const caixaPerguntas = document.getElementById("caixa-perguntas");
const elementoPergunta = document.getElementById("pergunta-atual");
const elementoResultado = document.getElementById("resultado");
const elementoCreditos = document.getElementById("creditos");
const botaoIniciar = document.getElementById("iniciar-jogo");

document.getElementById("equipe-nome").textContent = nome;
botaoIniciar.addEventListener("click", iniciaJogo);

function iniciaJogo() {
    indiceAtual = 0;
    historico = [];
    telaInicial.hidden = true;
    caixaPerguntas.hidden = false;
    elementoCreditos.hidden = false;
    renderizaPergunta();
}

function renderizaPergunta() {
    const perguntaAtual = perguntas[indiceAtual];
    elementoPergunta.replaceChildren();

    const titulo = document.createElement("h2");
    titulo.textContent = perguntaAtual.enunciado;
    elementoPergunta.appendChild(titulo);

    if (perguntaAtual.pausa === true) {
        elementoCreditos.hidden = true;
        elementoResultado.textContent = historico.join(" ");
        return;
    }

    const alternativas = document.createElement("div");
    alternativas.className = "opcoes";

    perguntaAtual.alternativas.forEach((alternativa, indiceAlternativa) => {
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = alternativa.tipo === "gameover"
            ? "botao-opcao botao-gameover"
            : "botao-opcao";
        botao.textContent = alternativa.texto;
        botao.disabled = alternativa.disponivel === false && indiceAlternativa !== 2;

        if (!botao.disabled) {
            botao.addEventListener("click", () => respostaSelecionada(alternativa, indiceAlternativa));
        }

        alternativas.appendChild(botao);
    });

    elementoPergunta.appendChild(alternativas);
    elementoResultado.textContent = historico.length > 0
        ? historico.join(" ")
        : "Suas decisões e descobertas aparecerão aqui.";
}

function respostaSelecionada(alternativa, indiceAlternativa) {
    if (alternativa.disponivel === false && indiceAlternativa !== 2) {
        return;
    }

    historico.push(aleatorio(alternativa.afirmacao));
    if (alternativa.tipo === "gameover") {
        renderizaGameOver();
        return;
    }

    indiceAtual = alternativa.proxima;
    renderizaPergunta();
}

function renderizaGameOver() {
    elementoPergunta.replaceChildren();

    const titulo = document.createElement("h2");
    titulo.className = "final-derrota";
    titulo.textContent = "GAME OVER";

    const texto = document.createElement("p");
    texto.textContent = historico[historico.length - 1];

    const reiniciar = document.createElement("button");
    reiniciar.type = "button";
    reiniciar.className = "botao-reiniciar";
    reiniciar.textContent = "Jogar novamente";
    reiniciar.addEventListener("click", iniciaJogo);

    elementoPergunta.append(titulo, texto, reiniciar);
    elementoResultado.textContent = historico.join(" ");
}
