import { useEffect, useState } from "react";

interface Track {
    isPlaying: boolean;
    title: string;
    artist: string;
    image?: string;
    url: string;
}

export const NowPlaying = () => {
    const [track, setTrack] = useState<Track>();

    useEffect(() => {
        const load = () => fetch("/api/now-playing")
            .then(res => res.json())
            .then(data => setTrack(data.title ? data : undefined))
            .catch(() => setTrack(undefined));

        load();
        const timer = setInterval(load, 60_000);
        return () => clearInterval(timer);
    }, []);

    if (!track) return null;

    return (
        <a href={track.url} target="_blank" rel="noreferrer"
            className="flex items-center gap-3 border-t border-neutral-700 p-4 text-neutral-400 hover:text-neutral-200">
            {track.image && <img src={track.image} alt="" width={40} height={40} className="rounded" />}
            <div className="min-w-0 text-lg lg:text-sm">
                <p className="flex items-center gap-2 text-neutral-500">
                    {track.isPlaying && (
                        <span className="flex h-3 items-end gap-[2px]">
                            {[0, 150, 300].map(delay => (
                                <span key={delay} className="w-[3px] h-full bg-green-500 animate-pulse" style={{ animationDelay: `${delay}ms` }} />
                            ))}
                        </span>
                    )}
                    {track.isPlaying ? "Tocando agora no Spotify" : "Última no Spotify"}
                </p>
                <p className="truncate text-neutral-200">{track.title} · {track.artist}</p>
            </div>
        </a>
    );
};
