const fs = require('node:fs');
const path = require('node:path');

const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

function salvarMaquinas(maquinas) { // Criando função que vai receber o parâmetro 'maquinas'
    const jsonTexto = JSON.stringify(maquinas, null, 2);

    // Gravação das informações no disco
    fs.writeFileSync(CAMINHO_ARQUIVO, jsonTexto, 'utf-8');
    console.log("Base de dados atualizada no disco com sucesso.");
}

const dadosIniciais = [
    {"id": 1,"nome": "Torno mecanico","setor": "Usinagem","status": "manutencao"},
    {"id": 2,"nome": "Prensa hidraulica","setor": "Estamparia","status": "manutencao"},
    {"id": 3,"nome": "Braco robotico","setor": "Montagem","status": "manutencao"}
]
salvarMaquinas(dadosIniciais);

module.exports = {
    salvarMaquinas
}