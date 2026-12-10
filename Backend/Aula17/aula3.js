const dados = require("./aula1");

function gerarRelatorioStatus(maquinas) {
    console.log("=== RELATORIO DO SUPERVISOR ===");

    console.log(`Total de maquinas cadastradas: ${maquinas.length}`);

    // // Filtração por status
    const emManutencao = maquinas.filter((m) => m.status === "manutencao"); // filter serve para agrupar itens com características em comum do array
    console.log(`Maquinas em manutencao: ${emManutencao.length}`);

    emManutencao.forEach((m) => console.log(` - ID: ${m.id} : ${m.nome}`));

    // Filtração por setor
    const setorUsinagem = maquinas.filter((m) => {
        m.setor === "Usinagem";
    });
    console.log(`Maquinas no setor de Usinagem: ${setorUsinagem.length}`);
}

const dadosLidos = dados.carregarDados();
const relatorio = gerarRelatorioStatus(dadosLidos);
console.log(relatorio);