// Estado inicial do jogo
let integridade = 100;
let cenaAtual = "inicio";

// Elementos da interface
const elementoCena = document.getElementById("cena");
const elementoBarra = document.getElementById("barra-integridade");
const elementoValor = document.getElementById("valor-integridade");

// Todas as cenas do jogo. Cada cena tem título, texto e opções.
// Cada opção tem: texto, mensagem de feedback, mudança na integridade e próxima cena.
const cenas = {

    inicio: {
        titulo: "Início do Turno",
        texto: "Você acabou de assumir a segurança da rede da empresa. Tudo parece tranquilo, mas ataques podem acontecer a qualquer momento. Fique atento aos alertas do sistema.",
        opcoes: [
            {
                texto: "▶ Iniciar a ronda de monitoramento",
                mensagem: "Você começa a analisar os relatórios do sistema...",
                mudanca: 0,
                proxima: "alerta"
            }
        ]
    },

    alerta: {
        titulo: "⚠️ Alerta de Acesso Suspeito",
        texto: "O sistema detectou várias tentativas de login vindas de um endereço IP desconhecido, fora do horário comercial. O que você faz?",
        opcoes: [
            {
                texto: "🔒 Bloquear o IP suspeito imediatamente",
                mensagem: "Boa decisão! O acesso foi bloqueado e a tentativa de invasão foi interrompida.",
                mudanca: 0,
                proxima: "aposBloqueio"
            },
            {
                texto: "📋 Verificar os registros (logs) antes de agir",
                mensagem: "Você analisou os logs com calma e identificou a origem do ataque. Agora pode agir com mais precisão.",
                mudanca: 0,
                proxima: "aposVerificacao"
            },
            {
                texto: "🤷 Ignorar o alerta — deve ser um falso positivo",
                mensagem: "Você ignorou o alerta. O invasor aproveitou a falha e começou a explorar a rede...",
                mudanca: -35,
                proxima: "aposIgnorar"
            }
        ]
    },

    // Caminho após bloquear o IP
    aposBloqueio: {
        titulo: "Ameaça Contida (por enquanto)",
        texto: "O bloqueio funcionou, mas o atacante pode tentar novamente por outro caminho. Como você reforça a segurança agora?",
        opcoes: [
            {
                texto: "🔐 Ativar autenticação em dois fatores (2FA) para todos os usuários",
                mensagem: "Excelente! Com o 2FA ativo, mesmo que alguém descubra uma senha, não conseguirá acessar a rede.",
                mudanca: 0,
                proxima: "finalSucesso"
            },
            {
                texto: "🔑 Apenas trocar as senhas dos usuários",
                mensagem: "As senhas foram trocadas, mas sem o 2FA a proteção ainda é limitada.",
                mudanca: -10,
                proxima: "finalSucesso"
            },
            {
                texto: "😴 Não fazer nada — o bloqueio já foi suficiente",
                mensagem: "O atacante voltou com força total e encontrou uma senha fraca. A rede foi comprometida!",
                mudanca: -60,
                proxima: "finalDerrota"
            }
        ]
    },

    // Caminho após verificar os logs
    aposVerificacao: {
        titulo: "Investigação Concluída",
        texto: "Os logs mostraram que o ataque partiu de uma botnet conhecida. Agora que você sabe disso, qual é o próximo passo?",
        opcoes: [
            {
                texto: "🔐 Ativar autenticação em dois fatores (2FA) para todos os usuários",
                mensagem: "Perfeito! Com 2FA, a rede fica muito mais segura mesmo contra ataques organizados.",
                mudanca: 0,
                proxima: "finalSucesso"
            },
            {
                texto: "🔑 Trocar todas as senhas e bloquear o IP",
                mensagem: "Boa ação! As senhas foram trocadas e o atacante foi bloqueado.",
                mudanca: -5,
                proxima: "finalSucesso"
            },
            {
                texto: "🤷 Apenas anotar o ocorrido e seguir o trabalho normal",
                mensagem: "Sem ação efetiva, o atacante voltou e explorou contas com senhas fracas.",
                mudanca: -50,
                proxima: "finalDerrota"
            }
        ]
    },

    // Caminho após ignorar o alerta
    aposIgnorar: {
        titulo: "🚨 Situação Crítica",
        texto: "O atacante já está dentro da rede! Você ainda pode tentar salvar o que restou. O que fazer agora?",
        opcoes: [
            {
                texto: "🔐 Ativar 2FA e bloquear o invasor urgentemente",
                mensagem: "Você agiu tarde, mas ainda conseguiu conter parte dos danos. A rede sobreviveu, mas ficou abalada.",
                mudanca: 10,
                proxima: "finalSucesso"
            },
            {
                texto: "🔑 Só trocar as senhas mais importantes",
                mensagem: "Ação insuficiente. O atacante já havia copiado dados sensíveis antes de ser notado.",
                mudanca: -20,
                proxima: "finalDerrota"
            },
            {
                texto: "😰 Desligar o servidor e não fazer mais nada",
                mensagem: "O pânico tomou conta. Sem um plano, os dados foram perdidos e a rede ficou inoperante.",
                mudanca: -40,
                proxima: "finalDerrota"
            }
        ]
    },

    // Final de sucesso
    finalSucesso: {
        titulo: "✅ Rede Protegida!",
        texto: "Parabéns! Você conseguiu defender a rede contra o ataque virtual. Suas decisões mostraram que você entende os princípios básicos de segurança digital: ficar atento, agir rápido e usar camadas de proteção como senhas fortes e autenticação em dois fatores.",
        tipo: "sucesso",
        opcoes: []
    },

    // Final de derrota
    finalDerrota: {
        titulo: "💀 GAME OVER",
        texto: "A rede foi comprometida. Dados sensíveis foram roubados e o sistema ficou fora do ar. Lembre-se: em segurança digital, ignorar alertas e não agir rapidamente pode custar caro. Na próxima, fique atento e use camadas de proteção!",
        tipo: "derrota",
        opcoes: []
    }
};

