import Section from "../ui/Section";
import InfoCard from "./InfoCard";

const cards = [
    {
        titulo: "Missão",
        texto: "Formar profissionais técnicos com competências sólidas, valores éticos e capacidade de contribuir para o desenvolvimento sustentável de Angola.",
    },
    {
        titulo: "Visão",
        texto: "Ser reconhecida como a melhor instituição de ensino técnico-comercial de Angola até 2030, com padrões internacionais de qualidade.",
    },
    {
        titulo: "Valores",
        texto: "Rigor académico, integridade, respeito pela diversidade, inovação pedagógica e compromisso com a excelência e o desenvolvimento nacional.",
    },
    {
        titulo: "Acreditação",
        texto: "Instituição reconhecida e licenciada pelo Ministério da Educação de Angola, com certificação de qualidade ISO 9001:2015.",
    },
];

export default function Sobre() {
    return (
        <Section id="sobre" className="bg-white">
            <div className="grid items-start gap-20 lg:grid-cols-[1fr_1.4fr]">
                <div>
                    <div className="mb-4 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-red">
                        O Instituto
                    </div>
                    <h2 className="mb-8 text-4xl font-bold leading-tight font-display text-ink">
                        Uma escola técnica com história
                    </h2>
                    <div className="mb-8 h-0.75 w-12 bg-brand-yellow" />
                    <p className="mb-5 text-base leading-[1.8] text-neutral-600">
                        Fundado em 1965, o ITCL nasceu com a missão de formar
                        quadros técnicos e comerciais para suprir as
                        necessidades do tecido empresarial angolano. Ao longo de
                        mais de seis décadas, tornou-se referência nacional no
                        ensino médio profissional.
                    </p>
                    <p className="text-base leading-[1.8] text-neutral-600">
                        Com um currículo actualizado, corpo docente qualificado
                        e infraestruturas modernas, o ITCL prepara os seus
                        alunos para os desafios do mundo contemporâneo, aliando
                        a sólida base teórica à prática profissional.
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                    {cards.map((c, i) => (
                        <InfoCard
                            key={c.titulo}
                            {...c}
                            accent={i % 2 === 0 ? "yellow" : "red"}
                        />
                    ))}
                </div>
            </div>
        </Section>
    );
}
