# PokeIdle Desk

[Ver o site](https://kntt9.github.io/pokeidle-desk/) · [Releases para Windows](https://github.com/Kntt9/pokeidle-desk/releases)

Site estático em português do PokeIdle Desk. Abra `index.html` no navegador para testar. HTML, CSS, JavaScript, fontes e imagens ficam no repositório. O GitHub Pages publica a raiz da branch `main` sem etapa de compilação.

## Estrutura

- `index.html` contém textos, ícones SVG, atalhos de download, galeria, instruções, licença e perguntas frequentes.
- `styles.css` define as cores e fontes, o enquadramento responsivo da paisagem e os estados dos controles.
- `script.js` controla o menu móvel, a galeria, a ampliação e os atalhos de teclado.
- `assets/noite.jpg` é a paisagem do Desk. As capturas estão em `assets/screens/`. Confira se as imagens novas não mostram dados pessoais, logins ou chaves.
- `assets/fonts/` contém Sora e DM Sans em WOFF2 com as respectivas licenças. A imagem de compartilhamento fica em `assets/og-image.png`.

## Atualizações do aplicativo

1. Publique uma release estável com o arquivo do usuário chamado exatamente `PokeIdleDesk.exe`. Mantenha o painel de administração e os dados locais fora do repositório e das releases.
2. Confira o [download da versão mais recente](https://github.com/Kntt9/pokeidle-desk/releases/latest/download/PokeIdleDesk.exe). Os botões usam esse endereço permanente.
3. Atualize o número visível em `.version` no `index.html` e revise recursos e capturas de acordo com a versão pública.
4. A seção `#planos` trata da licença. O link `#contact` abre uma solicitação pública no GitHub. Para adotar um contato privado, atualize o endereço, o ícone, o texto do botão e o aviso abaixo dele. Nunca publique uma chave ou dados pessoais nas issues.

## Galeria

Cada botão com `role="tab"` informa o arquivo, o título e a descrição em `data-src`, `data-title` e `data-desc`. Ao reordenar as telas, ajuste os índices `data-screen` dos cartões de recursos, começando em zero. Mantenha a primeira imagem, a legenda e o contador inicial de `#panel` em sincronia com a primeira aba.

O vetor `views` de `script.js` posiciona a arte original do site sobre regiões ilustradas das telas, inclusive na ampliação. Se as capturas mudarem, revise as coordenadas em pixels. A página usa as imagens reais do aplicativo e preserva os arquivos de origem.

## Antes de publicar

- Confira os botões de download, o menu móvel, os links internos e as perguntas frequentes.
- Abra cada aba da galeria, use as setas do teclado, Home e End, amplie uma captura e feche com Esc.
- Teste larguras de celular, tablet e desktop. No celular, a faixa de abas pode rolar na horizontal e a página deve caber na tela.
- Revise `git diff --check` e `git status`. Envie apenas os arquivos públicos do site para `main` e confirme a atualização no GitHub Pages.
