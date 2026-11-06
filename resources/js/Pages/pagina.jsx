import { Head } from '@inertiajs/react';
import PublicLayout from '../Layouts/PublicLayout';

export default function Pagina({ pagina }) {
  return (
    <article className="max-w-3xl mx-auto bg-white rounded-lg shadow p-8">
      <Head title={pagina.titulo} />

      <h1 className="text-3xl font-bold">{pagina.titulo}</h1>

      <div className="mt-6 whitespace-pre-line leading-relaxed">
        {pagina.conteudo}
      </div>
    </article>
  );
}

Pagina.layout = page => <PublicLayout>{page}</PublicLayout>;