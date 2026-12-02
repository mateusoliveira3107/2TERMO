const botaoEnviar = document.getElementById('botaocadastro');
const inputs = [
    document.getElementById('nomeEmpresa'),
    document.getElementById('razaoSocial'),
    document.getElementById('cnpj'),
    document.getElementById('telefone')
]
const situacao = document.getElementById('situacao');

botaoEnviar.addEventListener("click", function() {
    let temCampoVazio = false;

    for (let input of inputs) {
        if (input.value === "") {
            temCampoVazio = true;
            break;
        };
    }
    if (situacao.value === ""){
        temCampoVazio = true;
    }

    if (temCampoVazio === false) {
        for (let input of inputs) {
            input.value = ""
        };
        situacao.value = 'Ativa'
        alert("Empresa Cadastrada");
    } else {
        alert("Preencha todos os campos");
    };
});


// peguei a mesma lógica do javascript de medicos para desativar e ativar
const situacoes = document.querySelectorAll('.situacoEmpresa');
const botoes = document.querySelectorAll('.botaoAtiva');

for (let i = 0; i < botoes.length; i++) {
    if (situacoes[i].textContent === "Inativa") {
        botoes[i].style.backgroundColor = "#0c9169";
    }

    botoes[i].addEventListener("click", function() {
        if (situacoes[i].textContent === "Ativa") {
            situacoes[i].textContent = "Inativa";
            botoes[i].textContent = "Ativar";
            botoes[i].style.backgroundColor = "#0c9169";
            alert("Empresa Desativada!");
        } else {
            situacoes[i].textContent = "Ativa";
            botoes[i].textContent = "Desativar";
            botoes[i].style.backgroundColor = "rgb(185, 4, 4)";
            alert("Empresa Ativada!");
        }
    });
}