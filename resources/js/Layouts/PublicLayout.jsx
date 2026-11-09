import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';

const links = [
    ['Início', '/#inicio'],
    ['Sobre', '/#sobre'],
    ['Cursos', '/#cursos'],
    ['Diretores', '/#diretores'],
    ['Professores', '/#professores'],
    ['Alunos', '/#alunos'],
    ['Outorgas', '/#outorgas'],
    ['Notícias', '/#noticias'],
];

export default function PublicLayout({ children }) {
    const { definicoes } = usePage().props;
    const [aberto, setAberto] = useState(false);
    const [mostrarTopo, setMostrarTopo] = useState(false);

    useEffect(() => {
        const onScroll = () => setMostrarTopo(window.scrollY > 500);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <div className="leading-relaxed text-[#333]">
            {/* Barra superior */}
            <div className="bg-preto text-sm text-[#eee]">
                <div className="mx-auto flex w-[min(1200px,92%)] flex-wrap items-center justify-between gap-1 px-4 py-2">
                    <span>📍 Luanda, Angola</span>
                    <span>
                        ✉{' '}
                        <a href={`mailto:${definicoes.email}`} className="text-amarelo">
                            {definicoes.email}
                        </a>{' '}
                        • ☎ {definicoes.telefone}
                    </span>
                </div>
            </div>

            {/* Cabeçalho */}
            <header className="sticky top-0 z-50 bg-white shadow-md">
                <div className="relative mx-auto flex w-[min(1200px,92%)] items-center justify-between px-4 py-2">
                    <a href="/#inicio" className="flex items-center gap-3">
                        <img src="/assets/logo.png" alt="Logo ITCL" className="w-[74px]" />
                        <span>
                            <strong className="block text-lg text-preto">ITCL</strong>
                            <small className="font-semibold tracking-wide text-vermelho">
                                Instituto Técnico Comercial de Luanda
                            </small>
                        </span>
                    </a>

                    <button
                        onClick={() => setAberto(!aberto)}
                        className="cursor-pointer text-3xl text-preto lg:hidden"
                        aria-label="Menu"
                    >
                        ☰
                    </button>

                    <nav
                        className={`absolute left-0 right-0 top-full bg-preto lg:static lg:block lg:bg-transparent ${
                            aberto ? 'block' : 'hidden'
                        }`}
                    >
                        <ul className="flex flex-col gap-1 p-4 lg:flex-row lg:items-center lg:gap-6 lg:p-0">
                            {links.map(([nome, href]) => (
                                <li key={href}>
                                    <a
                                        href={href}
                                        onClick={() => setAberto(false)}
                                        className="group relative block px-4 py-2 text-sm font-semibold text-white hover:text-vermelho lg:px-1 lg:py-1 lg:text-preto"
                                    >
                                        {nome}
                                        <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-amarelo transition-all duration-300 group-hover:w-full lg:bg-vermelho" />
                                    </a>
                                </li>
                            ))}
                            <li>
                                <a
                                    href="/#contactos"
                                    onClick={() => setAberto(false)}
                                    className="block rounded-md bg-vermelho px-4 py-2 text-center text-sm font-semibold text-white hover:bg-vermelho-esc"
                                >
                                    Contactos
                                </a>
                            </li>
                        </ul>
                    </nav>
                </div>
            </header>

            <main>{children}</main>

            {/* Rodapé */}
            <footer className="bg-preto text-[#bbb]">
                <div className="mx-auto grid w-[min(1200px,92%)] gap-8 px-4 py-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
                    <div>
                        <img
                            src="/assets/logo.png"
                            alt="ITCL"
                            className="mb-4 w-[120px] rounded-lg bg-white p-1.5"
                        />
                        <p className="text-sm">
                            Instituto Técnico Comercial de Luanda — Educação técnica de qualidade desde a fundação.
                        </p>
                    </div>
                    <div>
                        <h4 className="mb-4 font-bold text-amarelo">Navegação</h4>
                        <ul className="space-y-2 text-sm">
                            {links.slice(1, 6).map(([nome, href]) => (
                                <li key={href}><a href={href} className="hover:text-amarelo">{nome}</a></li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="mb-4 font-bold text-amarelo">Informações</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="/#outorgas" className="hover:text-amarelo">Outorgas de finalistas</a></li>
                            <li><a href="/#noticias" className="hover:text-amarelo">Notícias</a></li>
                            <li><a href="/#contactos" className="hover:text-amarelo">Contactos</a></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-[#2a2a2a] p-4 text-center text-xs text-[#777]">
                    © {new Date().getFullYear()} Instituto Técnico Comercial de Luanda. Todos os direitos reservados.
                </div>
            </footer>

            {/* Voltar ao topo */}
            <a
                href="#inicio"
                aria-label="Voltar ao topo"
                className={`fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-vermelho text-xl text-white shadow-lg transition-opacity ${
                    mostrarTopo ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
            >
                ↑
            </a>
        </div>
    );
}