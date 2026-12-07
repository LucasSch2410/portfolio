import { useMouseContext } from "../../context/mouseContext";

// Mais recente primeiro
const entries = [
    { date: "2026-12", text: "Redesign 2026: site mais leve, Lab, The Wall e este changelog" },
    { date: "2024-07", text: "Entrei na Seth: cobrança com Pix, boleto e cartão" },
    { date: "2024-03", text: "Primeira versão deste portfolio no ar" },
    { date: "2022-08", text: "Primeiro emprego como dev, na Pichau" },
];

export const Changelog = () => {
    const { setCursorVariant } = useMouseContext();

    return (
        <div>
            <h2 className="text-3xl font-bold text-white w-fit"
                onMouseEnter={() => setCursorVariant("titles")} onMouseLeave={() => setCursorVariant("default")}>
                Changelog
            </h2>
            <ol className="mt-6 border-l border-neutral-700 font-mono text-lg lg:text-sm">
                {entries.map(({ date, text }) => (
                    <li key={date + text} className="relative pl-5 pb-4 last:pb-0">
                        <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-neutral-500" />
                        <span className="text-neutral-500">{date}</span>
                        <span className="text-neutral-300"> · {text}</span>
                    </li>
                ))}
            </ol>
        </div>
    );
};
