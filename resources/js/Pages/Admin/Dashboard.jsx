import { Link } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';

function Cartao({ titulo, valor }) {
  return (
    <div className="bg-white rounded-lg shadow p-5">
      <p className="text-sm text-gray-500">{titulo}</p>
      <p className="text-3xl font-bold mt-1">{valor}</p>
    </div>
  );
}

export default function Dashboard({ stats, recentes }) {
  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <Cartao titulo="Notícias" valor={stats.noticias} />
        <Cartao titulo="Publicadas" valor={stats.publicadas} />
        <Cartao titulo="Rascunhos" valor={stats.rascunhos} />
        <Cartao titulo="Páginas" valor={stats.paginas} />
      </div>

      <div className="bg-white rounded-lg shadow p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-lg">Últimas notícias</h2>
          <Link href="/admin/noticias/create" className="bg-blue-900 text-white px-3 py-1 rounded text-sm">
            + Nova notícia
          </Link>
        </div>

        {recentes.length === 0 ? (
          <p className="text-gray-500">Ainda não há notícias.</p>
        ) : (
          <ul className="divide-y">
            {recentes.map(n => (
              <li key={n.id} className="py-2 flex items-center justify-between">
                <Link href={`/admin/noticias/${n.id}/edit`} className="hover:underline">
                  {n.titulo}
                </Link>
                <span className="text-xs text-gray-500">
                  {n.publicado_em ? 'Publicada' : 'Rascunho'}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

Dashboard.layout = page => <AdminLayout>{page}</AdminLayout>;