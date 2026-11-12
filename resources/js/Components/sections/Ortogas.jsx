import Section from "../ui/Section";
import SectionHeader from "../ui/SectionHeader";
import PremioCard from "./PremioCard";
import { premios } from "../../data/premios";

export default function Ortogas() {
    return (
        <Section id="ortogas" className="bg-ink">
            <SectionHeader
                dark
                eyebrow="Reconhecimentos"
                title="Ortogas & distinções"
            />

            <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-0.5 bg-neutral-800">
                {premios.map((p) => (
                    <PremioCard key={p.ano} {...p} />
                ))}
            </div>
        </Section>
    );
}