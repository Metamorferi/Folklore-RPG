# Folklore — Protótipo de Site e Organizador

Estrutura criada em HTML5, CSS3 e JavaScript puro para o projeto de TCC.

## Arquivos principais
- `index.html` — página inicial
- `sistema.html` — visualização do PDF principal do sistema
- `historias.html` — biblioteca de histórias em grid com modal
- `fichas.html` — ficha de personagem interativa com salvamento local
- `dados.html` — rolagem de dados com histórico
- `styles.css` — estilos globais
- `app.js` — interações e dados dinâmicos

## Como trocar o PDF principal
Substitua o arquivo:
- `docs/sistema-folklore.pdf`

Se quiser alterar o nome do arquivo, edite também o `src` do iframe em `sistema.html`.

## Como adicionar novas histórias
No arquivo `app.js`, edite o array `storiesData` adicionando novos objetos neste formato:

```js
{
  title: 'Título da história',
  description: 'Descrição curta',
  thumb: 'assets/minha-capa.jpg',
  pdf: 'stories/minha-historia.pdf'
}
```

## Observações
- A ficha usa `localStorage`, então os dados ficam salvos localmente no navegador.
- O layout é responsivo para desktop, tablet e mobile.
- As imagens fornecidas foram incluídas como referências visuais dentro da pasta `assets`.
