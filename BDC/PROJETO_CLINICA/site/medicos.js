const botaoEnviar = document.getElementById('botaocadastro');
const inputs = [
    document.getElementById('nomeMedico'),
    document.getElementById('cpf'),
    document.getElementById('crm'),
    document.getElementById('telefone')
]

botaoEnviar.addEventListener("click", function() {
    let temCampoVazio = false;

    for (let input of inputs) {
        if (input.value === "") {
            temCampoVazio = true;
            break;
        };
    }

    if (temCampoVazio === false) {
        for (let input of inputs) {
            input.value = ""
        };
        alert("Médico Cadastrado");
    } else {
        alert("Preencha todos os campos");
    };
});

const situacoes = document.querySelectorAll('.situacaoMedico');
const botoes = document.querySelectorAll('.botaoAtiva');

for (let i = 0; i < botoes.length; i++) {
    if (situacoes[i].textContent === "Inativo") {
        botoes[i].style.backgroundColor = "#0c9169";
    }

    botoes[i].addEventListener("click", function() {
        if (situacoes[i].textContent === "Ativo") {
            situacoes[i].textContent = "Inativo";
            botoes[i].textContent = "Ativar";
            botoes[i].style.backgroundColor = "#0c9169"; // estou deixando os botões verdes se o médico estiver ativo
            alert("Médico Desativado!");
        } else {
            situacoes[i].textContent = "Ativo";
            botoes[i].textContent = "Desativar";
            botoes[i].style.backgroundColor = "rgb(185, 4, 4)";
            alert("Médico Ativado!");
        }
    });
}