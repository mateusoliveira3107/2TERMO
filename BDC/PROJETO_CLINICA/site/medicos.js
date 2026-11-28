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
        }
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

const cardsMedicos = document.querySelectorAll('.cardMedico');

for (let card of cardsMedicos) {
    const medicoAtivo = card.querySelector('.situacaoMedico');
    const botaoAtivarDesativar = card.querySelector('.botaoAtiva');

    if (medicoAtivo.textContent === "Inativo") { // to deixando os botões verdes se o médico estiver ativo
        botaoAtivarDesativar.style.backgroundColor = "#0c9169";
    }
    botaoAtivarDesativar.addEventListener("click", function() {
        if (medicoAtivo.textContent === "Ativo") {
            medicoAtivo.textContent = "Inativo";
            botaoAtivarDesativar.textContent = "Ativar";
            botaoAtivarDesativar.style.backgroundColor = "#0c9169";
        } else if (medicoAtivo.textContent === "Inativo") {
            medicoAtivo.textContent = "Ativo";
            botaoAtivarDesativar.textContent = "Desativar";
            botaoAtivarDesativar.style.backgroundColor = "rgb(185, 4, 4)";
        } else {
            alert("Valor Inválido");
        };
        atualizarIndicadores();
    });
};

function atualizarIndicadores() {
    let ativos = 0;
    let inativos = 0;

    for (let card of cardsMedicos) {
        const situacao = card.querySelector('.situacaoMedico');

        if (situacao.textContent === "Ativo") {
            ativos+=1;
        } else if (situacao.textContent === "Inativo") {
            inativos++;
        };
    };

    totalAtivos.textContent = ativos;
    totalInativos.textContent = inativos;
};