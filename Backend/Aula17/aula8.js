const fs = require('node:fs');
const path = require('node:path');

const lista = path.join(__dirname, 'maquinas.json');

function carregarDados() {
    if (!fs.existsSync(lista)) return [];
    
    const texto = fs.readFileSync(lista, 'utf-8');

    if (!texto.trim()) return [];
    
    return JSON.parse(texto);
}

function salvarMaquinas(maquinas) {
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8');
}

// Script para exclusão de registros
function removerMaquina(id) {
    const maquinas = carregarDados(); // Variável que armazena os dados de maquinas.json como objeto através da função carregarDados()
    const indice = maquinas.findIndex(function (m) { // A variável indice vai receber o valor do index do objeto que tiver o id igual ao id inserido como parâmetro
        return m.id === id;
    })

    if (indice === -1) {
        console.warn(`[AVISO] Nenhuma maquina encontrada com o ID ${id}`);
        return false;
    }

    // Remove 1 item a partir do índice encontrado
    const [maquinaRemovido] = maquinas.splice(indice, 1); // splice(indice -> indice do array, 1 -> quantos vai excluir)

    salvarMaquinas(maquinas);
    console.log(`[SUCESSO] Maquina '${maquinaRemovido.nome}' (id: ${maquinaRemovido.id}) foi excluida`);    return true;
}

// Teste
console.log("Teste - Remover Maquina");
removerMaquina(5); // Remove a máquina com id 5
removerMaquina(999); // Tenta remover 