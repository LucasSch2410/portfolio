# Blog do Lucas Schroeder

Astro com posts em Markdown, servido como site estático por um nginx. Endereço: https://blog.lucas-schroeder.com

## Escrever um post

1. Copie `src/content/posts/exemplo.md` com outro nome. O nome vira o endereço: `meu-post.md` vira `/posts/meu-post`.
2. Troque `title`, `description` e `date`, apague a linha `draft` e escreva em Markdown.
3. Faça o push. O servidor monta e publica de novo.

## Rodar local

```
npm install
npm run dev
```

## Para agentes de IA

- `/llms.txt`: resumo do blog com a lista de posts
- `/posts/<nome>.md`: cada post em Markdown puro
- `/rss.xml` e `/sitemap-index.xml`
- Cada post tem dados estruturados (schema.org BlogPosting)

## Publicar no servidor (Easypanel)

App do tipo GitHub no repositório `portfolio`, branch `main`, caminho de build `/blog`, build pelo `Dockerfile`, porta 80, domínio `blog.lucas-schroeder.com`.

A pasta `blog` fica fora do deploy do portfolio na Vercel (`.vercelignore`).
