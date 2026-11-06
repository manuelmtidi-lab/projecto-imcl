import { useForm, Link } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import Form from './form';

export default function Edit({ pagina }) {
  const { data, setData, put, errors, processing } = useForm({
    titulo: pagina.titulo,
    conteudo: pagina.conteudo,
    publicada: pagina.publicada,
  });

  function submit(e) {
    e.preventDefault();
    put(`/admin/paginas/${pagina.id}`);
  }

  return (
    <>
      <Link href="/admin/paginas" className="text-blue-700 text-sm">← Voltar</Link>
      <h1 className="text-2xl font-bold my-4">Editar página</h1>
      <Form data={data} setData={setData} errors={errors}
            processing={processing} onSubmit={submit} />
    </>
  );
}

Edit.layout = page => <AdminLayout>{page}</AdminLayout>;