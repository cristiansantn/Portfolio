# Portfólio — Cristian Sant'ana

HTML e CSS puros. Sem build, sem dependências. Duplo clique no `index.html`.

```
index.html      capa, sobre, projetos, fecho
escrita.html    lista de publicações
posts/          um arquivo por post + modelo-post.html
style.css       folha única
js/ampliar.js   abre o print ampliado
fonts/          Switzer 400/700/900
img/            prints e retrato
```

## Publicar um post

1. Copie `posts/modelo-post.html` para `AAAA-MM-DD-titulo.html`
2. Preencha tudo entre `[ ]`
3. Acrescente o link em dois lugares: `escrita.html` e o bloco
   `.fecho__posts` do `index.html`

## Trocar um print

Sobrescreva o arquivo em `img/` mantendo o nome. Padrão
`{projeto}-{nn}-{descricao}.png`, sempre com dados fictícios. O CSS força
16:9, então a proporção do arquivo não importa.

O navegador guarda a versão antiga: `Ctrl+Shift+R` para ver a nova.

## Rodar com servidor local

```bash
python -m http.server 4321
```
