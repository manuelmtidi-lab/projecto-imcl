import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function Index({ cursos }) {
    const apagar = (curso) => {
        if (confirm(`Apagar o curso "${curso.nome}"?`)) {
            router.delete(`/admin/cursos/${curso.id}`);
        }
    };

    return (
        <>
            <Head title="Cursos" />
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold text-preto">Cursos</h1>
                <Link
                    href="/admin/cursos/create"
                    className="rounded-lg bg-amarelo px-5 py-2.5 text-sm font-bold text-preto hover:bg-amarelo-esc"
                >
                    + Novo curso
                </Link>
            </div>

            <div className="overflow-x-auto rounded-2xl bg-white shadow-md">
                <table className="w-full text-left text-sm">
                    <thead className="bg-preto text-amarelo">
                        <tr>
                            <th className="px-4 py-3">Ordem</th>
                            <th className="px-4 py-3">Nome</th>
                            <th className="px-4 py-3">Nível</th>
                            <th className="px-4 py-3">Estado</th>
                            <th className="px-4 py-3 text-right">Acções</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cursos.length === 0 && (
                            <tr>
                                <td colSpan="5" className="px-4 py-8 text-center text-[#666]">
                                    Ainda não há cursos.
                                </td>
                            </tr>
                        )}
                        {cursos.map((c) => (
                            <tr key={c.id} className="border-t border-[#eee]">
                                <td className="px-4 py-3">{c.ordem}</td>
                                <td className="px-4 py-3 font-semibold text-preto">{c.nome}</td>
                                <td className="px-4 py-3">{c.nivel}</td>
                                <td className="px-4 py-3">
                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                                            c.activo ? 'bg-green-100 text-green-800' : 'bg-[#eee] text-[#777]'
                                        }`}
                                    >
                                        {c.activo ? 'Visível' : 'Oculto'}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-right">
                                    <Link href={`/admin/cursos/${c.id}/edit`} className="mr-4 font-semibold text-preto hover:text-vermelho">
                                        Editar
                                    </Link>
                                    <button onClick={() => apagar(c)} className="cursor-pointer font-semibold text-vermelho hover:text-vermelho-esc">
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