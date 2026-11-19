# Parquímetro — versão refatorada

Projeto refatorado a partir da aplicação original enviada.

## Estrutura

- `index.html`: interface da aplicação.
- `styles.css`: estilos.
- `js/classes.js`: classe `Parquimetro` e regras de cálculo.
- `js/utils.js`: funções auxiliares e geração das linhas da tabela.
- `js/app.js`: integração com o DOM e eventos.

## Regras mantidas

- Menos de R$ 1,00: valor insuficiente.
- De R$ 1,00 até menos de R$ 1,75: 30 minutos.
- De R$ 1,75 até menos de R$ 3,00: 60 minutos.
- R$ 3,00 ou mais: 120 minutos.
- O excedente é exibido como troco.

## Como executar

Como o projeto usa módulos ES (`import`/`export`), abra a pasta com o VS Code e execute com uma extensão de servidor local, como Live Server. Não abra o `index.html` diretamente pelo caminho `file://`.

## Técnicas aplicadas

- Módulos ES com `import` e `export`.
- POO com a classe `Parquimetro`.
- `find()` para localizar a faixa de tarifa.
- `map()` para gerar as linhas da tabela.
- `reduce()` para calcular o troco a partir das parcelas.
- `addEventListener()` para registrar os eventos.
- Funções auxiliares sem dependência do DOM.
