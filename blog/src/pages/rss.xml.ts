import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { getPosts } from "../posts";

export const GET: APIRoute = async ({ site }) => rss({
    title: "Blog do Lucas Schroeder",
    description: "Textos sobre back-end, agentes de IA e o que mais eu estiver construindo.",
    site: site!,
    items: (await getPosts()).map(post => ({
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.date,
        link: `/posts/${post.id}`,
    })),
    customData: "<language>pt-BR</language>",
});
