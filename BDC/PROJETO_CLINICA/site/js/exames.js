const botaoEnviar = document.getElementById('botaoexame');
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

    const valor = document.getElementById('valor');
    const valorEmNumero = Number(valor.value);

    if (temCampoVazio === false) {
        if (valorEmNumero < 0) {
            alert("Insira um valor positivo")
            return
        }
        
        for (let input of inputs) {
            input.value = "";
        };
        alert("Exame Cadastrado");
    } else {
        alert("Preencha todos os campos");
        return
    };
});