import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import Campo, { estiloCampo } from '../../../Components/Campo';

export default function Form({ director }) {
    const editar = Boolean(director);

    const { data, setData, post, transform, processing, errors } = useForm({
        nome: director?.nome ?? '',
        descricao: director?.descricao ?? '',
        foto: null,
        actual: director?.actual ?? false,
        inicio: director?.inicio ?? '',
        fim: director?.fim ?? '',
    });

    transform((d) => (editar ? { ...d, _method: 'put' } : d));

    const enviar = (e) => {
        e.preventDefault();
        post(editar ? `/admin/directores/${director.id}` : '/admin/directores', { forceFormData: true });
    };

    return (
        <>
            <Head title={editar ? 'Editar director' : 'Novo director'} />
            <h1 className="mb-6 text-2xl font-bold text-preto">{editar ? 'Editar director' : 'Novo director'}</h1>

            <form onSubmit={enviar} className="max-w-2xl rounded-2xl bg-white p-6 shadow-md">
                <Campo rotulo="Nome" erro={errors.nome}>
                    <input value={data.nome} onChange={(e) => setData('nome', e.target.value)} className={estiloCampo} />
                </Campo>

                <Campo rotulo="Descrição" erro={errors.descricao}>
                    <textarea
                        rows="4"
                        value={data.descricao}
                        onChange={(e) => setData('descricao', e.target.value)}
                        className={estiloCampo}
                    />
                </Campo>

                <label className="mb-5 flex items-center gap-2 text-sm font-semibold">
                    <input
                        type="checkbox"
                        checked={data.actual}
                        onChange={(e) => setData((d) => ({ ...d, actual: e.target.checked, fim: e.target.checked ? '' : d.fim }))}
                    />
                    Director actual (o anterior deixa de ser actual)
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                    <Campo rotulo="Início do mandato (ano)" erro={errors.inicio}>
                        <input
                            type="number"
                            value={data.inicio}
                            onChange={(e) => setData('inicio', e.target.value)}
                            className={estiloCampo}
                        />
                    </Campo>
                    {!data.actual && (
                        <Campo rotulo="Fim do mandato (ano)" erro={errors.fim}>
                            <input
                                type="number"
                                value={data.fim}
                                onChange={(e) => setData('fim', e.target.value)}
                                className={estiloCampo}
                            />
                        </Campo>
                    )}
                </div>

                <Campo rotulo="Foto (máx. 2 MB)" erro={errors.foto}>
                    {editar && director.foto && !data.foto && (
                        <img src={`/storage/${director.foto}`} alt="" className="mb-2 h-32 rounded-lg object-cover" />
                    )}
                    {data.foto && (
                        <img src={URL.createObjectURL(data.foto)} alt="" className="mb-2 h-32 rounded-lg object-cover" />
                    )}
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setData('foto', e.target.files[0] ?? null)}
                        className="block w-full text-sm"
                    />
                </Campo>

                <div className="flex gap-3">
                    <button
                        type="submit"
                        disabled={processing}
                        className="cursor-pointer rounded-lg bg-amarelo px-6 py-2.5 font-bold text-preto hover:bg-amarelo-esc disabled:opacity-60"
                    >
                        {processing ? 'A guardar...' : 'Guardar'}
                    </button>
                    <Link
                        href="/admin/directores"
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