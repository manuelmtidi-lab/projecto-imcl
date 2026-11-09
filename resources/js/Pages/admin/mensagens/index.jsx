import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import Paginacao from '../../../Components/Paginacao';

const data = (iso) => new Date(iso).toLocaleString('pt-AO', { dateStyle: 'short', timeStyle: 'short' });

export default function Index({ mensagens }) {
    const apagar = (m) => {
        if (confirm(`Apagar a mensagem de "${m.nome}"?`)) {
            router.delete(`/admin/mensagens/${m.id}`);
        }
    };

    return (
        <>
            <Head title="Mensagens" />
            <h1 className="mb-6 text-2xl font-bold text-preto">Mensagens</h1>

            <div className="overflow-x-auto rounded-2xl bg-white shadow-md">
                <table className="w-full text-left text-sm">
                    <thead className="bg-preto text-amarelo">
                        <tr>
                            <th className="w-8 px-4 py-3"></th>
                            <th className="px-4 py-3">De</th>
                            <th className="px-4 py-3">Assunto</th>
                            <th className="px-4 py-3">Recebida</th>
                            <th className="px-4 py-3 text-right">Acções</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mensagens.data.length === 0 && (
                            <tr>
                                <td colSpan="5" className="px-4 py-8 text-center text-[#666]">
                                    Ainda não há mensagens.
                                </td>
                            </tr>
                        )}
                        {mensagens.data.map((m) => (
                            <tr key={m.id} className={`border-t border-[#eee] ${m.lida ? '' : 'bg-amarelo/15 font-semibold'}`}>
                                <td className="px-4 py-3">
                                    {!m.lida && <span className="block h-2.5 w-2.5 rounded-full bg-vermelho" title="Por ler" />}
                                </td>
                                <td className="px-4 py-3 text-preto">
                                    {m.nome}
                                    <small className="block font-normal text-[#777]">{m.email}</small>
                                </td>
                                <td className="px-4 py-3">{m.assunto}</td>
                                <td className="whitespace-nowrap px-4 py-3">{data(m.created_at)}</td>
                                <td className="whitespace-nowrap px-4 py-3 text-right">
                                    <Link href={`/admin/mensagens/${m.id}`} className="mr-4 font-semibold text-preto hover:text-vermelho">
                                        Ler
                                    </Link>
                                    <button
                                        onClick={() => apagar(m)}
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

            <Paginacao links={mensagens.links} />
        </>
    );
}

Index.layout = (page) => <AdminLayout>{page}</AdminLayout>;