# PokeIdle Desk — site oficial

Landing page do **PokeIdle Desk**, publicada de graça no GitHub Pages:

**https://kntt9.github.io/pokeidle-desk/**

## Estrutura

```
index.html          página completa (conteúdo em português)
styles.css          estilos, responsivo e animações
script.js           menu mobile, carrossel de telas e lightbox
assets/
  brand-512.png     ícone / marca
  favicon-*.png     ícones do navegador
  og-image.png      imagem de compartilhamento (1200x630)
  screens/*.webp    prints reais do app (otimizados)
```

Site estático puro: não precisa de build nem de dependências. Para rodar localmente, abra `index.html` ou use qualquer servidor estático (ex.: `npx serve`).

## Download

O botão **Baixar para Windows** aponta para o link permanente da última release:

```
https://github.com/Kntt9/pokeidle-desk/releases/latest/download/PokeIdleDesk.exe
```

Para publicar uma atualização do app, crie uma nova release no GitHub e anexe o arquivo com o nome exato `PokeIdleDesk.exe`. O link do site continua o mesmo e passa a entregar a versão mais recente.

## Planos

Os planos e valores ainda estão em definição. A seção **Planos** (`#planos` no `index.html`) mostra um painel "Planos a caminho" e uma chave de ativação ilustrativa. Quando os planos forem fechados, substitua o bloco `.plans-panel` por cartões de plano (há um comentário `<!-- PLANOS: ... -->` marcando o trecho).

## Como atualizar o site

```powershell
git add .
git commit -m "Atualiza o site"
git push
```

O GitHub Pages publica automaticamente a cada push na branch `main` (leva cerca de 1 minuto).

## Observações

- O texto do site fala em ativação por chave de licença e planos em breve, sem inventar preços.
- O `PokeIdleAdmin.exe` não é divulgado no site; apenas o app do usuário.
- O rodapé traz um aviso de que o PokeIdle Desk é um aplicativo independente, sem vínculo com PokeIdle, Nintendo, Game Freak ou The Pokémon Company.
