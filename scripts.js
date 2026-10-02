const form = document.getElementById("cadastroForm");
const cepInput = document.getElementById("cep");
const mensagem = document.getElementById("mensagem");

const campos = [
    "nome",
    "email",
    "cep",
    "logradouro",
    "numero",
    "complemento",
    "bairro",
    "cidade",
    "estado"
];

// Salva todos os dados do formulário no localStorage
function salvarDados() {
    const dados = {};

    campos.forEach((campo) => {
        dados[campo] = document.getElementById(campo).value;
    });

    localStorage.setItem("cadastroUsuario", JSON.stringify(dados));
}

// Restaura os dados salvos quando a página é carregada
function restaurarDados() {
    const dadosSalvos = localStorage.getItem("cadastroUsuario");

    if (!dadosSalvos) return;

    const dados = JSON.parse(dadosSalvos);

    campos.forEach((campo) => {
        const elemento = document.getElementById(campo);

        if (dados[campo] !== undefined) {
            elemento.value = dados[campo];
        }
    });
}

// Busca o endereço na API do ViaCEP
async function buscarCep() {
    const cep = cepInput.value.replace(/\D/g, "");

    if (cep.length !== 8) return;

    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

        if (!resposta.ok) {
            throw new Error("Erro ao consultar o ViaCEP.");
        }

        const dados = await resposta.json();

        if (dados.erro) {
            mensagem.textContent = "CEP não encontrado.";
            mensagem.className = "erro";
            return;
        }

        document.getElementById("logradouro").value = dados.logradouro || "";
        document.getElementById("bairro").value = dados.bairro || "";
        document.getElementById("cidade").value = dados.localidade || "";
        document.getElementById("estado").value = dados.uf || "";

        mensagem.textContent = "Endereço preenchido automaticamente!";
        mensagem.className = "sucesso";

        salvarDados();
    } catch (erro) {
        mensagem.textContent = "Não foi possível consultar o CEP.";
        mensagem.className = "erro";
        console.error(erro);
    }
}

// Formata o CEP enquanto o usuário digita
cepInput.addEventListener("input", () => {
    let cep = cepInput.value.replace(/\D/g, "").slice(0, 8);

    if (cep.length > 5) {
        cep = cep.slice(0, 5) + "-" + cep.slice(5);
    }

    cepInput.value = cep;
    salvarDados();

    if (cep.replace(/\D/g, "").length === 8) {
        buscarCep();
    }
});

// Salva os dados conforme o usuário digita
form.addEventListener("input", salvarDados);

// Salva o formulário ao submetê-lo
form.addEventListener("submit", (event) => {
    event.preventDefault();

    salvarDados();

    mensagem.textContent = "Cadastro salvo com sucesso!";
    mensagem.className = "sucesso";
});

// Restaura os dados ao abrir/recarregar a página
document.addEventListener("DOMContentLoaded", restaurarDados);
