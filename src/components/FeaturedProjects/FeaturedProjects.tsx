import { motion } from "framer-motion";
import { useMouseContext } from "../../context/mouseContext";

const animation = {
    hidden: {
        opacity: 0,
        y: 20,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.2,
            staggerChildren: 0.2,
        },
    },
};

const projects = [
    {
        name: "Camarim",
        description: "Plataforma para streamers: painel multiplataforma, overlay para OBS, chat combinado, SDK de integração, comunidade e agente de IA com Pix. Foco no Brasil, modelo freemium.",
        tags: ["TypeScript", "Node.js", "Agentes de IA"],
    },
    {
        name: "Cérbero",
        description: "Assistente pessoal com IA hospedado em VPS própria (Easypanel): memória persistente, tarefas agendadas, integrações com WhatsApp e Google Workspace, app PWA próprio.",
        tags: ["Agentes de IA", "MCP", "RAG", "PWA"],
    },
];

export const FeaturedProjects = () => {
    const { setCursorVariant } = useMouseContext();

    return (
        <motion.div variants={animation} initial="hidden" whileInView="visible"
            viewport={{ amount: 0.2, once: true }}>
            <h2 className="text-3xl lg:text-4xl font-bold text-white pb-5 w-fit"
                onMouseEnter={() => setCursorVariant("titles")} onMouseLeave={() => setCursorVariant("default")}>
                Projetos próprios
            </h2>
            <div className="flex flex-col sm:grid sm:grid-cols-2 gap-7 sm:gap-5">
                {projects.map((project, projectIndex) => (
                    <motion.div className="flex flex-col bg-neutral-900 border border-neutral-700 rounded-xl p-4"
                        variants={animation} key={projectIndex} whileHover={{ scale: 1.02 }}>
                        <h3 className="font-bold text-neutral-200 text-2xl lg:text-xl"
                            onMouseEnter={() => setCursorVariant("contact")} onMouseLeave={() => setCursorVariant("default")}>
                            {project.name}
                        </h3>
                        <p className="text-neutral-400 text-lg lg:text-sm leading-[1.5] mt-2 mb-4">{project.description}</p>
                        <div className="mt-auto flex flex-wrap gap-2">
                            {project.tags.map((tag, tagIndex) => (
                                <span className="text-neutral-300 text-sm lg:text-xs bg-neutral-800 border border-neutral-700 rounded-full px-3 py-1" key={tagIndex}>
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};
