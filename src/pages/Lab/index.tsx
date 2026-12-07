import { useState, type ComponentType } from "react";
import { CaretDown } from "@phosphor-icons/react";
import { BackoffDemo } from "./BackoffDemo";
import { useMouseContext } from "../../context/mouseContext";

// Cada experimento roda aqui mesmo na página
const experiments: { name: string; description: string; Demo: ComponentType }[] = [
    {
        name: "Backoff exponencial",
        description: "Como uma fila espaça as retentativas de uma mensagem que falhou, com e sem jitter.",
        Demo: BackoffDemo,
    },
];

export const Lab = () => {
    const [open, setOpen] = useState<string>(experiments[0].name);
    const { setCursorVariant } = useMouseContext();

    return (
        <main className="max-w-5xl mx-auto py-6 px-10 md:px-0">
            <section className="py-8">
                <h1 className="text-4xl lg:text-5xl font-bold text-white w-fit"
                    onMouseEnter={() => setCursorVariant("titles")} onMouseLeave={() => setCursorVariant("default")}>
                    Lab
                </h1>
                <p className="mt-4 text-xl lg:text-lg text-neutral-400">Experimentos pequenos que rodam direto aqui.</p>
            </section>
            <section className="flex flex-col gap-4 pb-8">
                {experiments.map(({ name, description, Demo }) => (
                    <div key={name} className="rounded-xl border border-neutral-700 bg-neutral-900">
                        <button className="flex w-full items-center justify-between gap-4 p-4 text-left"
                            onClick={() => setOpen(open === name ? "" : name)}
                            onMouseEnter={() => setCursorVariant("contact")} onMouseLeave={() => setCursorVariant("default")}>
                            <span>
                                <span className="block text-2xl lg:text-xl font-bold text-neutral-200">{name}</span>
                                <span className="block text-lg lg:text-sm text-neutral-400">{description}</span>
                            </span>
                            <CaretDown className={`shrink-0 text-neutral-400 transition-transform ${open === name ? "rotate-180" : ""}`} />
                        </button>
                        {open === name && <div className="border-t border-neutral-700 p-4"><Demo /></div>}
                    </div>
                ))}
            </section>
        </main>
    );
};
