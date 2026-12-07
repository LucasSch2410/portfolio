import { default as profile_pic } from "../../assets/profile-pic.webp"
import { useMouseContext } from "../../context/mouseContext";
import { motion } from "framer-motion";

export const About = () => {
    const {setCursorVariant} = useMouseContext();

    return (
        <main className="max-w-5xl mx-auto flex-col py-6 px-10 md:px-0">
            <motion.section className="max-w-5xl flex flex-col justify-start py-8" initial={{ scale: 0.2 }} animate={{ scale: 1 }} transition={{ type: "spring", damping: 48, stiffness: 400,  mass: 2.3 }}>
                <div className="grid grid-cols-2 flex-col-reverse lg:flex-row gap-10">
                    <div className="order-1 col-span-2 flex flex-col gap-8 sm:w-1/2 mx-auto"
                        onMouseEnter={() => setCursorVariant("titles")} onMouseLeave={() => setCursorVariant("default")}>
                            <h1 className="text-white text-6xl lg:text-5xl text-center">
                                Sobre.
                            </h1>
                            <h2 className="text-white text-3xl lg:text-2xl text-center">
                                O meu nome é Lucas Schroeder. Tenho 24 anos, sou de Joinville/SC e sempre tô programando alguma coisa.
                            </h2>
                    </div>
                    <div className="order-3 sm:order-2 col-span-2 sm:col-span-1">
                        <div className="flex flex-col gap-5 text-white text-xl lg:text-lg">
                            <p>Hoje sou <span className="font-extrabold">engenheiro de software sênior</span>, focado em back-end:
                                TypeScript e Node.js (NestJS), PostgreSQL, Kafka e RabbitMQ, rodando na AWS.</p>

                            <p>Vim de e-commerce — páginas de produtos, hotsites — e de fintech, com integrações de pagamento e mensageria.
                                Essa base me ensinou a construir <span className="font-extrabold">sistemas que aguentam escala</span> sem complicar mais do que precisa.</p>

                            <p>O que mais me diverte são <span className="font-extrabold">agentes de IA</span>: modelos locais rodando na minha RTX 3060 Ti,
                                MCP, RAG e integrações de verdade. Desse interesse nasceram projetos próprios como o <span className="font-extrabold">Cérbero</span>,
                                meu assistente pessoal, e o <span className="font-extrabold">Camarim</span>, uma plataforma para streamers.</p>

                            <p className="text-white text-xl lg:text-lg">Fora do código: jogos, tecnologia e música — toco piano, violão e guitarra faz anos.</p>
                        </div>
                    </div>
                    <div className="order-2 sm:order-3 col-span-2 sm:col-span-1 rounded-xl overflow-hidden"
                    onMouseEnter={() => setCursorVariant("contact")} onMouseLeave={() => setCursorVariant("default")}>
                        <img src={profile_pic} alt="Lucas Schroeder" width={400} height={400} decoding="async" className="w-full" />
                    </div>
                </div>
            </motion.section>
        </main>
    )
}