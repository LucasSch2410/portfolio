import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Eraser, Flag, Heart, Trash } from "@phosphor-icons/react";
import { toast } from "react-toastify";

interface Drawing {
    id: string;
    img: string;
    name: string;
    likes: number;
}

const SIZE = 256;

const send = async (body: object) => {
    const res = await fetch("/api/wall", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error ?? "Não deu certo, tente de novo.");
    return data;
};

export const Wall = () => {
    const canvas = useRef<HTMLCanvasElement>(null);
    const last = useRef<{ x: number; y: number }>();
    const [color, setColor] = useState("#111111");
    const [brush, setBrush] = useState(6);
    const [erasing, setErasing] = useState(false);
    const [name, setName] = useState("");
    const [drawings, setDrawings] = useState<Drawing[]>([]);
    const [online, setOnline] = useState(false);
    const [touched, setTouched] = useState<Set<string>>(new Set());

    const clear = () => {
        const ctx = canvas.current?.getContext("2d");
        if (!ctx) return;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, SIZE, SIZE);
    };

    useEffect(() => {
        clear();
        fetch("/api/wall")
            .then(res => res.json())
            .then(data => { setOnline(data.configured); setDrawings(data.drawings ?? []); })
            .catch(() => setOnline(false));
    }, []);

    const point = (e: PointerEvent<HTMLCanvasElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        return { x: (e.clientX - rect.left) * SIZE / rect.width, y: (e.clientY - rect.top) * SIZE / rect.height };
    };

    const draw = (e: PointerEvent<HTMLCanvasElement>) => {
        const ctx = canvas.current?.getContext("2d");
        if (!ctx || !last.current) return;
        const next = point(e);
        ctx.strokeStyle = erasing ? "#ffffff" : color;
        ctx.lineWidth = erasing ? brush * 3 : brush;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(last.current.x, last.current.y);
        ctx.lineTo(next.x, next.y);
        ctx.stroke();
        last.current = next;
    };

    const publish = async () => {
        const img = canvas.current!.toDataURL("image/webp", 0.6);
        try {
            const drawing = await send({ action: "create", img, name });
            setDrawings([drawing, ...drawings]);
            clear();
            toast.success("Desenho publicado!");
        } catch (error) {
            toast.error((error as Error).message);
        }
    };

    const react = async (id: string, action: "like" | "report") => {
        const key = `${action}:${id}`;
        if (touched.has(key)) return;
        setTouched(new Set(touched).add(key));
        try {
            await send({ action, id });
            if (action === "like") setDrawings(drawings.map(d => d.id === id ? { ...d, likes: d.likes + 1 } : d));
            else toast.info("Obrigado, vou dar uma olhada.");
        } catch (error) {
            toast.error((error as Error).message);
        }
    };

    const tool = "flex items-center gap-2 rounded-full border border-neutral-700 px-3 py-1 text-lg lg:text-sm text-neutral-200";

    return (
        <main className="max-w-5xl mx-auto py-6 px-10 md:px-0">
            <section className="py-8">
                <h1 className="text-4xl lg:text-5xl font-bold text-white w-fit">
                    The Wall
                </h1>
                <p className="mt-4 text-xl lg:text-lg text-neutral-400">Deixe um desenho no mural. Dá para curtir os dos outros e denunciar o que não deveria estar aqui.</p>
            </section>

            <section className="flex flex-col gap-4 pb-10 lg:flex-row lg:items-start">
                <canvas ref={canvas} width={SIZE} height={SIZE}
                    className="cursor-draw w-full max-w-[320px] aspect-square touch-none rounded-xl bg-white"
                    onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); last.current = point(e); draw(e); }}
                    onPointerMove={draw}
                    onPointerUp={() => { last.current = undefined; }} />
                <div className="flex flex-wrap items-center gap-3">
                    <input type="color" value={color} onChange={e => { setColor(e.target.value); setErasing(false); }}
                        className="h-9 w-9 rounded bg-transparent" aria-label="Cor" />
                    <label className="flex items-center gap-2 text-lg lg:text-sm text-neutral-300">Pincel
                        <input type="range" min={2} max={24} value={brush} onChange={e => setBrush(Number(e.target.value))} />
                    </label>
                    <button className={`${tool} ${erasing ? "bg-neutral-700" : ""}`} onClick={() => setErasing(!erasing)}><Eraser /> Borracha</button>
                    <button className={tool} onClick={clear}><Trash /> Limpar</button>
                    <input value={name} onChange={e => setName(e.target.value)} maxLength={30} placeholder="Seu nome (opcional)"
                        className="rounded-full border border-neutral-700 bg-transparent px-3 py-1 text-lg lg:text-sm text-neutral-200 placeholder:text-neutral-500" />
                    <button className={`${tool} bg-neutral-100 !text-neutral-900 disabled:opacity-40`} disabled={!online} onClick={publish}>Publicar</button>
                    {!online && <p className="w-full text-lg lg:text-sm text-neutral-500">O mural ainda não está ligado, então dá para desenhar mas não publicar.</p>}
                </div>
            </section>

            <section className="grid grid-cols-2 gap-4 pb-8 sm:grid-cols-3 lg:grid-cols-4">
                {drawings.map(({ id, img, name, likes }) => (
                    <div key={id} className="overflow-hidden rounded-xl border border-neutral-700 bg-neutral-900">
                        <img src={img} alt={`Desenho de ${name || "um visitante"}`} width={SIZE} height={SIZE} loading="lazy" className="w-full bg-white" />
                        <p className="truncate px-2 pt-2 text-lg lg:text-sm text-neutral-400">{name || "Anônimo"}</p>
                        <div className="flex items-center justify-between p-2 text-lg lg:text-sm text-neutral-300">
                            <button className="flex items-center gap-1" onClick={() => react(id, "like")}>
                                <Heart weight={touched.has(`like:${id}`) ? "fill" : "regular"} /> {likes}
                            </button>
                            <button className="text-neutral-500 hover:text-neutral-300" title="Denunciar" onClick={() => react(id, "report")}>
                                <Flag weight={touched.has(`report:${id}`) ? "fill" : "regular"} />
                            </button>
                        </div>
                    </div>
                ))}
            </section>
        </main>
    );
};
