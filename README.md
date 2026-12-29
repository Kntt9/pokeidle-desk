# KNT Desk

[Ver o site](https://kntt9.github.io/pokeidle-desk/) · [Releases para Windows](https://github.com/Kntt9/pokeidle-desk/releases)

Site estático em português do KNT Desk. Abra `index.html` no navegador para testar. HTML, CSS, JavaScript, fontes e imagens ficam no repositório. O GitHub Pages publica a raiz da branch `main` sem etapa de compilação.

## Estrutura

- `index.html` contém textos, ícones SVG, atalhos de download, galeria, instruções, licença e perguntas frequentes.
- `store.css` define as cores e fontes, o enquadramento responsivo da paisagem e os estados dos controles.
- `script.js` controla o menu móvel, a galeria, a ampliação e os atalhos de teclado.
- `assets/noite.jpg` é a paisagem do Desk. As capturas estão em `assets/screens/`. Confira se as imagens novas não mostram dados pessoais, logins ou chaves.
- `assets/fonts/` contém Sora e DM Sans em WOFF2 com as respectivas licenças. A imagem de compartilhamento fica em `knt-social.png`.

## Atualizações do aplicativo

1. Publique uma release estável com o arquivo do usuário chamado exatamente `PokeIdleDesk.exe`. Mantenha o painel de administração e os dados locais fora do repositório e das releases.
2. Confira o [download da versão mais recente](https://github.com/Kntt9/pokeidle-desk/releases/latest/download/PokeIdleDesk.exe). Os botões usam esse endereço permanente.
3. Atualize o número visível em `.version` no `index.html` e revise recursos e capturas de acordo com a versão pública.
4. A seção `#planos` explica a licença e o adicional Premium vitalício. O botão `#contact` leva à KNT Store no Discord. Nunca publique chaves ou dados pessoais.

## Galeria

Use capturas do aplicativo com contas fictícias. Mantenha os caminhos das abas em `index.html` e as dimensões em `views` no `script.js` na mesma ordem. A ampliação exibe os arquivos originais.

## Antes de publicar

- Confira os botões de download, o menu móvel, os links internos e as perguntas frequentes.
- Abra cada aba da galeria, use as setas do teclado, Home e End, amplie uma captura e feche com Esc.
- Teste larguras de celular, tablet e desktop. A página e as abas devem caber na tela.
- Revise `git diff --check` e `git status`. Envie apenas os arquivos públicos do site para `main` e confirme a atualização no GitHub Pages.
