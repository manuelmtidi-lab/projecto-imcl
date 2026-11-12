import { useState } from "react";
import Section from "../ui/Section";
import SectionHeader from "../ui/SectionHeader";
import CursoTabs from "./CursoTabs";
import CursoLista from "./CursoLista";
import { cursos } from "../../data/cursos";

export default function Cursos() {
    const [activo, setActivo] = useState(0);

    return (
        <Section id="cursos" className="bg-paper">
            <SectionHeader
                eyebrow="Oferta Formativa"
                title="Cursos que leccionamos"
            />

            <div className="grid gap-0.5 bg-line-strong lg:grid-cols-[280px_1fr]">
                <CursoTabs
                    cursos={cursos}
                    activo={activo}
                    onChange={setActivo}
                />
                <CursoLista curso={cursos[activo]} />
            </div>
        </Section>
    );
}