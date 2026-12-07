import { CalendarBlank, ArrowUpRight } from "@phosphor-icons/react";
import { BLOG_URL, CALENDLY_URL } from "../../config";
import { openCalendly } from "../../utils/calendly";
import { useMouseContext } from "../../context/mouseContext";

const previousRoles = [
    { company: "Seth", role: "Desenvolvedor Web", period: "2024 – 2025" },
    { company: "Pichau", role: "Desenvolvedor Web", period: "2022 – 2024" },
];

const buttonClass = "flex items-center gap-2 rounded-full border border-neutral-700 bg-neutral-900 px-4 py-2 text-lg lg:text-sm text-neutral-100 hover:bg-neutral-800";

export const Career = () => {
    const { setCursorVariant } = useMouseContext();
    const hover = { onMouseEnter: () => setCursorVariant("contact"), onMouseLeave: () => setCursorVariant("default") };

    return (
        <div className="flex flex-col gap-4">
            <span className="w-fit rounded-full border border-neutral-700 bg-neutral-900 px-3 py-1 text-lg lg:text-sm text-neutral-200">
                Hoje @ CLAMED Farmácias · Engenheiro de Software Sênior
            </span>
            <ul className="space-y-1 text-lg lg:text-sm text-neutral-400">
                {previousRoles.map(({ company, role, period }) => (
                    <li key={company}><span className="font-mono text-neutral-500">{period}</span> · {role} @ {company}</li>
                ))}
            </ul>
            {(CALENDLY_URL || BLOG_URL) && (
                <div className="flex flex-wrap gap-3">
                    {CALENDLY_URL && (
                        <button className={buttonClass} onClick={() => openCalendly(CALENDLY_URL)} {...hover}>
                            <CalendarBlank /> Agendar uma conversa
                        </button>
                    )}
                    {BLOG_URL && (
                        <a className={buttonClass} href={BLOG_URL} target="_blank" rel="noreferrer" {...hover}>
                            Blog <ArrowUpRight />
                        </a>
                    )}
                </div>
            )}
        </div>
    );
};
