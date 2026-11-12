import Container from "../ui/Container";
import StatCard from "./StatCard";
import { stats } from "../../data/stats";

export default function Hero() {
    return (
        <section className="relative flex items-center min-h-screen overflow-hidden bg-paper pt-17">
            <Container className="relative grid items-center gap-16 py-20 lg:grid-cols-2">
                <div>
                    <div className="mb-7 h-0.75 w-12 bg-brand-yellow" />
                    <h1 className="mb-6 max-w-130 font-display text-[clamp(36px,5vw,60px)] font-bold leading-[1.1] text-ink">
                        Formando líderes
                        <br />
                        para Angola
                        <br />
                        desde 1965.
                    </h1>
                    <p className="mb-10 max-w-115 text-[17px] leading-[1.75] text-neutral-600">
                        O Instituto Técnico Comercial de Luanda é uma das mais
                        antigas e conceituadas instituições de ensino
                        técnico-profissional do país, preparando jovens para o
                        mercado de trabalho com rigor, ética e excelência.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <a
                            href="#cursos"
                            className="inline-block rounded-sm bg-ink px-7 py-3.5 text-sm font-semibold text-white"
                        >
                            Ver cursos disponíveis
                        </a>
                        <a
                            href="#sobre"
                            className="inline-block rounded-sm border-[1.5px] border-neutral-300 px-7 py-3.5 text-sm font-semibold text-ink"
                        >
                            Conhecer o instituto
                        </a>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-0.5 bg-line-strong">
                    {stats.map((s) => (
                        <StatCard key={s.label} {...s} />
                    ))}
                </div>
            </Container>
        </section>
    );
}
