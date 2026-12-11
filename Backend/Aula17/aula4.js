const fs = require('node:fs');
const path = require('node:path');

const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json'); // variável que armazena o caminho do arquivo maquinas.json

function salvarMaquinas(maquinas) { // Criando função que vai receber o parâmetro 'maquinas'
    const jsonTexto = JSON.stringify(maquinas, null, 2); // stringify transforma o array que está como objeto JavaScript em string/texto

    // Gravação das informações no disco
    fs.writeFileSync(CAMINHO_ARQUIVO, jsonTexto, 'utf-8'); // writeFileSync escreve um conteúdo de texto em um arquivo, não aceita objeto, por isso transformamos os objetos em string
    console.log("Base de dados atualizada no disco com sucesso.");
}

const dadosIniciais = [ // Variáveis testes
    {"id": 1,"nome": "Torno mecanico","setor": "Usinagem","status": "manutencao"},
    {"id": 2,"nome": "Prensa hidraulica","setor": "Estamparia","status": "manutencao"},
    {"id": 3,"nome": "Braco robotico","setor": "Montagem","status": "manutencao"}
]
salvarMaquinas(dadosIniciais); // Utilizando a função criada que grava os dados em maquinas.json

module.exports = {
    salvarMaquinas
}