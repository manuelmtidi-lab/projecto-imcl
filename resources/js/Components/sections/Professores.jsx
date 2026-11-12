import Section from "../ui/Section";
import SectionHeader from "../ui/SectionHeader";
import ProfessorCard from "./ProfessorCard";
import { professores } from "../../data/professores";

export default function Professores() {
    return (
        <Section id="professores" className="bg-paper">
            <SectionHeader
                eyebrow="Corpo Docente"
                title="Os nossos professores"
                description="Um corpo docente experiente, formado em universidades nacionais e internacionais, comprometido com a qualidade do ensino."
            />

            <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-6">
                {professores.map((p) => (
                    <ProfessorCard key={p.nome} {...p} />
                ))}
            </div>

            <p className="mt-10 text-sm text-center text-neutral-400">
                + 180 docentes activos em todos os departamentos
            </p>
        </Section>
    );
}
