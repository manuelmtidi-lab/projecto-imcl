import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function Index({ directores }) {
    const apagar = (d) => {
        if (confirm(`Apagar o director "${d.nome}"?`)) {
            router.delete(`/admin/directores/${d.id}`);
        }
    };

    return (
        <>
            <Head title="Directores" />
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold text-preto">Directores</h1>
                <Link
                    href="/admin/directores/create"
                    className="rounded-lg bg-amarelo px-5 py-2.5 text-sm font-bold text-preto hover:bg-amarelo-esc"
                >
                    + Novo director
                </Link>
            </div>

            <div className="overflow-x-auto rounded-2xl bg-white shadow-md">
                <table className="w-full text-left text-sm">
                    <thead className="bg-preto text-amarelo">
                        <tr>
                            <th className="px-4 py-3">Foto</th>
                            <th className="px-4 py-3">Nome</th>
                            <th className="px-4 py-3">Cargo</th>
                            <th className="px-4 py-3">Período</th>
                            <th className="px-4 py-3 text-right">Acções</th>
                        </tr>
                    </thead>
                    <tbody>
                        {directores.length === 0 && (
                            <tr>
                                <td colSpan="5" className="px-4 py-8 text-center text-[#666]">
                                    Ainda não há directores.
                                </td>
                            </tr>
                        )}
                        {directores.map((d) => (
                            <tr key={d.id} className="border-t border-[#eee]">
                                <td className="px-4 py-3">
                                    {d.foto ? (
                                        <img src={`/storage/${d.foto}`} alt="" className="h-10 w-10 rounded-full object-cover" />
                                    ) : (
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-vermelho text-sm font-bold text-white">
                                            {d.nome.slice(0, 1).toUpperCase()}
                                        </div>
                                    )}
                                </td>
                                <td className="px-4 py-3 font-semibold text-preto">{d.nome}</td>
                                <td className="px-4 py-3">
                                    {d.actual ? (
                                        <span className="rounded-full bg-amarelo px-3 py-1 text-xs font-extrabold text-preto">
                                            Actual
                                        </span>
                                    ) : (
                                        'Ex-Director'
                                    )}
                                </td>
                                <td className="px-4 py-3">
                                    {d.actual ? (d.inicio ? `Desde ${d.inicio}` : '—') : d.inicio && d.fim ? `${d.inicio} – ${d.fim}` : '—'}
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 text-right">
                                    <Link
                                        href={`/admin/directores/${d.id}/edit`}
                                        className="mr-4 font-semibold text-preto hover:text-vermelho"
                                    >
                                        Editar
                                    </Link>
                                    <button
                                        onClick={() => apagar(d)}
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
        </>
    );
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>;