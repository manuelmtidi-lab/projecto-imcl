import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import Paginacao from '../../../Components/Paginacao';

export default function Index({ alunos }) {
    const apagar = (a) => {
        if (confirm(`Apagar o aluno "${a.nome}"?`)) {
            router.delete(`/admin/alunos/${a.id}`);
        }
    };

    return (
        <>
            <Head title="Alunos" />
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold text-preto">Alunos</h1>
                <Link
                    href="/admin/alunos/create"
                    className="rounded-lg bg-amarelo px-5 py-2.5 text-sm font-bold text-preto hover:bg-amarelo-esc"
                >
                    + Novo aluno
                </Link>
            </div>

            <div className="overflow-x-auto rounded-2xl bg-white shadow-md">
                <table className="w-full text-left text-sm">
                    <thead className="bg-preto text-amarelo">
                        <tr>
                            <th className="px-4 py-3">Foto</th>
                            <th className="px-4 py-3">Nome</th>
                            <th className="px-4 py-3">Curso</th>
                            <th className="px-4 py-3">Classe</th>
                            <th className="px-4 py-3">Ano lectivo</th>
                            <th className="px-4 py-3">Destaque</th>
                            <th className="px-4 py-3 text-right">Acções</th>
                        </tr>
                    </thead>
                    <tbody>
                        {alunos.data.length === 0 && (
                            <tr>
                                <td colSpan="7" className="px-4 py-8 text-center text-[#666]">
                                    Ainda não há alunos.
                                </td>
                            </tr>
                        )}
                        {alunos.data.map((a) => (
                            <tr key={a.id} className="border-t border-[#eee]">
                                <td className="px-4 py-3">
                                    {a.foto ? (
                                        <img src={`/storage/${a.foto}`} alt="" className="h-10 w-10 rounded-full object-cover" />
                                    ) : (
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-vermelho text-sm font-bold text-white">
                                            {a.nome.slice(0, 1).toUpperCase()}
                                        </div>
                                    )}
                                </td>
                                <td className="px-4 py-3 font-semibold text-preto">{a.nome}</td>
                                <td className="px-4 py-3">{a.curso}</td>
                                <td className="px-4 py-3">{a.classe}</td>
                                <td className="px-4 py-3">{a.ano_lectivo}</td>
                                <td className="px-4 py-3">
                                    {a.melhor && (
                                        <span className="rounded-full bg-amarelo px-3 py-1 text-xs font-extrabold text-preto">
                                            ★ Melhor
                                        </span>
                                    )}
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 text-right">
                                    <Link
                                        href={`/admin/alunos/${a.id}/edit`}
                                        className="mr-4 font-semibold text-preto hover:text-vermelho"
                                    >
                                        Editar
                                    </Link>
                                    <button
                                        onClick={() => apagar(a)}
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

            <Paginacao links={alunos.links} />
        </>
    );
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>;