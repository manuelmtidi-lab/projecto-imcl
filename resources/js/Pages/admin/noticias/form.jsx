import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import Campo, { estiloCampo } from '../../../Components/Campo';

export default function Form({ noticia }) {
    const editar = Boolean(noticia);

    const { data, setData, post, transform, processing, errors } = useForm({
        titulo: noticia?.titulo ?? '',
        resumo: noticia?.resumo ?? '',
        conteudo: noticia?.conteudo ?? '',
        imagem: null,
        publicada_em: noticia?.publicada_em?.slice(0, 10) ?? new Date().toISOString().slice(0, 10),
        publicada: noticia?.publicada ?? true,
    });

    // O PHP não lê ficheiros num PUT, por isso a edição vai em POST com _method=put
    transform((d) => (editar ? { ...d, _method: 'put' } : d));

    const enviar = (e) => {
        e.preventDefault();
        post(editar ? `/admin/noticias/${noticia.id}` : '/admin/noticias', { forceFormData: true });
    };

    return (
        <>
            <Head title={editar ? 'Editar notícia' : 'Nova notícia'} />
            <h1 className="mb-6 text-2xl font-bold text-preto">{editar ? 'Editar notícia' : 'Nova notícia'}</h1>

            <form onSubmit={enviar} className="max-w-2xl rounded-2xl bg-white p-6 shadow-md">
                <Campo rotulo="Título" erro={errors.titulo}>
                    <input value={data.titulo} onChange={(e) => setData('titulo', e.target.value)} className={estiloCampo} />
                </Campo>

                <Campo rotulo="Resumo (aparece no site)" erro={errors.resumo}>
                    <textarea
                        rows="3"
                        value={data.resumo}
                        onChange={(e) => setData('resumo', e.target.value)}
                        className={estiloCampo}
                    />
                </Campo>

                <Campo rotulo="Conteúdo completo (opcional)" erro={errors.conteudo}>
                    <textarea
                        rows="6"
                        value={data.conteudo}
                        onChange={(e) => setData('conteudo', e.target.value)}
                        className={estiloCampo}
                    />
                </Campo>

                <Campo rotulo="Imagem (máx. 2 MB)" erro={errors.imagem}>
                    {editar && noticia.imagem && !data.imagem && (
                        <img src={`/storage/${noticia.imagem}`} alt="" className="mb-2 h-32 rounded-lg object-cover" />
                    )}
                    {data.imagem && (
                        <img src={URL.createObjectURL(data.imagem)} alt="" className="mb-2 h-32 rounded-lg object-cover" />
                    )}
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setData('imagem', e.target.files[0] ?? null)}
                        className="block w-full text-sm"
                    />
                </Campo>

                <Campo rotulo="Data de publicação" erro={errors.publicada_em}>
                    <input
                        type="date"
                        value={data.publicada_em}
                        onChange={(e) => setData('publicada_em', e.target.value)}
                        className={estiloCampo}
                    />
                </Campo>

                <label className="mb-6 flex items-center gap-2 text-sm font-semibold">
                    <input
                        type="checkbox"
                        checked={data.publicada}
                        onChange={(e) => setData('publicada', e.target.checked)}
                    />
                    Publicada (visível no site)
                </label>

                <div className="flex gap-3">
                    <button
                        type="submit"
                        disabled={processing}
                        className="cursor-pointer rounded-lg bg-amarelo px-6 py-2.5 font-bold text-preto hover:bg-amarelo-esc disabled:opacity-60"
                    >
                        {processing ? 'A guardar...' : 'Guardar'}
                    </button>
                    <Link
                        href="/admin/noticias"
                        className="rounded-lg border-2 border-preto px-6 py-2.5 font-bold text-preto hover:bg-preto hover:text-amarelo"
                    >
                        Cancelar
                    </Link>
                </div>
            </form>
        </>
    );
}

Form.layout = (page) => <AdminLayout>{page}</AdminLayout>;