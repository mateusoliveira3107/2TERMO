const botaoEnviar = document.getElementById('botaofuncionario');
const inputs = [
    document.getElementById('nomeFuncionario'),
    document.getElementById('cpf'),
    document.getElementById('telefone'),
    document.getElementById('empresa'),
    document.getElementById('cargo')
]
const dataadmissao = document.getElementById('dataAdmissao');

botaoEnviar.addEventListener("click", function() {
    let temCampoVazio = false;

    for (let input of inputs) {
        if (input.value === "") {
            temCampoVazio = true;
            break;
        }
    }

    if (temCampoVazio === false) {
        for (let input of inputs) {
            input.value = ""
        };
        dataadmissao.value = "";
        alert("Funcionario Cadastrada");
    } else {
        alert("Preencha todos os campos");
    };
});