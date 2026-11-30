const botaoEnviar = document.getElementById('botaocadastro');
const inputs = [
    document.getElementById('funcionario'),
    document.getElementById('medico'),
    document.getElementById('descricao'),
    document.getElementById('simounao1'),
    document.getElementById('data1'),
    document.getElementById('simounao2'), /* Não puis data2 de atendimentos.html porque não é obrigatório */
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
]

const data1 = document.getElementById('data1');
const data2 = document.getElementById("data2");

botaoEnviar.addEventListener("click", function() {
    let temCampoVazio = false;

    if (data2.value !=="" && data1.value >= data2.value) {
        alert("Informe uma data válida");
    } else {
        for (let input of inputs) {
            if (input.value === "") {
                temCampoVazio = true;
                break;
            }
        }

        if (temCampoVazio === false) {
            for (let input of inputs) {
                if (input.tagName === "INPUT") { /* Fiz isso para apagar só os inputs, e não os selects*/
                    input.value = "";
                }
            }
            data2.value = "";
            alert("Atendimento Cadastrado");
        } else {
            alert("Preencha todos os campos");
        }
    }
});