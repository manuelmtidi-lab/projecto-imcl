import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function Show({ mensagem: m }) {
    const apagar = () => {
        if (confirm('Apagar esta mensagem?')) {
            router.delete(`/admin/mensagens/${m.id}`);
        }
    };

    const responder = `mailto:${m.email}?subject=${encodeURIComponent('Re: ' + m.assunto)}`;

    return (
        <>
            <Head title="Mensagem" />
            <Link href="/admin/mensagens" className="mb-4 inline-block text-sm font-semibold text-preto hover:text-vermelho">
                ← Voltar às mensagens
            </Link>

            <div className="max-w-2xl rounded-2xl bg-white p-6 shadow-md">
                <h1 className="mb-1 text-xl font-bold text-preto">{m.assunto}</h1>
                <p className="mb-5 text-sm text-[#666]">
                    De <strong>{m.nome}</strong> ({m.email}) em{' '}
                    {new Date(m.created_at).toLocaleString('pt-AO', { dateStyle: 'long', timeStyle: 'short' })}
                </p>

                <div className="mb-6 whitespace-pre-wrap rounded-lg border-l-4 border-amarelo bg-cinza-claro p-4">
                    {m.mensagem}
                </div>

                <div className="flex gap-3">
                    <a
                        href={responder}
                        className="rounded-lg bg-amarelo px-6 py-2.5 font-bold text-preto hover:bg-amarelo-esc"
                    >
                        Responder por e-mail
                    </a>
                    <button
                        onClick={apagar}
                        className="cursor-pointer rounded-lg border-2 border-vermelho px-6 py-2.5 font-bold text-vermelho hover:bg-vermelho hover:text-white"
                    >
                        Apagar
                    </button>
                </div>
            </div>
        </>
    );
}

Show.layout = (page) => <AdminLayout>{page}</AdminLayout>;