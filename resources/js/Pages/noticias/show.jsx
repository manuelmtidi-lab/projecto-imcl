import { Head, Link } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';
import { formatarData } from '../../lib/data';

export default function Show({ noticia, outras }) {
    return (
        <>
            <Head title={noticia.titulo}>
                <meta name="description" content={noticia.resumo} />
            </Head>

            <article className="bg-white py-16">
                <div className="mx-auto w-[min(780px,92%)]">
                    <Link href="/noticias" className="mb-6 inline-block text-sm font-semibold text-vermelho hover:text-vermelho-esc">
                        ← Todas as notícias
                    </Link>

                    <div className="mb-2 text-xs font-bold uppercase tracking-wider text-vermelho">
                        {formatarData(noticia.publicada_em)}
                    </div>
                    <h1 className="mb-6 text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold leading-tight text-preto">
                        {noticia.titulo}
                    </h1>

                    {noticia.imagem && (
                        <img
                            src={`/storage/${noticia.imagem}`}
                            alt={noticia.titulo}
                            className="mb-8 max-h-[420px] w-full rounded-2xl object-cover shadow-lg"
                        />
                    )}

                    <p className="mb-6 text-lg font-semibold text-[#444]">{noticia.resumo}</p>

                    {noticia.conteudo && <div className="whitespace-pre-line leading-relaxed">{noticia.conteudo}</div>}
                </div>
            </article>

            {outras.length > 0 && (
                <section className="bg-cinza-claro py-12">
                    <div className="mx-auto w-[min(780px,92%)]">
                        <h2 className="mb-4 text-lg font-bold text-preto">Outras notícias</h2>
                        <ul className="space-y-2">
                            {outras.map((o) => (
                                <li key={o.id}>
                                    <Link href={`/noticias/${o.slug}`} className="font-semibold text-preto hover:text-vermelho">
                                        {o.titulo}
                                    </Link>
                                    <small className="ml-2 text-[#777]">{formatarData(o.publicada_em)}</small>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}
        </>
    );
}

Show.layout = (page) => <PublicLayout>{page}</PublicLayout>;