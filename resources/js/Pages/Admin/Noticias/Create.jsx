import { useForm } from '@inertiajs/react';
import Form from './Form';

export default function Create() {
  const { data, setData, post, errors, processing } = useForm({
    titulo: '', resumo: '', conteudo: '', imagem: null, publicado: false,
  });

  function submit(e) {
    e.preventDefault();
    post('/admin/noticias', { forceFormData: true });
  }

  return (
    <div style={{ padding: 24 }}>
      <h1>Nova notícia</h1>
      <Form data={data} setData={setData} errors={errors}
            processing={processing} onSubmit={submit} />
    </div>
  );
}