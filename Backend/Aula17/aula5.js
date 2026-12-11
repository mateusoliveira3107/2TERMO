const carregar = require('./aula1'); // importando as funções da aula1 para poder utilizar o 'carregarDados'
const path = require('node:path')
const fs = require('node:fs');

const caminho_arquivo = path.join(__dirname, 'maquinas.json');

function salvarMaquinas(maquinas) {
    const jsonTexto = JSON.stringify(maquinas, null, 2);

    fs.writeFileSync(caminho_arquivo, jsonTexto, 'utf-8');
    console.log("Base de dados atualizada no disco com sucesso.");
}

function adicionarMaquinaComValidacao(novaMaquina) {
    const maquinas = carregar.carregarDados();

    // Verificar se existe o mesmo ID:
    const idJaExiste = maquinas.some(function(m) {
        return m.id === novaMaquina.id
    });

    if (idJaExiste) {
        console.error(`[Erro] Operacao cancelada: Ja existe uma maquina com o ID ${novaMaquina.id}.`);
        return false;
    }

    maquinas.push(novaMaquina);
    salvarMaquinas(maquinas);
    console.log(`[SUCESSO] Maquina ${novaMaquina.nome} adicionada com sucesso!`);
    return true;
}

adicionarMaquinaComValidacao(
    {"id": 1, "nome": "Torno", "setor": "Corte", "status": "operacional"}
); // Deve dar erro
adicionarMaquinaComValidacao(
    {"id": 4, "nome": "Torno", "setor": "ferramentaria", "status": "operacional"}
); // Deve salvar
