import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import Paginacao from '../../../Components/Paginacao';

const areas = { comercial: 'Área Comercial', contab: 'Contabilidade', info: 'Informática' };

export default function Index({ professores }) {
    const apagar = (p) => {
        if (confirm(`Apagar o professor "${p.nome}"?`)) {
            router.delete(`/admin/professores/${p.id}`);
        }
    };

    return (
        <>
            <Head title="Professores" />
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold text-preto">Professores</h1>
                <Link
                    href="/admin/professores/create"
                    className="rounded-lg bg-amarelo px-5 py-2.5 text-sm font-bold text-preto hover:bg-amarelo-esc"
                >
                    + Novo professor
                </Link>
            </div>

            <div className="overflow-x-auto rounded-2xl bg-white shadow-md">
                <table className="w-full text-left text-sm">
                    <thead className="bg-preto text-amarelo">
                        <tr>
                            <th className="px-4 py-3">Foto</th>
                            <th className="px-4 py-3">Nome</th>
                            <th className="px-4 py-3">Disciplina</th>
                            <th className="px-4 py-3">Área</th>
                            <th className="px-4 py-3">Destaque</th>
                            <th className="px-4 py-3 text-right">Acções</th>
                        </tr>
                    </thead>
                    <tbody>
                        {professores.data.length === 0 && (
                            <tr>
                                <td colSpan="6" className="px-4 py-8 text-center text-[#666]">
                                    Ainda não há professores.
                                </td>
                            </tr>
                        )}
                        {professores.data.map((p) => (
                            <tr key={p.id} className="border-t border-[#eee]">
                                <td className="px-4 py-3">
                                    {p.foto ? (
                                        <img src={`/storage/${p.foto}`} alt="" className="h-10 w-10 rounded-full object-cover" />
                                    ) : (
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-vermelho text-sm font-bold text-white">
                                            {p.nome.slice(0, 1).toUpperCase()}
                                        </div>
                                    )}
                                </td>
                                <td className="px-4 py-3 font-semibold text-preto">{p.nome}</td>
                                <td className="px-4 py-3">{p.disciplina}</td>
                                <td className="px-4 py-3">{areas[p.area] ?? p.area}</td>
                                <td className="px-4 py-3">
                                    {p.melhor && (
                                        <span className="rounded-full bg-amarelo px-3 py-1 text-xs font-extrabold text-preto">
                                            ★ Melhor
                                        </span>
                                    )}
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 text-right">
                                    <Link
                                        href={`/admin/professores/${p.id}/edit`}
                                        className="mr-4 font-semibold text-preto hover:text-vermelho"
                                    >
                                        Editar
                                    </Link>
                                    <button
                                        onClick={() => apagar(p)}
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

            <Paginacao links={professores.links} />
        </>
    );
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>;