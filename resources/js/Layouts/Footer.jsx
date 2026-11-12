import Container from "../Components/ui/Container";
import Logo from "../Components/ui/Logo";
import FooterColumn from "./FooterColumn";
import FooterContactos from "./FooterContactos";
import {
    redesSociais,
    linksEscola,
    linksAlunos,
    linksLegais,
} from "../data/footer";

export default function Footer() {
    return (
        <footer id="contacto" className="bg-[#111] pt-18 text-white">
            <Container>
                <div className="grid grid-cols-1 gap-12 border-b border-[#2a2a2a] pb-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
                    <div>
                        <Logo className="mb-6 h-12.5 brightness-120" />
                        <p className="mb-6 max-w-75 text-sm leading-[1.8] text-neutral-500">
                            Instituto Técnico Comercial de Luanda — formando
                            profissionais qualificados para o desenvolvimento de
                            Angola desde 1965.
                        </p>
                        <div className="flex gap-3">
                            {redesSociais.map((s) => (
                                <a
                                    key={s}
                                    href="#"
                                    className="rounded-xs border border-neutral-700 px-3 py-1.5 text-[11px] text-neutral-500 transition-colors hover:border-brand-yellow"
                                >
                                    {s}
                                </a>
                            ))}
                        </div>
                    </div>

                    <FooterColumn titulo="Escola" links={linksEscola} />
                    <FooterColumn titulo="Alunos" links={linksAlunos} />
                    <FooterContactos />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 py-6">
                    <div className="text-[13px] text-neutral-600">
                        © {new Date().getFullYear()} Instituto Técnico Comercial
                        de Luanda. Todos os direitos reservados.
                    </div>
                    <div className="flex gap-6">
                        {linksLegais.map((item) => (
                            <a
                                key={item}
                                href="#"
                                className="text-[13px] text-neutral-600 transition-colors hover:text-white"
                            >
                                {item}
                            </a>
                        ))}
                    </div>
                </div>
            </Container>
        </footer>
    );
}
