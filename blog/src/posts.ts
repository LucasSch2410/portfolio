import { getCollection } from "astro:content";

// Posts publicados, do mais novo para o mais antigo
export const getPosts = async () =>
    (await getCollection("posts", ({ data }) => !data.draft))
        .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

export const formatDate = (date: Date) =>
    date.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
