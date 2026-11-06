import { Head, Link } from '@inertiajs/react';
import PublicLayout from '../Layouts/PublicLayout';

export default function Home({ ultimas }) {
  return (
    <>
      <Head title="Início" />

      <section className="bg-blue-900 text-white rounded-lg p-10 mb-10">
        <h1 className="text-3xl font-bold">Bem-vindo à Nome da Instituição</h1>
        <p className="mt-2 text-blue-100">Serviço público ao serviço do cidadão.</p>
      </section>
A
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Últimas notícias</h2>
        <Link href="/noticias" className="text-blue-700 hover:underline">Ver todas →</Link>
      </div>

      {ultimas.length === 0 ? (
        <p className="text-gray-500">Ainda não há notícias publicadas.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {ultimas.map(n => (
            <Link
              key={n.id}
              href={`/noticias/${n.slug}`}
              className="bg-white rounded-lg shadow hover:shadow-md overflow-hidden"
            >
              {n.imagem
                ? <img src={`/storage/${n.imagem}`} alt="" className="h-44 w-full object-cover" />
                : <div className="h-44 bg-gray-200" />}
              <div className="p-4">
                <h3 className="font-bold text-lg">{n.titulo}</h3>
                <p className="text-sm text-gray-600 mt-2">{n.resumo}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

Home.layout = page => <PublicLayout>{page}</PublicLayout>;