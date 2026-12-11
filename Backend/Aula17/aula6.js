const fs = require('node:fs');
const path = require('node:path');

const lista = path.join(__dirname, 'maquinas.json');

// Trecho base para carregamento do array json ↓
function carregarDados() {
    if (!fs.existsSync(lista)) return []; // Caso não haja lista, é retornado um array vazio
    
    const texto = fs.readFileSync(lista, 'utf-8');

    if (!texto.trim()) return []; // trim 'corta' os espaços vazios, deixando as strings coladas
    
    return JSON.parse(texto); // retorna o texto em formato de objeto JavaScript que pode ser reutilizado no código
}

// Trecho de atualização
function salvarMaquinas(maquinas) {
    fs.writeFileSync(lista, JSON.stringify(maquinas, null, 2), 'utf-8');
}

// Trecho de atualização (update) ↓
function atualizarStatus(id, novoStatus) {
    const maquinas = carregarDados();

    const maquina = maquinas.find(function(m) {
        return m.id === id; // retorna a máquina que tiver o id igual ao que foi informado
    })

    if(!maquina) { // Aviso caso não haja uma máquina com o ID informado
        console.warn(`[AVISO] Maquina com ID ${id} nao foi encontrada`);
        return false;
    }

    const statusAnterior = maquina.status;
    maquina.status = novoStatus; // Faz a alteração na memória

    salvarMaquinas(maquinas);
    console.log(`[SUCESSO] Maquina ID ${id} alterada: ${statusAnterior} → ${novoStatus}`); // Informa o status antes e depois das alterações
    return true;
}

// Testes
console.log("=== Teste exercício 6: Atualizar Status");
atualizarStatus(2, "operacional") // Atualiza a máquina número 2
atualizarStatus(999, "operacional") // Teste com ID não existente

