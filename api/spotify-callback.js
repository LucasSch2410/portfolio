// Liga o Spotify uma vez só: /api/spotify-callback manda para o login do Spotify,
// e a volta guarda o refresh token no Redis. Depois que existe um token, a rota não faz mais nada.
import { hasRedis, redis } from "./_redis.js";

const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET } = process.env;
const REDIRECT_URI = "https://lucas-schroeder.com/api/spotify-callback";
const SCOPES = "user-read-currently-playing user-read-recently-played";

const text = (body, status = 200) => new Response(body, { status, headers: { "Content-Type": "text/plain; charset=utf-8" } });

export async function GET(request) {
    if (!SPOTIFY_CLIENT_ID || !SPOTIFY_CLIENT_SECRET || !hasRedis) return text("Faltam as chaves do Spotify ou o Redis.", 503);
    const [stored] = await redis(["EXISTS", "spotify:refresh"]);
    if (stored) return text("O Spotify já está ligado.");

    const code = new URL(request.url).searchParams.get("code");
    if (!code) {
        const auth = new URLSearchParams({ client_id: SPOTIFY_CLIENT_ID, response_type: "code", redirect_uri: REDIRECT_URI, scope: SCOPES });
        return Response.redirect(`https://accounts.spotify.com/authorize?${auth}`, 302);
    }

    const res = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: { Authorization: `Basic ${Buffer.from(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`).toString("base64")}` },
        body: new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri: REDIRECT_URI }),
    });
    if (!res.ok) return text("O Spotify recusou o código. Tente de novo.", 502);
    const { refresh_token } = await res.json();
    await redis(["SET", "spotify:refresh", refresh_token, "NX"]);
    return text("Spotify ligado. Pode fechar esta aba.");
}
