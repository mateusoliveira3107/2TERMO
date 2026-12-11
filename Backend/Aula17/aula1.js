const fs = require('node:fs'); // biblioteca de ler, e escrever arquivo
const path = require('node:path'); // biblioteca de ler caminhos

const CAMINHO_ARQUIVO = path.join(__dirname, 'maquinas.json');

function carregarDados() {
    try {
        if (!fs.existsSync(CAMINHO_ARQUIVO)) { // função é executada caso o caminho_arquivo NÃO exista
            console.warn("aviso: 'maquinas.json' não encontrado. Iniciando lista vazia.");
            return []; // Retorna um array vazio
        }
        const texto = fs.readFileSync(CAMINHO_ARQUIVO, 'utf-8'); // utf-8 é o modo padrão português brasileiro

        // se não tiver texto ela retorna um array vazio
        if (!texto.trim()) { // trim percebe se tem algum espaço e 'corta' eles
            return [];
        }
        
        return JSON.parse(texto);
    } catch (erro) { // catch é a captura do erro, se houver algum erro no sistema, ao invés de quebrar o código, ele vai para o código do catch
        console.error("Erro critico ao carregar dados: ", erro.message);
        return [];
    }
}

const dados = carregarDados(); // variável armazena os dados do maquinas.json como objeto através da função carregarDados que criamos
console.log(`Maquinas carregadas com sucesso: ${dados.length}`);

module.exports = { // module.exports exporta as funções que quisermos do arquivo. No caso estou importando a função 'carregarDados' para ser utilizada em outros arquivos
    carregarDados
}