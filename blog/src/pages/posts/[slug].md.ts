import type { APIRoute, GetStaticPaths } from "astro";
import { getPosts } from "../../posts";

// Cada post também em Markdown puro, para agentes de IA
export const getStaticPaths = (async () =>
    (await getPosts()).map(post => ({ params: { slug: post.id }, props: { post } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => {
    const { data, body } = props.post;
    const text = `# ${data.title}\n\n> ${data.description}\n\nPublicado em ${data.date.toISOString().slice(0, 10)} por Lucas Schroeder.\n\n${body ?? ""}`;
    return new Response(text, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
