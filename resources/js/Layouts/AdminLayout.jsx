import { Link, router, usePage } from '@inertiajs/react';

const menu = [
    ['Painel', '/admin'],
    ['Cursos', '/admin/cursos'],
    ['Notícias', '/admin/noticias'],
    ['Professores', '/admin/professores'],
    ['Alunos', '/admin/alunos'],
    ['Directores', '/admin/directores'],
['Outorgas', '/admin/outorgas'],
['Definições', '/admin/definicoes'],
['Mensagens', '/admin/mensagens'],
];

export default function AdminLayout({ children }) {
    const { flash, auth } = usePage().props;
    const atual = usePage().url;

    return (
        <div className="flex min-h-screen bg-cinza-claro">
            <aside className="flex w-60 shrink-0 flex-col bg-preto text-white">
                <div className="border-b border-white/10 p-5">
                    <strong className="block text-lg text-amarelo">ITCL</strong>
                    <small className="text-[#aaa]">Painel de administração</small>
                </div>

                <nav className="flex-1 p-3">
                    {menu.map(([nome, href]) => {
                        const ativo = href === '/admin' ? atual === '/admin' : atual.startsWith(href);
                        return (
                            <Link
                                key={href}
                                href={href}
                                className={`mb-1 block rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                                    ativo ? 'bg-amarelo text-preto' : 'text-white hover:bg-white/10'
                                }`}
                            >
                                {nome}
                            </Link>
                        );
                    })}
                    <a href="/" target="_blank" className="mt-4 block px-4 py-2 text-sm text-[#aaa] hover:text-amarelo">
                        Ver site ↗
                    </a>
                </nav>

                <div className="border-t border-white/10 p-4 text-sm">
                    <div className="mb-2 truncate text-[#ccc]">{auth.user?.name}</div>
                    <button
                        onClick={() => router.post('/admin/logout')}
                        className="cursor-pointer font-semibold text-vermelho hover:text-white"
                    >
                        Terminar sessão
                    </button>
                </div>
            </aside>

            <main className="flex-1 p-8">
                {flash?.sucesso && (
                    <div className="mb-6 rounded-lg bg-green-100 px-4 py-3 text-sm font-semibold text-green-800">
                        {flash.sucesso}
                    </div>
                )}
                {children}
            </main>
        </div>
    );
}