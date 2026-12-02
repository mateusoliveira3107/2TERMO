const botaoEnviar = document.getElementById('botaocadastro');

const inputs = [
    document.getElementById('funcionario'),
    document.getElementById('medico'),
    document.getElementById('descricao'),
    document.getElementById('situacao'),
    document.getElementById('simounao1'),
    document.getElementById('simounao2'), /* Não puis data 1 e data2 de atendimentos.html pois são validadas separadamente */
    document.getElementById('simounao3'),
    document.getElementById('simounao4'),
    document.getElementById('simounao5'),
    document.getElementById('simounao6'),
    document.getElementById('simounao7'),
    document.getElementById('simounao8'),
    document.getElementById('simounao9'),
    document.getElementById('simounao10'),
    document.getElementById('simounao11'),
    document.getElementById('simounao12'),
    document.getElementById('simounao13'),
    document.getElementById('simounao14')
];

const data1 = document.getElementById('data1');
const situacao = document.getElementById('situacao');
const funcionario = document.getElementById('funcionario');
const medico = document.getElementById('medico');

botaoEnviar.addEventListener("click", function() {
    let temCampoVazio = false;

    for (let input of inputs) {
        if (input.value === "") {
            temCampoVazio = true;
            break;
        }
    }

    if (temCampoVazio === true) {
        alert("Preencha todos os campos");
    } else if (situacao.value === "Em andamento" && data1.value === "") {
        alert("Informe a data de início");
    } else if (situacao.value === "Não iniciado" && data1.value !== "") {
        alert("Um atendimento não iniciado não pode ter data de início");
    } else {
        for (let input of inputs) {
            if (input.tagName === 'INPUT') {
                input.value = "";
                funcionario.value = "";
                medico.value = "";
            } /* Fiz isso para apagar só os inputs, e não os selects*/
            else {
                input.value = "Não"
            }
        }
        
        situacao.value = 'Não iniciado'
        data1.value = "";
        alert("Atendimento Cadastrado");
    }
});

// parte da finalização de atendimento
const botaoFinalizar = document.getElementById('botaofinalizar');
const qualAtendimento = document.getElementById('qualAtendimento');
const resultadoFinal = document.getElementById('resultadofinal');
const data2 = document.getElementById('data2');

botaoFinalizar.addEventListener("click", function() {
    if (qualAtendimento.value === "" || resultadoFinal.value === "" || data2.value === "") {
        alert("Preencha todos os campos");
    } else {
        data2.value = "";
        qualAtendimento.value = "";
        alert("Atendimento Finalizado");
    }
});