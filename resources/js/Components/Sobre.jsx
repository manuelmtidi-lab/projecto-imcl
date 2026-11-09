import { usePage } from '@inertiajs/react';

export default function Sobre() {
    const { definicoes } = usePage().props;
    const destaques = (definicoes.sobre_destaques || '')
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);

    return (
        <section id="sobre" className="bg-cinza-claro py-16">
            <div className="mx-auto grid w-[min(1200px,92%)] items-center gap-12 lg:grid-cols-2">
                <div>
                    <h2 className="mb-4 text-3xl font-bold text-preto">
                        {definicoes.sobre_titulo || 'Sobre o ITCL'}
                    </h2>
                    {definicoes.sobre_texto && <p>{definicoes.sobre_texto}</p>}
                    {destaques.length > 0 && (
                        <ul className="mt-5">
                            {destaques.map((d, i) => (
                                <li key={i} className="border-b border-[#e5e5e5] py-2">
                                    <span className="mr-2 font-extrabold text-vermelho">✔</span>
                                    {d}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                <img
                    src="/assets/logo.png"
                    alt="Identidade visual do ITCL"
                    className="rounded-2xl shadow-xl"
                />
            </div>
        </section>
    );
}