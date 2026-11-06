import { Link, router } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

export default function Index({ paginas }) {
  function apagar(id) {
    if (confirm('Apagar esta página?')) {
      router.delete(`/admin/paginas/${id}`);
    }
  }

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Páginas</h1>
        <Link href="/admin/paginas/create" className="bg-blue-900 text-white px-4 py-2 rounded">
          + Nova página
        </Link>
      </div>

      <table className="w-full bg-white rounded-lg shadow overflow-hidden">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-3">Título</th>
            <th className="p-3">Endereço</th>
            <th className="p-3">Estado</th>
            <th className="p-3">Acções</th>
          </tr>
        </thead>
        <tbody>
          {paginas.map(p => (
            <tr key={p.id} className="border-t">
              <td className="p-3">{p.titulo}</td>
              <td className="p-3">/p/{p.slug}</td>
              <td className="p-3">{p.publicada ? 'Publicada' : 'Rascunho'}</td>
              <td className="p-3 flex gap-3">
                <Link href={`/admin/paginas/${p.id}/edit`} className="text-blue-700">Editar</Link>
                <button onClick={() => apagar(p.id)} className="text-red-600">Apagar</button>
              </td>
            </tr>
          ))}
          {paginas.length === 0 && (
            <tr>
              <td colSpan="4" className="p-4 text-gray-500">Ainda não há páginas.</td>
            </tr>
          )}
        </tbody>
      </table>
    </>
  );
}

Index.layout = page => <AdminLayout>{page}</AdminLayout>;