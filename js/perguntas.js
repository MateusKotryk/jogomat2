export const perguntas = [
    {
        caminho: "inicio",
        enunciado: "Uma luz vermelha pisca no painel da rede. Gabriela e Mateus encontram uma conta acessada fora do horário. Como você inicia a investigação?",
        alternativas: [
            {
                texto: "Revisar os registros recentes de acesso",
                afirmacao: ["Você começa pelos registros e encontra sinais de uma atividade que não reconhece."],
                tipo: "entrada",
                proxima: 1
            },
            {
                texto: "Conter a conta suspeita e verificar os alertas",
                afirmacao: ["Você limita o acesso suspeito e confirma que outros alertas precisam de atenção."],
                tipo: "entrada",
                proxima: 2
            }
        ]
    },
    {
        caminho: "A",
        enunciado: "Os registros mostram acessos desconhecidos em diferentes horários. Você já tem uma lista organizada de eventos. Qual é o próximo passo?",
        alternativas: [
            {
                texto: "Comparar horários e identificar o primeiro acesso",
                afirmacao: ["Ao comparar os horários, você identifica o primeiro acesso irregular e preserva os registros como evidência."],
                tipo: "avancar",
                proxima: 3
            },
            {
                texto: "Usar o relatório automático já preparado para a análise completa",
                afirmacao: ["O relatório automático já reúne os horários e as contas envolvidas; você o usa para ir direto à avaliação de impacto."],
                tipo: "salto",
                proxima: 4
            },
            {
                texto: "Abandonar a análise e trocar para o outro procedimento",
                afirmacao: ["Você tenta mudar o procedimento antes de concluir a análise."],
                tipo: "trocar",
                proxima: 2,
                disponivel: false
            }
        ]
    },
    {
        caminho: "B",
        enunciado: "Você conteve a conta suspeita. O painel mostra tentativas repetidas vindas de uma origem desconhecida. Como prossegue?",
        alternativas: [
            {
                texto: "Aplicar um limite de tentativas e observar os alertas",
                afirmacao: ["Você limita as tentativas e percebe que a atividade suspeita continua buscando outros acessos."],
                tipo: "avancar",
                proxima: 7
            },
            {
                texto: "Consultar o painel consolidado de alertas",
                afirmacao: ["O painel consolidado já cruza tentativas, horários e contas; você o usa para avaliar o alcance do incidente."],
                tipo: "salto",
                proxima: 8
            },
            {
                texto: "Deixar a contenção e voltar à revisão dos registros",
                afirmacao: ["Você tenta trocar o procedimento de contenção por uma análise diferente."],
                tipo: "trocar",
                proxima: 1,
                disponivel: false
            }
        ]
    },
    {
        caminho: "A",
        enunciado: "O primeiro acesso irregular foi identificado. Uma conta administrativa aparece entre os registros. O que você verifica?",
        alternativas: [
            {
                texto: "Revisar quais permissões essa conta utilizou",
                afirmacao: ["Você confirma que a conta administrativa tentou acessar recursos fora de sua rotina."],
                tipo: "avancar",
                proxima: 4
            },
            {
                texto: "Usar o mapa de impacto já preparado para priorizar as contas",
                afirmacao: ["O mapa de impacto já está pronto e lista as contas afetadas; você o usa para priorizar a recuperação."],
                tipo: "salto",
                proxima: 1
            },
            {
                texto: "Ignorar o acesso administrativo",
                afirmacao: ["Você deixa uma atividade administrativa suspeita sem investigação."],
                tipo: "gameover",
                disponivel: false
            }
        ]
    },
    {
        caminho: "A",
        enunciado: "A conta administrativa acessou um serviço fora de seu escopo. Como você mede o impacto antes de agir?",
        alternativas: [
            {
                texto: "Verificar serviços e dados consultados",
                afirmacao: ["Você identifica quais serviços foram consultados e mantém os sistemas não afetados em funcionamento."],
                tipo: "avancar",
                proxima: 5
            },
            {
                texto: "Aplicar a lista de verificação de impacto existente",
                afirmacao: ["A lista de verificação já contempla os serviços e dados críticos; você a aplica e segue à recuperação."],
                tipo: "salto",
                proxima: 6
            },
            {
                texto: "Transferir a investigação para o procedimento de alertas",
                afirmacao: ["Você tenta mudar de procedimento antes de completar a avaliação de impacto."],
                tipo: "trocar",
                proxima: 8,
                disponivel: false
            }
        ]
    },
    {
        caminho: "A",
        enunciado: "O levantamento confirma quais serviços foram afetados. Como você recupera o acesso com segurança?",
        alternativas: [
            {
                texto: "Revogar sessões e redefinir as credenciais afetadas",
                afirmacao: ["Você encerra as sessões suspeitas e redefine apenas as credenciais afetadas."],
                tipo: "avancar",
                proxima: 6
            },
            {
                texto: "Restaurar a configuração segura já validada",
                afirmacao: ["A configuração segura já foi validada em uma cópia de recuperação; você a aplica sem repetir a verificação preliminar."],
                tipo: "salto",
                proxima: 3
            },
            {
                texto: "Apagar os registros para encerrar o incidente",
                afirmacao: ["Você tenta apagar os registros, mas a opção está indisponível para preservar as evidências."],
                tipo: "gameover",
                disponivel: false
            }
        ]
    },
    {
        caminho: "A",
        enunciado: "Os acessos foram revogados e as credenciais redefinidas. Como evitar que o mesmo tipo de incidente se repita?",
        alternativas: [
            {
                texto: "Ativar autenticação em duas etapas e revisar permissões",
                afirmacao: ["Você ativa autenticação em duas etapas e agenda uma revisão periódica de permissões."],
                tipo: "avancar",
                proxima: 11
            },
            {
                texto: "Aplicar o plano de continuidade de segurança",
                afirmacao: ["O plano de continuidade já prevê autenticação reforçada e revisão de permissões; você o coloca em prática."],
                tipo: "salto",
                proxima: 5
            },
            {
                texto: "Mudar para o procedimento de alertas",
                afirmacao: ["Você tenta transferir a investigação para outro procedimento já em andamento."],
                tipo: "trocar",
                proxima: 10,
                disponivel: false
            }
        ]
    },
    {
        caminho: "B",
        enunciado: "O limite de tentativas reduziu os alertas. Agora é preciso confirmar se alguma conta foi comprometida.",
        alternativas: [
            {
                texto: "Comparar os alertas com os acessos legítimos",
                afirmacao: ["Você compara alertas e acessos legítimos para separar tentativas bloqueadas de sessões reais."],
                tipo: "avancar",
                proxima: 8
            },
            {
                texto: "Usar o painel consolidado já preparado",
                afirmacao: ["O painel consolidado já cruza tentativas com sessões válidas; você o consulta para avaliar o alcance."],
                tipo: "salto",
                proxima: 2
            },
            {
                texto: "Desativar os alertas para reduzir notificações",
                afirmacao: ["Você considera desativar alertas importantes, mas essa ação permanece bloqueada."],
                tipo: "gameover",
                disponivel: false
            }
        ]
    },
    {
        caminho: "B",
        enunciado: "Os acessos legítimos foram separados das tentativas bloqueadas. Como verificar o que foi exposto?",
        alternativas: [
            {
                texto: "Auditar os recursos acessados pelas sessões suspeitas",
                afirmacao: ["Você audita as sessões suspeitas e identifica quais recursos exigem proteção adicional."],
                tipo: "avancar",
                proxima: 9
            },
            {
                texto: "Usar o inventário de recursos críticos pronto para consulta",
                afirmacao: ["O inventário já classifica os recursos por criticidade; você o usa para priorizar a proteção sem repetir a triagem."],
                tipo: "salto",
                proxima: 10
            },
            {
                texto: "Trocar para a análise dos registros de acesso",
                afirmacao: ["Você tenta trocar para uma análise que já está sendo conduzida no outro procedimento."],
                tipo: "trocar",
                proxima: 4,
                disponivel: false
            }
        ]
    },
    {
        caminho: "B",
        enunciado: "A auditoria indica que dados internos foram consultados. Como você reduz o risco e comunica a equipe?",
        alternativas: [
            {
                texto: "Restringir o acesso e informar os responsáveis",
                afirmacao: ["Você restringe os recursos afetados e informa os responsáveis para que a resposta seja coordenada."],
                tipo: "avancar",
                proxima: 10
            },
            {
                texto: "Aplicar o protocolo de comunicação já revisado",
                afirmacao: ["O protocolo de comunicação já identifica os responsáveis e os avisos necessários; você o aplica e prepara a recuperação."],
                tipo: "salto",
                proxima: 7
            },
            {
                texto: "Ignorar o acesso de dados suspeito",
                afirmacao: ["Você considera ignorar o acesso suspeito, mas essa opção está bloqueada."],
                tipo: "gameover",
                disponivel: false
            }
        ]
    },
    {
        caminho: "B",
        enunciado: "Os acessos foram restringidos e os responsáveis avisados. Como fortalecer a rede para o próximo incidente?",
        alternativas: [
            {
                texto: "Ativar autenticação reforçada e acompanhar novos alertas",
                afirmacao: ["Você reforça a autenticação e mantém o acompanhamento dos alertas para detectar novas tentativas."],
                tipo: "avancar",
                proxima: 12
            },
            {
                texto: "Retomar a auditoria das sessões",
                afirmacao: ["Você retorna à auditoria para revisar os acessos e confirmar que os recursos seguem protegidos."],
                tipo: "salto",
                proxima: 9
            },
            {
                texto: "Desligar a rede sem plano de recuperação",
                afirmacao: ["Você considera interromper toda a rede sem um plano, mas essa opção está bloqueada."],
                tipo: "gameover",
                disponivel: false
            }
        ]
    },
    {
        caminho: "A",
        pausa: true,
        enunciado: "Etapa A concluída: os acessos foram investigados, as contas afetadas protegidas e as permissões revisadas. O próximo desafio virá depois.",
        alternativas: []
    },
    {
        caminho: "B",
        pausa: true,
        enunciado: "Etapa B concluída: as tentativas foram contidas, os recursos auditados e os responsáveis informados. O próximo desafio virá depois.",
        alternativas: []
    }
];
