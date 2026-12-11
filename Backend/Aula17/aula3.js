const dados = require("./aula1");

function gerarRelatorioStatus(maquinas) {
    console.log("=== RELATORIO DO SUPERVISOR ===");

    console.log(`Total de maquinas cadastradas: ${maquinas.length}`); // .length mostra o tamanho do array/lista

    // // Filtração por status
    const emManutencao = maquinas.filter(function(m) {
        return m.status === "manutencao"
    }); // filter serve para agrupar itens com características em comum do array
    console.log(`Maquinas em manutencao: ${emManutencao.length}`);

    emManutencao.forEach(function(m) {
        return console.log(` - ID: ${m.id} : ${m.nome}`)
    });

    // Filtração por setor
    const setorUsinagem = maquinas.filter(function(m) {
        return m.setor === "Usinagem";
    });
    console.log(`Maquinas no setor de Usinagem: ${setorUsinagem.length}`);
}

const dadosLidos = dados.carregarDados(); // variável que armazena os dados de maquinas.json
const relatorio = gerarRelatorioStatus(dadosLidos); // variável que armazena a função gerarRelatorioStatus com parâmetro dadosLidos
console.log(relatorio);