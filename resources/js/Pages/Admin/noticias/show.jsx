import { Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';

export default function Show({ noticia }) {
  return (
    <PublicLayout>
      <Link href="/noticias" className="text-blue-700 hover:underline">← Voltar</Link>
      <h1 className="text-3xl font-bold mt-4">{noticia.titulo}</h1>
      {noticia.imagem && (
        <img src={`/storage/${noticia.imagem}`} alt="" className="w-full max-h-96 object-cover rounded mt-4" />
      )}
      <p className="mt-6 whitespace-pre-line">{noticia.conteudo}</p>
    </PublicLayout>
  );
}