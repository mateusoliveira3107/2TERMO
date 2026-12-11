const carregar = require('./aula1'); // importando as funções da aula1 para poder utilizar o 'carregarDados'
const path = require('node:path')
const fs = require('node:fs');

const caminho_arquivo = path.join(__dirname, 'maquinas.json');

function salvarMaquinas(maquinas) { // criando função de receber um array de maquinas, transformar em string formatada e escrever no arquivo maquinas.json, que foi definido anteriormente em 'caminho_arquivo'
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

    if (idJaExiste) { // Caso o ID inserido já exista
        console.error(`[Erro] Operacao cancelada: Ja existe uma maquina com o ID ${novaMaquina.id}.`);
        return false;
    }

    maquinas.push(novaMaquina); // Caso passe pelas verificações, a maquina é inserida no array maquinas, e as novas máquinas são salvas no arquivo maquinas.json pela função salvarMaquinas
    salvarMaquinas(maquinas);
    console.log(`[SUCESSO] Maquina ${novaMaquina.nome} adicionada com sucesso!`);
    return true;
}

adicionarMaquinaComValidacao(
    {"id": 4, "nome": "Torno", "setor": "ferramentaria", "status": "operacional"}
); // Teste que deve dar erro
adicionarMaquinaComValidacao(
    {"id": 1, "nome": "Guilhotina", "setor": "Corte", "status": "operacional"}
); // Teste que deve salvar
