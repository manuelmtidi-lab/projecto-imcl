import { Link, router, usePage } from '@inertiajs/react';

const links = [
  { href: '/admin', label: 'Dashboard', exact: true },
  { href: '/admin/noticias', label: 'Notícias' },
  { href: '/admin/paginas', label: 'Páginas' },
];

export default function AdminLayout({ children }) {
  const { url } = usePage();
  const caminho = url.split('?')[0];

  const ativo = l => (l.exact ? caminho === l.href : caminho.startsWith(l.href));

  return (
    <div className="min-h-screen flex bg-gray-100 text-gray-800">
      <aside className="w-60 bg-gray-900 text-gray-200 flex flex-col">
        <div className="px-6 py-5 text-lg font-bold text-white border-b border-gray-700">
          Administração
        </div>

        <nav className="flex-1 p-3 grid gap-1 content-start">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className={`px-3 py-2 rounded ${
                ativo(l) ? 'bg-blue-800 text-white' : 'hover:bg-gray-800'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/" className="px-3 py-2 rounded hover:bg-gray-800">
            Ver o site ↗
          </Link>
        </nav>

        <button
          onClick={() => router.post('/logout')}
          className="m-3 px-3 py-2 rounded text-left text-red-300 hover:bg-gray-800"
        >
          Sair
        </button>
      </aside>

      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}