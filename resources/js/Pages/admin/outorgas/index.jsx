import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import Paginacao from '../../../Components/Paginacao';

export default function Index({ outorgas }) {
    const apagar = (o) => {
        if (confirm(`Apagar a outorga "${o.legenda}"?`)) {
            router.delete(`/admin/outorgas/${o.id}`);
        }
    };

    return (
        <>
            <Head title="Outorgas" />
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold text-preto">Outorgas</h1>
                <Link
                    href="/admin/outorgas/create"
                    className="rounded-lg bg-amarelo px-5 py-2.5 text-sm font-bold text-preto hover:bg-amarelo-esc"
                >
                    + Nova outorga
                </Link>
            </div>

            <div className="overflow-x-auto rounded-2xl bg-white shadow-md">
                <table className="w-full text-left text-sm">
                    <thead className="bg-preto text-amarelo">
                        <tr>
                            <th className="px-4 py-3">Foto</th>
                            <th className="px-4 py-3">Ano</th>
                            <th className="px-4 py-3">Legenda</th>
                            <th className="px-4 py-3 text-right">Acções</th>
                        </tr>
                    </thead>
                    <tbody>
                        {outorgas.data.length === 0 && (
                            <tr>
                                <td colSpan="4" className="px-4 py-8 text-center text-[#666]">
                                    Ainda não há outorgas.
                                </td>
                            </tr>
                        )}
                        {outorgas.data.map((o) => (
                            <tr key={o.id} className="border-t border-[#eee]">
                                <td className="px-4 py-3">
                                    <img src={`/storage/${o.foto}`} alt="" className="h-12 w-20 rounded-lg object-cover" />
                                </td>
                                <td className="px-4 py-3 font-semibold text-preto">{o.ano}</td>
                                <td className="px-4 py-3">{o.legenda}</td>
                                <td className="whitespace-nowrap px-4 py-3 text-right">
                                    <Link
                                        href={`/admin/outorgas/${o.id}/edit`}
                                        className="mr-4 font-semibold text-preto hover:text-vermelho"
                                    >
                                        Editar
                                    </Link>
                                    <button
                                        onClick={() => apagar(o)}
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

            <Paginacao links={outorgas.links} />
        </>
    );
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>;