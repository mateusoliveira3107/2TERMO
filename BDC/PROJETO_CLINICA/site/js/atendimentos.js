const botaoEnviar = document.getElementById('botaoenvio');

const inputs = [
    document.getElementById('funcionario'),
    document.getElementById('medico'),
    document.getElementById('descricao'),
    document.getElementById('situacao'),
    document.getElementById('simounao1'),
    document.getElementById('simounao2'), /* Não coloquei data 1 e data2 de atendimentos.html pois são validadas separadamente */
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
            if (input.type === 'checkbox') { /* foi necessario colocar esse checkbox pois o checkbox não fica vazio ao colocar value = "" */
                input.checked = false;
            } /* Fiz isso para apagar só os inputs, e não os selects*/
            else {
                input.value = ""
            }
        }
        
        situacao.value = 'Não iniciado'
        data1.value = "";
        alert("Atendimento Cadastrado");
    }
});

// Parte da finalização de atendimento
const botaoFinalizar = document.getElementById('botaofinalizar');
const qualAtendimento = document.getElementById('qualAtendimento');
const resultadoFinal = document.getElementById('resultadofinal');
const datafinalizaratendimento = document.getElementById('datafinalizaratendimento');

botaoFinalizar.addEventListener("click", function() {
    if (qualAtendimento.value === "" || resultadoFinal.value === "") {
        alert("Selecione um atendimento");
    } else if (datafinalizaratendimento.value === "") {
        alert("Informe uma data de término");
    } else {
        datafinalizaratendimento.value = "";
        qualAtendimento.value = "";
        resultadoFinal.value = ""
        alert("Atendimento Finalizado");
    }
});

// Parte do início de um atendimento
const botaoIniciar = document.getElementById('botaoiniciar');
const inputiniciar = document.getElementById('atendimentoConcluir');
const datainicioatendimento = document.getElementById('datainiciaratendimento');

botaoIniciar.addEventListener("click", function() {
    if (inputiniciar.value === "") {
        alert("Selecione um atendimento");
    } else if (datainicioatendimento.value === "") {
        alert("Informe uma data de início");
    }
    else {
        inputiniciar.value = "";
        datainicioatendimento.value = "";
        alert("Atendimento Iniciado");
    };
});


// Parte de cancelar atendimento
const botaocancelar = document.getElementById("botaocancelar");
const inputcancelar = document.getElementById("atendimentoCancelar");

botaocancelar.addEventListener("click", function() {
    if (inputcancelar.value === "") {
        alert("Selecione um atendimento");
    } else {
        inputcancelar.value = "";
        alert("Atendimento Cancelado")
    }
})