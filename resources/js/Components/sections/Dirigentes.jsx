import Section from "../ui/Section";
import SectionHeader from "../ui/SectionHeader";
import DirigenteActual from "./DirigenteActual";
import DirigenteAnterior from "./DirigenteAnterior";
import { dirigentes } from "../../data/dirigentes";

export default function Dirigentes() {
    const actuais = dirigentes.filter((d) => d.actual);
    const anteriores = dirigentes.filter((d) => !d.actual);

    return (
        <Section id="dirigentes" className="bg-white">
            <SectionHeader eyebrow="Liderança" title="Direcção do instituto" />

            <div className="mb-12">
                <div className="mb-6 text-xs font-semibold tracking-[0.06em] text-neutral-500">
                    Direcção actual
                </div>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-6">
                    {actuais.map((d) => (
                        <DirigenteActual key={d.nome} {...d} />
                    ))}
                </div>
            </div>

            <div>
                <div className="mb-6 text-xs font-semibold tracking-[0.06em] text-neutral-500">
                    Directores anteriores
                </div>
                <div className="grid gap-px bg-line">
                    {anteriores.map((d) => (
                        <DirigenteAnterior key={d.nome} {...d} />
                    ))}
                </div>
            </div>
        </Section>
    );
}
