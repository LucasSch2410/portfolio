// The Wall: desenhos dos visitantes, guardados num Redis da Upstash (integração da Vercel).
import { createHash, randomUUID } from "node:crypto";
import { hasRedis, redis } from "./_redis.js";

const MAX_IMAGE = 60_000; // caracteres do data URL
const MAX_NAME = 30;
const POSTS_PER_HOUR = 3; // por visitante
const REPORTS_TO_HIDE = 3; // denúncias que tiram o desenho do mural
const SHOWN = 40;
const MONTH = 60 * 60 * 24 * 30;

const error = (message, status = 400) => Response.json({ error: message }, { status });

// IP com hash, para limitar envios sem guardar o IP em si
const visitor = request => createHash("sha256")
    .update(request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for") ?? "")
    .digest("hex").slice(0, 16);

export async function GET() {
    if (!hasRedis) return Response.json({ configured: false, drawings: [] });
    const [ids] = await redis(["ZREVRANGE", "wall:ids", 0, SHOWN - 1]);
    const rows = ids.length ? await redis(...ids.map(id => ["HMGET", `wall:d:${id}`, "img", "likes", "name"])) : [];
    const drawings = ids.map((id, i) => ({ id, img: rows[i][0], likes: Number(rows[i][1] ?? 0), name: rows[i][2] ?? "" }));
    return Response.json({ configured: true, drawings }, { headers: { "Cache-Control": "s-maxage=10" } });
}

export async function POST(request) {
    if (!hasRedis) return error("O mural ainda não está ligado.", 503);
    const body = await request.json().catch(() => ({}));
    const who = visitor(request);

    if (body.action === "create") {
        const img = String(body.img ?? "");
        if (img.length > MAX_IMAGE || !/^data:image\/(webp|png);base64,[A-Za-z0-9+/=]+$/.test(img)) {
            return error("Desenho inválido ou grande demais.");
        }
        // Nome opcional: sem caracteres de controle e com espaços juntados
        const name = String(body.name ?? "").replace(/[\p{C}]/gu, "").replace(/\s+/g, " ").trim().slice(0, MAX_NAME);
        const limitKey = `wall:rl:${who}`;
        const [, count] = await redis(["SET", limitKey, 0, "NX", "EX", 3600], ["INCR", limitKey]);
        if (count > POSTS_PER_HOUR) return error(`Limite de ${POSTS_PER_HOUR} desenhos por hora.`, 429);

        const id = randomUUID().slice(0, 8);
        await redis(["HSET", `wall:d:${id}`, "img", img, "name", name, "likes", 0, "reports", 0], ["ZADD", "wall:ids", Date.now(), id]);
        return Response.json({ id, img, name, likes: 0 }, { status: 201 });
    }

    if (body.action === "like" || body.action === "report") {
        const id = String(body.id ?? "");
        if (!/^[a-f0-9]{8}$/.test(id)) return error("Desenho não encontrado.", 404);
        const [score] = await redis(["ZSCORE", "wall:ids", id]);
        if (score === null) return error("Desenho não encontrado.", 404);

        // Cada visitante curte ou denuncia o mesmo desenho uma vez
        const [first] = await redis(["SET", `wall:${body.action}:${id}:${who}`, 1, "NX", "EX", MONTH]);
        if (first !== "OK") return Response.json({ ok: true });

        const field = body.action === "like" ? "likes" : "reports";
        const [total] = await redis(["HINCRBY", `wall:d:${id}`, field, 1]);
        if (field === "reports" && total >= REPORTS_TO_HIDE) await redis(["ZREM", "wall:ids", id]);
        return Response.json({ ok: true });
    }

    // Ocultar na hora: POST { action: "hide", id, token } com o WALL_ADMIN_TOKEN
    if (body.action === "hide" && process.env.WALL_ADMIN_TOKEN && body.token === process.env.WALL_ADMIN_TOKEN) {
        await redis(["ZREM", "wall:ids", String(body.id)]);
        return Response.json({ ok: true });
    }

    return error("Ação inválida.");
}
