import { Head } from '@inertiajs/react';
import PublicLayout from '../../Layouts/PublicLayout';
import TituloSecao from '../../Components/TituloSecao';
import CartaoNoticia from '../../Components/CartaoNoticia';
import Paginacao from '../../Components/Paginacao';

export default function Index({ noticias }) {
    return (
        <>
            <Head title="Notícias" />
            <section className="bg-cinza-claro py-16">
                <div className="mx-auto w-[min(1200px,92%)]">
                    <TituloSecao tag="Actualidade" titulo="Notícias & Eventos" />
                    {noticias.data.length === 0 ? (
                        <p className="text-center text-[#666]">Em breve.</p>
                    ) : (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {noticias.data.map((n) => (
                                <CartaoNoticia key={n.id} n={n} />
                            ))}
                        </div>
                    )}
                    <Paginacao links={noticias.links} />
                </div>
            </section>
        </>
    );
}

Index.layout = (page) => <PublicLayout>{page}</PublicLayout>;