import { motion, useAnimation, useInView } from "framer-motion"
import { CardRevealedPointer } from "../../components/CardRevealedPointer/CardRevealedPointer";
import { useEffect, useRef } from "react";
import { useMouseContext } from "../../context/mouseContext";

export const AllCards = () => {
    const controls = useAnimation();
    const ref = useRef(null)
    const isInView = useInView(ref, { amount: 0.3, once: true });
    const {setCursorVariant} = useMouseContext();

    useEffect(() => {
        const isDesktop = window.innerWidth > 2000;

        if (isInView) {
            if (isDesktop) {
                setTimeout(() => {
                    controls.start("visible");
                }, 1300)
            } else {
                controls.start("visible");
            }
        } else {
            controls.start("hidden");
        }
    }, [isInView]);

    const defaultAnimations = {
        hidden: {
            opacity: 0,
            y: 20,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.1,
            },
        },
    };

    return (
        <motion.div ref={ref} initial="hidden" animate={controls} variants={{
            visible: {
                transition:
                {
                    staggerChildren: 0.25
                }
            },
            hidden: {}
        }}>
            <motion.h2 className="text-3xl font-bold text-white" variants={defaultAnimations}
            onMouseEnter={() => setCursorVariant("titles")} onMouseLeave={() => setCursorVariant("default")}
            >Experiência</motion.h2>

            <div className="flex flex-col sm:flex-row gap-10 mt-6">
                <motion.div className="w-full sm:w-1/3" variants={defaultAnimations}>
                    <CardRevealedPointer title={"Back-end hoje"}>
                        Atuo como engenheiro de software sênior, construindo serviços back-end com TypeScript e Node.js (NestJS), PostgreSQL como banco principal,
                        Kafka e RabbitMQ para mensageria, rodando em AWS. Código limpo e mínimo: resolver o problema sem over-engineering.
                    </CardRevealedPointer>
                </motion.div>
                <motion.div className="w-full sm:w-2/3" variants={defaultAnimations}>
                    <CardRevealedPointer title={"E-commerce em escala"}>
                        Trabalho com e-commerce farmacêutico em larga escala, com integrações VTEX, iFood e pagamentos Cielo, garantindo que pedidos e estoques
                        conversem entre sistemas com confiança e volume.
                    </CardRevealedPointer>
                </motion.div>
            </div>
            <motion.div className="mt-10" variants={defaultAnimations}>
                <CardRevealedPointer title={"Trajetória"}>
                    Comecei em e-commerce, criando páginas de produtos e hotsites com Laravel e Vue para milhares de visitantes. Depois passei por uma fintech,
                    trabalhando com boleto, integrações de pagamento (Cielo/Braspag) e negativação no Serasa, com RabbitMQ orquestrando os fluxos.
                    Hoje levo essa experiência para sistemas back-end de alta demanda.
                </CardRevealedPointer>
            </motion.div>
        </motion.div>
    )
}