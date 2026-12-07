// "Tocando agora" do Spotify. Precisa de SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET e SPOTIFY_REFRESH_TOKEN
// (escopos user-read-currently-playing e user-read-recently-played).
const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN } = process.env;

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
    if (!SPOTIFY_CLIENT_ID || !SPOTIFY_CLIENT_SECRET || !SPOTIFY_REFRESH_TOKEN) return reply({ configured: false });

    const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        headers: { Authorization: `Basic ${Buffer.from(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`).toString("base64")}` },
        body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: SPOTIFY_REFRESH_TOKEN }),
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
