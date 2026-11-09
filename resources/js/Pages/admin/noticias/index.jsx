import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import Paginacao from '../../../Components/Paginacao';

export default function Index({ noticias }) {
    const apagar = (n) => {
        if (confirm(`Apagar a notícia "${n.titulo}"?`)) {
            router.delete(`/admin/noticias/${n.id}`);
        }
    };

    return (
        <>
            <Head title="Notícias" />
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold text-preto">Notícias</h1>
                <Link
                    href="/admin/noticias/create"
                    className="rounded-lg bg-amarelo px-5 py-2.5 text-sm font-bold text-preto hover:bg-amarelo-esc"
                >
                    + Nova notícia
                </Link>
            </div>

            <div className="overflow-x-auto rounded-2xl bg-white shadow-md">
                <table className="w-full text-left text-sm">
                    <thead className="bg-preto text-amarelo">
                        <tr>
                            <th className="px-4 py-3">Data</th>
                            <th className="px-4 py-3">Título</th>
                            <th className="px-4 py-3">Estado</th>
                            <th className="px-4 py-3 text-right">Acções</th>
                        </tr>
                    </thead>
                    <tbody>
                        {noticias.data.length === 0 && (
                            <tr>
                                <td colSpan="4" className="px-4 py-8 text-center text-[#666]">
                                    Ainda não há notícias.
                                </td>
                            </tr>
                        )}
                        {noticias.data.map((n) => (
                            <tr key={n.id} className="border-t border-[#eee]">
                                <td className="whitespace-nowrap px-4 py-3">{n.publicada_em.slice(0, 10)}</td>
                                <td className="px-4 py-3 font-semibold text-preto">{n.titulo}</td>
                                <td className="px-4 py-3">
                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                                            n.publicada ? 'bg-green-100 text-green-800' : 'bg-[#eee] text-[#777]'
                                        }`}
                                    >
                                        {n.publicada ? 'Publicada' : 'Rascunho'}
                                    </span>
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 text-right">
                                    <Link
                                        href={`/admin/noticias/${n.id}/edit`}
                                        className="mr-4 font-semibold text-preto hover:text-vermelho"
                                    >
                                        Editar
                                    </Link>
                                    <button
                                        onClick={() => apagar(n)}
                                        className="cursor-pointer font-semibold text-vermelho hover:text-vermelho-esc"
                                    >
                                        Apagar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Paginacao links={noticias.links} />
        </>
    );
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>;