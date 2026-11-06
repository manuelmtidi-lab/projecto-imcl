import { useForm, Link } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import Form from './form';

export default function Create() {
  const { data, setData, post, errors, processing } = useForm({
    titulo: '',
    conteudo: '',
    publicada: true,
  });

  function submit(e) {
    e.preventDefault();
    post('/admin/paginas');
  }

  return (
    <>
      <Link href="/admin/paginas" className="text-blue-700 text-sm">← Voltar</Link>
      <h1 className="text-2xl font-bold my-4">Nova página</h1>
      <Form data={data} setData={setData} errors={errors}
            processing={processing} onSubmit={submit} />
    </>
  );
}

Create.layout = page => <AdminLayout>{page}</AdminLayout>;