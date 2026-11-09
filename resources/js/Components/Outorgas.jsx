import { useEffect, useState } from 'react';
import TituloSecao from './TituloSecao';

const src = (o) => (o.foto ? `/storage/${o.foto}` : '/assets/logo.png');

export default function Outorgas({ outorgas }) {
    const [aberta, setAberta] = useState(null);

    useEffect(() => {
        const fechar = (e) => e.key === 'Escape' && setAberta(null);
        window.addEventListener('keydown', fechar);
        return () => window.removeEventListener('keydown', fechar);
    }, []);

    return (
        <section id="outorgas" className="bg-white py-16">
            <div className="mx-auto w-[min(1200px,92%)]">
                <TituloSecao
                    tag="Momentos Históricos"
                    titulo="Galeria das Outorgas de Finalistas"
                    texto="A celebração do esforço e da conquista. Clique nas imagens para ampliar."
                />
                {outorgas.length === 0 ? (
                    <p className="text-center text-[#666]">Em breve.</p>
                ) : (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {outorgas.map((o) => (
                            <div
                                key={o.id}
                                onClick={() => setAberta(src(o))}
                                className="group relative h-[230px] cursor-pointer overflow-hidden rounded-xl"
                            >
                                <img
                                    src={src(o)}
                                    alt={o.legenda}
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.07]"
                                />
                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3.5 pb-3 pt-8 text-sm font-semibold text-white">
                                    {o.legenda}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {aberta && (
                <div
                    onClick={() => setAberta(null)}
                    className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/85 p-4"
                >
                    <span className="absolute right-6 top-4 cursor-pointer text-4xl text-white">&times;</span>
                    <img
                        src={aberta}
                        alt=""
                        onClick={(e) => e.stopPropagation()}
                        className="max-h-[85vh] max-w-[min(900px,95vw)] rounded-xl"
                    />
                </div>
            )}
        </section>
    );
}