import type { APIRoute } from "astro";
import { getPosts } from "../posts";

// Resumo do blog para agentes de IA (https://llmstxt.org)
export const GET: APIRoute = async ({ site }) => {
    const posts = await getPosts();
    const list = posts.length
        ? posts.map(p => `- [${p.data.title}](${new URL(`/posts/${p.id}.md`, site)}): ${p.data.description}`).join("\n")
        : "- Nenhum post ainda.";
    const text = `# Blog do Lucas Schroeder

> Textos do Lucas Schroeder, engenheiro de software sênior em Joinville/SC, sobre back-end, agentes de IA e projetos próprios. Cada post também existe em Markdown, no mesmo endereço com .md no fim.

## Posts

${list}

## Sobre o autor

- [Portfolio](https://lucas-schroeder.com/): quem é o Lucas, carreira e projetos
- [Resumo do portfolio](https://lucas-schroeder.com/llms.txt)
`;
    return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
