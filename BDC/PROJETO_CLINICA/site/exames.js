const botaoEnviar = document.getElementById('botaocadastro');
const inputs = [
    document.getElementById('nomeExame'),
    document.getElementById('tipoExame'),
    document.getElementById('valor')
]

botaoEnviar.addEventListener("click", function() {
    let temCampoVazio = false;

    for (let input of inputs) {
        if (input.value === "") {
            temCampoVazio = true;
            break;
        };
    };

    if (temCampoVazio === false) {
        for (let input of inputs) {
            if (input.tagName === "INPUT") { /* Fiz isso para apagar só os inputs, e não os selects*/
                input.value = "";
            };
        };
        alert("Exame Cadastrado");
    } else {
        alert("Preencha todos os campos");
    };
});