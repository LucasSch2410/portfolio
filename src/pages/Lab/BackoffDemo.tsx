import { useMemo, useState } from "react";

const MAX_DELAY = 30_000;

// Retentativa com backoff exponencial e jitter, como numa fila de mensageria
export const BackoffDemo = () => {
    const [base, setBase] = useState(500);
    const [tries, setTries] = useState(6);
    const [jitter, setJitter] = useState(true);
    const [seed, setSeed] = useState(0);

    const delays = useMemo(() => Array.from({ length: tries }, (_, i) => {
        const delay = Math.min(base * 2 ** i, MAX_DELAY);
        return Math.round(jitter ? Math.random() * delay : delay);
    }), [base, tries, jitter, seed]);

    const longest = Math.max(...delays, 1);
    const total = delays.reduce((sum, d) => sum + d, 0);

    return (
        <div className="flex flex-col gap-4 text-lg lg:text-sm text-neutral-300">
            <div className="flex flex-wrap items-center gap-4">
                <label className="flex items-center gap-2">Base (ms)
                    <input type="number" min={50} max={5000} step={50} value={base}
                        onChange={e => setBase(Number(e.target.value) || 50)}
                        className="w-24 rounded bg-neutral-800 px-2 py-1" />
                </label>
                <label className="flex items-center gap-2">Tentativas
                    <input type="range" min={1} max={10} value={tries} onChange={e => setTries(Number(e.target.value))} />
                    {tries}
                </label>
                <label className="flex items-center gap-2">
                    <input type="checkbox" checked={jitter} onChange={e => setJitter(e.target.checked)} /> Jitter
                </label>
                {jitter && <button className="rounded bg-neutral-800 px-3 py-1" onClick={() => setSeed(seed + 1)}>Sortear de novo</button>}
            </div>
            <ol className="flex flex-col gap-1 font-mono">
                {delays.map((delay, i) => (
                    <li key={i} className="flex items-center gap-3">
                        <span className="w-6 text-neutral-500">#{i + 1}</span>
                        <span className="h-3 rounded bg-neutral-400" style={{ width: `${(delay / longest) * 70}%` }} />
                        <span>{delay} ms</span>
                    </li>
                ))}
            </ol>
            <p className="text-neutral-500">Espera total: {(total / 1000).toFixed(1)} s. Teto por tentativa: {MAX_DELAY / 1000} s.</p>
        </div>
    );
};
