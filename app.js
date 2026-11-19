import { Parquimetro } from './classes.js';
import { moeda, tarifasExibicao, criarLinhasTarifas } from './utils.js';

const valorInput = document.getElementById('valor');
const botaoCalcular = document.getElementById('calcular');
const resultado = document.getElementById('resultado');
const tabelaTarifas = document.getElementById('tabela-tarifas');

// Monta a tabela a partir dos dados definidos em utils.js.
tabelaTarifas.innerHTML = criarLinhasTarifas(tarifasExibicao);

function mostrarErro(mensagem) {
  resultado.className = 'resultado erro';
  resultado.textContent = mensagem;
}

function mostrarSucesso(dados) {
  resultado.className = 'resultado sucesso';

  const tempo = document.createElement('p');
  tempo.textContent = `Tempo: ${dados.tempo} minutos`;

  const troco = document.createElement('p');
  troco.textContent = `Troco: ${moeda(dados.troco)}`;

  resultado.replaceChildren(tempo, troco);
}

function calcularParquimetro() {
  const valorDigitado = valorInput.value.trim();
  const valor = Number(valorDigitado);

  if (valorDigitado === '' || !Number.isFinite(valor)) {
    mostrarErro('Digite um valor válido.');
    return;
  }

  const parquimetro = new Parquimetro(valor);
  const dados = parquimetro.calcular();

  if (!dados.sucesso) {
    mostrarErro(dados.mensagem);
    return;
  }

  mostrarSucesso(dados);
}

// Eventos registrados pelo JavaScript, sem eventos inline no HTML.
botaoCalcular.addEventListener('click', calcularParquimetro);

valorInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    calcularParquimetro();
  }
});

// Testes simples dos métodos auxiliares no console.
console.log('Tabela de tarifas:', criarLinhasTarifas(tarifasExibicao));
console.log('Formatação de moeda:', moeda(0.75));
console.log('Teste parquímetro:', new Parquimetro(2.50).calcular());
