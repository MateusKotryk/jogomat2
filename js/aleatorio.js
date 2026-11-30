export function aleatorio(lista) {
    if (!Array.isArray(lista) || lista.length === 0) {
        throw new TypeError("aleatorio espera um array não vazio.");
    }

    return lista[Math.floor(Math.random() * lista.length)];
}

export const nome = "Gabriela Govaski de Nascimento e Mateus Henrique Kotryk de Souza";
