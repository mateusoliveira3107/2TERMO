const botaoEnviar = document.getElementById('botaocadastro');
const inputs = [
    document.getElementById('nomeEmpresa'),
    document.getElementById('razaoSocial'),
    document.getElementById('cnpj'),
    document.getElementById('situacao'),
    document.getElementById('telefone')
]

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
        alert("Empresa Cadastrada");
    } else {
        alert("Preencha todos os campos");
    };
});