// Função que atualiza a barra de integridade visualmente
function atualizarBarra() {
    // Garante que o valor fique entre 0 e 100
    if (integridade < 0) integridade = 0;
    if (integridade > 100) integridade = 100;

    elementoBarra.style.width = integridade + "%";
    elementoValor.textContent = integridade + "%";

    // Muda a cor da barra conforme o nível de integridade
    if (integridade >= 70) {
        elementoBarra.style.backgroundColor = "#4ade80"; // verde
        elementoValor.style.color = "#4ade80";
    } else if (integridade >= 40) {
        elementoBarra.style.backgroundColor = "#facc15"; // amarelo
        elementoValor.style.color = "#facc15";
    } else {
        elementoBarra.style.backgroundColor = "#ef4444"; // vermelho
        elementoValor.style.color = "#ef4444";
    }
}

// Função que renderiza a cena atual na tela
function renderizarCena() {
    const cena = cenas[cenaAtual];

    // Define a classe do final (sucesso ou derrota) para mudar a cor do título
    let classeFinal = "";
    if (cena.tipo === "sucesso") classeFinal = "final-sucesso";
    if (cena.tipo === "derrota") classeFinal = "final-derrota";

    // Monta o HTML da cena
    let html = `<div class="${classeFinal}">`;
    html += `<h2>${cena.titulo}</h2>`;
    html += `<p>${cena.texto}</p>`;

    // Se há opções, mostra os botões
    if (cena.opcoes.length > 0) {
        html += `<div class="opcoes">`;
        cena.opcoes.forEach((opcao, indice) => {
            html += `<button class="botao-opcao" data-indice="${indice}">${opcao.texto}</button>`;
        });
        html += `</div>`;
    } else {
        // Se é um final, mostra o botão de reiniciar
        html += `<button class="botao-reiniciar" id="botao-reiniciar">🔄 Jogar Novamente</button>`;
    }

    html += `</div>`;
    elementoCena.innerHTML = html;

    // Adiciona os eventos de clique nos botões de opção
    const botoes = elementoCena.querySelectorAll(".botao-opcao");
    botoes.forEach(botao => {
        botao.addEventListener("click", () => {
            const indice = parseInt(botao.getAttribute("data-indice"));
            escolherOpcao(indice);
        });
    });

    // Evento do botão de reiniciar
    const botaoReiniciar = document.getElementById("botao-reiniciar");
    if (botaoReiniciar) {
        botaoReiniciar.addEventListener("click", reiniciarJogo);
    }
}

// Função chamada quando o jogador escolhe uma opção
function escolherOpcao(indice) {
    const cena = cenas[cenaAtual];
    const opcao = cena.opcoes[indice];

    // Aplica a mudança na integridade
    integridade += opcao.mudanca;
    atualizarBarra();

    // Avança para a próxima cena
    cenaAtual = opcao.proxima;

    // Mostra a mensagem de feedback antes de renderizar a próxima cena
    const proximaCena = cenas[cenaAtual];
    let classeFeedback = "mensagem-feedback";
    if (opcao.mudanca < 0) classeFeedback += " alerta";

    elementoCena.innerHTML = `
        <div>
            <h2>${proximaCena.titulo}</h2>
            <div class="${classeFeedback}">${opcao.mensagem}</div>
            <p>${proximaCena.texto}</p>
        </div>
    `;

    // Após 1,8 segundos, mostra a próxima cena com as opções
    setTimeout(() => {
        renderizarCena();
    }, 1800);
}

// Função que reinicia o jogo ao estado inicial
function reiniciarJogo() {
    integridade = 100;
    cenaAtual = "inicio";
    atualizarBarra();
    renderizarCena();
}

// Inicia o jogo ao carregar a página
atualizarBarra();
renderizarCena();