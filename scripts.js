// IMPORTANTE: substitua pelo seu endpoint pessoal gerado em https://crudcrud.com/
const API_URL = "https://crudcrud.com/api/COLOQUE-SEU-CODIGO-AQUI/clientes";

const formulario = document.getElementById("form-cliente");
const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const listaClientes = document.getElementById("lista-clientes");
const mensagem = document.getElementById("mensagem");
const botaoCadastrar = document.getElementById("botao-cadastrar");
const botaoAtualizar = document.getElementById("botao-atualizar");

// Exibe mensagens de sucesso ou erro na página.
function mostrarMensagem(texto, tipo = "") {
  mensagem.textContent = texto;
  mensagem.className = `mensagem ${tipo}`;
}

// READ (GET): busca os clientes cadastrados na API.
async function carregarClientes() {
  listaClientes.innerHTML = '<li class="vazio">Carregando clientes...</li>';

  try {
    const resposta = await fetch(API_URL);

    if (!resposta.ok) {
      throw new Error(`Erro ao buscar clientes: ${resposta.status}`);
    }

    const clientes = await resposta.json();
    listaClientes.innerHTML = "";

    if (clientes.length === 0) {
      listaClientes.innerHTML = '<li class="vazio">Nenhum cliente cadastrado ainda.</li>';
      return;
    }

    clientes.forEach((cliente) => {
      const item = document.createElement("li");
      item.className = "cliente";

      const informacoes = document.createElement("div");
      informacoes.className = "informacoes";

      const nome = document.createElement("strong");
      nome.textContent = cliente.nome;

      const email = document.createElement("span");
      email.textContent = cliente.email;

      const botaoExcluir = document.createElement("button");
      botaoExcluir.type = "button";
      botaoExcluir.className = "botao-excluir";
      botaoExcluir.textContent = "Excluir";
      botaoExcluir.addEventListener("click", () => excluirCliente(cliente._id));

      informacoes.append(nome, email);
      item.append(informacoes, botaoExcluir);
      listaClientes.appendChild(item);
    });
  } catch (erro) {
    console.error(erro);
    listaClientes.innerHTML =
      '<li class="vazio">Não foi possível carregar os clientes. Confira seu endpoint e tente novamente.</li>';
  }
}

// CREATE (POST): envia um novo cliente para a API.
formulario.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  const novoCliente = {
    nome: campoNome.value.trim(),
    email: campoEmail.value.trim()
  };

  if (!novoCliente.nome || !novoCliente.email) {
    mostrarMensagem("Preencha o nome e o e-mail.", "erro");
    return;
  }

  botaoCadastrar.disabled = true;
  botaoCadastrar.textContent = "Salvando...";

  try {
    const resposta = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(novoCliente)
    });

    if (!resposta.ok) {
      throw new Error(`Erro ao cadastrar cliente: ${resposta.status}`);
    }

    formulario.reset();
    mostrarMensagem("Cliente cadastrado com sucesso!", "sucesso");
    await carregarClientes();
  } catch (erro) {
    console.error(erro);
    mostrarMensagem("Não foi possível cadastrar. Confira o endpoint da API.", "erro");
  } finally {
    botaoCadastrar.disabled = false;
    botaoCadastrar.textContent = "Cadastrar cliente";
  }
});

// DELETE: remove da API o cliente que corresponde ao ID recebido.
async function excluirCliente(id) {
  const confirmar = window.confirm("Tem certeza de que deseja excluir este cliente?");
  if (!confirmar) return;

  try {
    const resposta = await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    if (!resposta.ok) {
      throw new Error(`Erro ao excluir cliente: ${resposta.status}`);
    }

    mostrarMensagem("Cliente excluído com sucesso!", "sucesso");
    await carregarClientes();
  } catch (erro) {
    console.error(erro);
    mostrarMensagem("Não foi possível excluir o cliente.", "erro");
  }
}

// Atualiza a listagem quando o usuário clicar no botão.
botaoAtualizar.addEventListener("click", carregarClientes);

// Carrega os clientes assim que a página é aberta.
carregarClientes();
