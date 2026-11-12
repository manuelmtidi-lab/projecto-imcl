import Container from "../Components/ui/Container";
import Logo from "../Components/ui/Logo";
import { navLinks } from "../data/navLinks";

export default function Nav() {
    return (
        <nav className="fixed inset-x-0 top-0 border-b z-100 border-line bg-paper/95 backdrop-blur-md">
            <Container className="flex items-center justify-between h-17">
                <Logo />

                <ul className="items-center hidden gap-8 md:flex">
                    {navLinks.map((l) => (
                        <li key={l}>
                            <a
                                href={`#${l.toLowerCase()}`}
                                className="text-[13.5px] font-medium tracking-[0.01em] text-neutral-700 transition-colors hover:text-ink"
                            >
                                {l}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a
                            href="#contacto"
                            className="rounded-sm bg-brand-red px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-brand-red-dark"
                        >
                            Candidatar-se
                        </a>
                    </li>
                </ul>
            </Container>
        </nav>
    );
}
