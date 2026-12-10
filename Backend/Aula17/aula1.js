const fs = require('node:fs'); // biblioteca de ler, e escrever arquivo
const path = require('node:path'); // biblioteca de ler caminhos

const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

function carregarDados() {
    try {
        if (!fs.existsSync(CAMINHO_ARQUIVO)) { // função é executada caso o caminho_arquivo NÃO exista
            console.warn("aviso: 'maquinas.json' não encontrado. Iniciando lista vazia.");
            return [];
        }
        const texto = fs.readFileSync(CAMINHO_ARQUIVO, 'utf-8');

        // se não tiver texto ela retorna um array vazio
        if (!texto.trim()) { // trim percebe se tem algum espaço e 'corta' eles
            return [];
        }
        
        return JSON.parse(texto);
    } catch (erro) {
        console.error("Erro critico ao carregar dados: ", erro.message);
        return [];
    }
}

const dados = carregarDados();
console.log(`Maquinas carregadas com sucesso: ${dados.length}`);

module.exports = {
    carregarDados
}