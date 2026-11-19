// Funções auxiliares puras, sem manipulação direta do DOM.

export function moeda(valor) {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

export const tarifasExibicao = [
  { valor: 'R$ 1,00', tempo: '30 minutos' },
  { valor: 'R$ 1,75', tempo: '60 minutos' },
  { valor: 'R$ 3,00 ou mais', tempo: '120 minutos (máximo)' }
];

export function criarLinhasTarifas(tarifas) {
  // map() transforma cada tarifa em uma linha da tabela.
  return tarifas.map((tarifa) => `
    <tr>
      <td>${tarifa.valor}</td>
      <td>${tarifa.tempo}</td>
    </tr>
  `).join('');
}
