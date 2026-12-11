const carregar = require('./aula1');
const fs = require('fs');

function salvarMaquinas(maquinas) {
    const jsonTexto = JSON.stringify(maquinas, null, 2);

    fs.writeFileSync('maquinas.json', jsonTexto, 'utf-8');
    console.log("Base de dados atualizada no disco com sucesso.");
}

function adicionarMaquinaComValidacao(novaMaquina) {
    const maquinas = carregar.carregarDados();

    // Verificar se existe o mesmo ID:
    const idJaExiste = maquinas.some((m) => m.id === novaMaquina.id);

    if (idJaExiste) {
        console.error(`[Erro] Operacao cancelada: Ja existe uma maquina com o ID ${novaMaquina.id}.`);
        return false;
    }

    maquinas.push(novaMaquina);
    salvarMaquinas(maquinas);
    console.log(`[SUCESSO] Maquina ${novaMaquina.nome} adicionada com sucesso!`);
}

adicionarMaquinaComValidacao(
    {"id": 1, "nome": "Torno", "setor": "Corte", "status": "operacional"}
); // Deve dar erro
adicionarMaquinaComValidacao(
    {"id": 7, "nome": "Torno", "setor": "ferramentaria", "status": "operacional"}
); // Deve salvar
