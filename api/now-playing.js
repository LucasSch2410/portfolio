// "Tocando agora" do Spotify. Precisa de SPOTIFY_CLIENT_ID e SPOTIFY_CLIENT_SECRET; o refresh token
// vem de SPOTIFY_REFRESH_TOKEN ou do Redis, gravado por /api/spotify-callback.
import { hasRedis, redis } from "./_redis.js";

const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET } = process.env;

const refreshToken = async () =>
    process.env.SPOTIFY_REFRESH_TOKEN ?? (hasRedis ? (await redis(["GET", "spotify:refresh"]))[0] : null);

const reply = (body, status = 200) =>
    Response.json(body, { status, headers: { "Cache-Control": "s-maxage=30, stale-while-revalidate=60" } });

const toTrack = (track, isPlaying) => ({
    isPlaying,
    title: track.name,
    artist: track.artists.map(artist => artist.name).join(", "),
    image: track.album.images.at(-1)?.url,
    url: track.external_urls.spotify,
});

export async function GET() {
    const token = SPOTIFY_CLIENT_ID && SPOTIFY_CLIENT_SECRET && await refreshToken();
    if (!token) return reply({ configured: false });

    const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: { Authorization: `Basic ${Buffer.from(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`).toString("base64")}` },
        body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: token }),
    });
    if (!tokenRes.ok) return reply({ error: "spotify_token" }, 502);
    const { access_token } = await tokenRes.json();
    const auth = { headers: { Authorization: `Bearer ${access_token}` } };

    const now = await fetch("https://api.spotify.com/v1/me/player/currently-playing", auth);
    if (now.status === 200) {
        const data = await now.json();
        if (data.item && data.currently_playing_type === "track") return reply(toTrack(data.item, data.is_playing));
    }

    const recent = await fetch("https://api.spotify.com/v1/me/player/recently-played?limit=1", auth);
    if (!recent.ok) return reply({ error: "spotify_recent" }, 502);
    const last = (await recent.json()).items?.[0]?.track;
    return reply(last ? toTrack(last, false) : {});
}
