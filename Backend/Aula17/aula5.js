const carregar = require('./aula1');
const salvar = require('./aula4');

function adicionarMaquinaComValidacao(novaMaquina) {
    const maquinas = carregar.carregarDados();

    // Verificar se existe o mesmo ID:
    const idJaExiste = maquinas.some((m) => m.id === novaMaquina.id);

    if (idJaExiste) {
        console.error(`[Erro] Operacao cancelada: Ja existe uma maquina com o ID ${novaMaquina.id}.`);
    }

    maquinas.push(novaMaquina)
    salvar.salvarMaquinas(maquinas);
    console.log(`[SUCESSO] Maquina ${novaMaquina.nome} adicionada com sucesso!`);
    return true;
}

adicionarMaquinaComValidacao(
    {"id": 4,"nome": "Serra","setor": "Montagem","status": "manutencao"}
);
adicionarMaquinaComValidacao(
    {"id": 5,"nome": "Guilhotina","setor": "Corte","status": "operacional"}
); // Deve salvar