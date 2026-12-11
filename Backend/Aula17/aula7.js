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

// Ativar a trava de segurança do ID
function atualizarMaquina(id, dadosAtualizados) {
    const maquinas = carregarDados();
    const indice = maquinas.findIndex(function(m) {
        return m.id === id; 
    })

    if (indice === -1) { // Isso valida se o índice recebido pelo findIndex é válido, se não, esse condição é atendida e o código retorna falso
        console.warn(`[AVISO] Maquina com ID ${id} nao foi encontrada.`);
        return false;
    }
    // Trava
    if (id in dadosAtualizados && dadosAtualizados.id !== id) { // Se o id estiver nos dadosAtualizados e o id dos dadosAtualizados for diferente do id informado
        console.warn("[SEGURANCA] Tentativa de alterar o ID bloqueda. O ID original foi mantido.");
        delete dadosAtualizados.id;
    }
    // Mesclar dados atualizados com antigos
    maquinas[indice] = {
        ...maquinas[indice],
        ...dadosAtualizados
    }

    salvarMaquinas(maquinas);
    console.log(`[SUCESSO] Maquina ID ${id} atualizada com sucesso`),
    maquinas[indice];
    return true;
}

console.log("Teste de atualizacao seguro");
atualizarMaquina(3, {
    setor: "Estampagem Pesada",
    status: "manutencao",
    id: 888
});
