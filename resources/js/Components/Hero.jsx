import { usePage } from '@inertiajs/react';

// Palavras entre *asteriscos* ficam a amarelo, como o "líderes" do protótipo
function destacar(texto) {
    return texto.split(/\*(.+?)\*/g).map((parte, i) =>
        i % 2 ? (
            <em key={i} className="not-italic text-amarelo">
                {parte}
            </em>
        ) : (
            parte
        )
    );
}

export default function Hero() {
    const { definicoes } = usePage().props;

    return (
        <section id="inicio" className="relative overflow-hidden bg-preto text-white">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,222,0,.18),transparent_45%),radial-gradient(circle_at_80%_90%,rgba(217,35,46,.22),transparent_45%)]" />

            <div className="relative mx-auto grid w-[min(1200px,92%)] items-center gap-10 px-4 py-18 text-center lg:grid-cols-[1.15fr_.85fr] lg:text-left">
                <div>
                    {definicoes.hero_titulo && (
                        <h1 className="mb-4 text-[clamp(1.8rem,4vw,3rem)] font-bold leading-tight">
                            {destacar(definicoes.hero_titulo)}
                        </h1>
                    )}
                    {definicoes.hero_texto && (
                        <p className="mx-auto mb-6 max-w-[560px] text-[#d9d9d9] lg:mx-0">{definicoes.hero_texto}</p>
                    )}
                    <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
                        <a
                            href="#cursos"
                            className="rounded-lg bg-amarelo px-6 py-3 font-bold text-preto transition hover:bg-amarelo-esc"
                        >
                            Conhecer os Cursos
                        </a>
                        <a
                            href="#contactos"
                            className="rounded-lg border-2 border-white px-6 py-3 font-bold text-white transition hover:bg-white hover:text-preto"
                        >
                            Fale Connosco
                        </a>
                    </div>
                </div>

                <div className="rounded-2xl border border-amarelo/35 bg-white/5 p-5 text-center">
                    <img
                        src="/assets/logo.png"
                        alt="ITCL - Logótipo oficial"
                        className="mx-auto mb-4 w-[min(320px,80%)] drop-shadow-2xl"
                    />
                    {definicoes.hero_frase && (
                        <blockquote className="border-l-4 border-amarelo pl-3.5 text-left italic text-[#eee]">
                            “{definicoes.hero_frase}”
                        </blockquote>
                    )}
                </div>
            </div>
        </section>
    );
}