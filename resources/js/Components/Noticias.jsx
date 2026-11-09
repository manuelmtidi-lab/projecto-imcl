import { Link } from '@inertiajs/react';
import TituloSecao from './TituloSecao';
import CartaoNoticia from './CartaoNoticia';

export default function Noticias({ noticias }) {
    return (
        <section id="noticias" className="bg-cinza-claro py-16">
            <div className="mx-auto w-[min(1200px,92%)]">
                <TituloSecao tag="Actualidade" titulo="Notícias & Eventos" />
                {noticias.length === 0 ? (
                    <p className="text-center text-[#666]">Em breve.</p>
                ) : (
                    <>
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {noticias.map((n) => (
                                <CartaoNoticia key={n.id} n={n} />
                            ))}
                        </div>
                        <div className="mt-10 text-center">
                            <Link
                                href="/noticias"
                                className="rounded-lg border-2 border-preto px-6 py-3 font-bold text-preto transition hover:bg-preto hover:text-amarelo"
                            >
                                Ver todas as notícias
                            </Link>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}