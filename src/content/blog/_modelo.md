---
# Modelo de post. Este arquivo é ignorado pelo site (começa com _).
# Para escrever um post novo: copie este arquivo, dê um nome sem acentos e sem espaços
# (o nome vira o endereço: meu-post.md -> filipenoman.com.br/blog/meu-post/)
# e troque os campos abaixo.

title: "Título do post"
description: "Uma ou duas frases que resumem o post. Aparece na lista do blog, no Google e no LinkedIn."
date: 2026-12-21            # data de publicação. Uma data futura agenda o post (o site publica sozinho no dia)
tags: ["IA", "Produto"]     # assuntos; cada um ganha uma página em /blog/tag/
draft: true                 # true = rascunho, não aparece no site. Troque para false para publicar

# LinkedIn (opcional; precisa da configuração descrita no README):
linkedin: false             # true = publica no seu LinkedIn com a descrição acima
                            # ou escreva o texto do post entre aspas, ex.: linkedin: "Escrevi sobre..."
hashtags: []                # ex.: ["ProductManagement", "IA"] (sem o #)

# Capa (opcional). Sem capa, o site gera uma imagem com o título para o LinkedIn.
# cover: /blog/minha-capa.jpg
# coverAlt: "Descrição da imagem"
---

Escreva aqui em Markdown.

## Um subtítulo

Parágrafo normal, com **negrito**, *itálico* e [link](https://filipenoman.com.br).

- Item de lista
- Outro item

> Uma citação em destaque.

Imagens: envie para a pasta `public/blog/` e use assim:

![Descrição da imagem](/blog/nome-da-imagem.jpg)
