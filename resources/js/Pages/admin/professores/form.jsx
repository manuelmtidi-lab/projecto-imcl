import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import Campo, { estiloCampo } from '../../../Components/Campo';

const areas = [
    ['comercial', 'Área Comercial'],
    ['contab', 'Contabilidade'],
    ['info', 'Informática'],
];

export default function Form({ professor }) {
    const editar = Boolean(professor);

    const { data, setData, post, transform, processing, errors } = useForm({
        nome: professor?.nome ?? '',
        disciplina: professor?.disciplina ?? '',
        area: professor?.area ?? 'comercial',
        descricao: professor?.descricao ?? '',
        foto: null,
        desde: professor?.desde ?? '',
        melhor: professor?.melhor ?? false,
    });

    transform((d) => (editar ? { ...d, _method: 'put' } : d));

    const enviar = (e) => {
        e.preventDefault();
        post(editar ? `/admin/professores/${professor.id}` : '/admin/professores', { forceFormData: true });
    };

    return (
        <>
            <Head title={editar ? 'Editar professor' : 'Novo professor'} />
            <h1 className="mb-6 text-2xl font-bold text-preto">{editar ? 'Editar professor' : 'Novo professor'}</h1>

            <form onSubmit={enviar} className="max-w-2xl rounded-2xl bg-white p-6 shadow-md">
                <Campo rotulo="Nome" erro={errors.nome}>
                    <input value={data.nome} onChange={(e) => setData('nome', e.target.value)} className={estiloCampo} />
                </Campo>

                <Campo rotulo="Disciplina" erro={errors.disciplina}>
                    <input
                        value={data.disciplina}
                        onChange={(e) => setData('disciplina', e.target.value)}
                        className={estiloCampo}
                    />
                </Campo>

                <Campo rotulo="Área (usada nos filtros do site)" erro={errors.area}>
                    <select value={data.area} onChange={(e) => setData('area', e.target.value)} className={estiloCampo}>
                        {areas.map(([valor, rotulo]) => (
                            <option key={valor} value={valor}>
                                {rotulo}
                            </option>
                        ))}
                    </select>
                </Campo>

                <Campo rotulo="Descrição" erro={errors.descricao}>
                    <textarea
                        rows="4"
                        value={data.descricao}
                        onChange={(e) => setData('descricao', e.target.value)}
                        className={estiloCampo}
                    />
                </Campo>

                <Campo rotulo="Lecciona desde (ano)" erro={errors.desde}>
                    <input
                        type="number"
                        min="1900"
                        max={new Date().getFullYear()}
                        value={data.desde}
                        onChange={(e) => setData('desde', e.target.value)}
                        className={estiloCampo}
                    />
                </Campo>

                <Campo rotulo="Foto (máx. 2 MB)" erro={errors.foto}>
                    {editar && professor.foto && !data.foto && (
                        <img src={`/storage/${professor.foto}`} alt="" className="mb-2 h-32 rounded-lg object-cover" />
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

                <label className="mb-6 flex items-center gap-2 text-sm font-semibold">
                    <input
                        type="checkbox"
                        checked={data.melhor}
                        onChange={(e) => setData('melhor', e.target.checked)}
                    />
                    Melhor professor (aparece com selo no site)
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
                        href="/admin/professores"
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