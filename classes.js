// Classe responsável pelas regras e pelo cálculo do parquímetro.
export class Parquimetro {
  constructor(valor) {
    this.valor = valor;
    this.tempo = 0;
    this.troco = 0;
  }

  calcular() {
    if (this.valor < 1) {
      return {
        sucesso: false,
        mensagem: 'Valor insuficiente. Insira pelo menos R$ 1,00.'
      };
    }

    const faixa = encontrarFaixaTarifa(this.valor);

    this.tempo = faixa.tempo;
    this.troco = calcularTroco(this.valor, faixa.valorMinimo);

    return {
      sucesso: true,
      tempo: this.tempo,
      troco: this.troco
    };
  }
}

// Funções puras usadas pela classe.
const tarifas = [
  { valorMinimo: 1.00, tempo: 30 },
  { valorMinimo: 1.75, tempo: 60 },
  { valorMinimo: 3.00, tempo: 120 }
];

function encontrarFaixaTarifa(valor) {
  // find() encontra a primeira faixa cujo limite já foi atingido,
  // considerando o próximo limite como teto.
  return tarifas.find((faixa, indice) => {
    const proximaFaixa = tarifas[indice + 1];
    return valor >= faixa.valorMinimo &&
      (!proximaFaixa || valor < proximaFaixa.valorMinimo);
  });
}

function calcularTroco(valor, valorMinimo) {
  // reduce() soma as parcelas para obter o valor excedente.
  return [valor, -valorMinimo].reduce((total, parcela) => total + parcela, 0);
}
