import { useForm } from '@inertiajs/react';
import Form from './Form';

export default function Edit({ noticia }) {
  const { data, setData, post, errors, processing } = useForm({
    _method: 'put',
    titulo: noticia.titulo,
    resumo: noticia.resumo ?? '',
    conteudo: noticia.conteudo,
    imagem: null,
    publicado: !!noticia.publicado_em,
  });

  function submit(e) {
    e.preventDefault();
    post(`/admin/noticias/${noticia.id}`, { forceFormData: true });
  }

  return (
    <div style={{ padding: 24 }}>
      <h1>Editar notícia</h1>
      <Form data={data} setData={setData} errors={errors}
            processing={processing} onSubmit={submit}
            imagemAtual={noticia.imagem} />
    </div>
  );
}