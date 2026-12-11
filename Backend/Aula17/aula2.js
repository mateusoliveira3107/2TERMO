const buscar = require('./aula1')

function buscarPorId(maquinas, id) { // Criando função para receber parâmetros maquinas (array) e id (int)
    const encontrada = maquinas.find(function(m) {
        return m.id === id
    }); // arrow function (método simplificado de função) - vai retornar a maquina que tiver id igual ao id inserido como parâmetro
    return encontrada ?? null; // ?? é 'ou', se não tiver nada em 'encontrada' será retornado 'null'
} // retorna a máquina do array maquinas que tem o id buscado na função

const lista = buscar.carregarDados(); // variável para carregar a função que criamos no outro arquivo

const busca1 = buscarPorId(lista, 2); // Busca por id válido
console.log(`Busca ID 2: ${busca1 ? busca1.nome : "Maquina nao encontrada."}`);

const busca2 = buscarPorId(lista, 99); // Busca por id inválido (retorna "máquina nao encontrada")
console.log(`Busca ID 99: ${busca2 ? busca2.nome : "Maquina nao encontrada."}`);
