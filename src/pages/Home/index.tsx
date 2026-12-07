import { AnimatedText } from "../../components/AnimatedText/AnimatedText";
import { Stacks } from "../../components/Stacks/Stacks"
import { AllCards } from "../../components/AllCards/AllCards";
import { SocialTitle } from "../../components/SocialTitle/SocialTitle";
import { Career } from "../../components/Career/Career";
import { Changelog } from "../../components/Changelog/Changelog";

export const Home = () => {
    return (
        <main className="max-w-5xl mx-auto py-6 px-10 md:px-0">
            <section className="max-w-5xl py-8">
                <SocialTitle />
                <div className="mt-8">
                    <Career />
                </div>
            </section>

            <section className="max-w-5xl flex flex-col lg:flex-row gap-16 lg:gap-20 mx-auto mt-6 lg:mt-14">
                <div className="w-full lg:w-1/2">
                    <AnimatedText once text={["Meu nome é Lucas Schroeder.", "Sou engenheiro de software sênior, focado em back-end com TypeScript, Node.js (NestJS), PostgreSQL, Kafka e RabbitMQ na AWS.",
                        "Já construí sistemas de e-commerce e fintech em escala, com integrações de pagamento e mensageria.",
                        "No tempo livre, crio projetos próprios como o Cérbero e o Camarim, explorando agentes de IA."]}
                        el="p" className="text-xl lg:text-xl font-medium text-neutral-300" />
                </div>

                <div className="w-full lg:w-1/2">
                    <Stacks />
                </div>
            </section>

            <section className="max-w-5xl mx-auto mt-14">
                <AllCards />
            </section>

            <section className="max-w-5xl mx-auto mt-14">
                <Changelog />
            </section>
        </main>
    )
}
