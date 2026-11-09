import { Head, Link } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';

const cartoes = [
    ['cursos', 'Cursos', '/admin/cursos'],
    ['professores', 'Professores', null],
    ['alunos', 'Alunos', null],
    ['noticias', 'Notícias', '/admin/noticias'],
    ['mensagens_novas', 'Mensagens por ler', '/admin/mensagens'],
];

export default function Painel({ totais }) {
    return (
        <>
            <Head title="Painel" />
            <h1 className="mb-6 text-2xl font-bold text-preto">Painel</h1>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {cartoes.map(([chave, rotulo, href]) => {
                    const conteudo = (
                        <div className="rounded-2xl border-l-[5px] border-amarelo bg-white p-5 shadow-md">
                            <div className="text-3xl font-extrabold text-preto">{totais[chave]}</div>
                            <div className="text-sm font-semibold text-[#666]">{rotulo}</div>
                        </div>
                    );
                    return href ? (
                        <Link key={chave} href={href}>{conteudo}</Link>
                    ) : (
                        <div key={chave}>{conteudo}</div>
                    );
                })}
            </div>
        </>
    );
}

Painel.layout = (page) => <AdminLayout>{page}</AdminLayout>;