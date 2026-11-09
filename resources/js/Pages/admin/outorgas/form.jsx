import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import Campo, { estiloCampo } from '../../../Components/Campo';

export default function Form({ outorga }) {
    const editar = Boolean(outorga);

    const { data, setData, post, transform, processing, errors } = useForm({
        ano: outorga?.ano ?? new Date().getFullYear(),
        legenda: outorga?.legenda ?? '',
        foto: null,
    });

    transform((d) => (editar ? { ...d, _method: 'put' } : d));

    const enviar = (e) => {
        e.preventDefault();
        post(editar ? `/admin/outorgas/${outorga.id}` : '/admin/outorgas', { forceFormData: true });
    };

    return (
        <>
            <Head title={editar ? 'Editar outorga' : 'Nova outorga'} />
            <h1 className="mb-6 text-2xl font-bold text-preto">{editar ? 'Editar outorga' : 'Nova outorga'}</h1>

            <form onSubmit={enviar} className="max-w-2xl rounded-2xl bg-white p-6 shadow-md">
                <Campo rotulo="Ano" erro={errors.ano}>
                    <input
                        type="number"
                        value={data.ano}
                        onChange={(e) => setData('ano', e.target.value)}
                        className={estiloCampo}
                    />
                </Campo>

                <Campo rotulo="Legenda (aparece sobre a foto)" erro={errors.legenda}>
                    <input
                        value={data.legenda}
                        onChange={(e) => setData('legenda', e.target.value)}
                        placeholder="Outorga de Finalistas 2025 — Cerimónia principal"
                        className={estiloCampo}
                    />
                </Campo>

                <Campo rotulo={editar ? 'Foto (deixa vazio para manter a actual)' : 'Foto (obrigatória, máx. 4 MB)'} erro={errors.foto}>
                    {editar && outorga.foto && !data.foto && (
                        <img src={`/storage/${outorga.foto}`} alt="" className="mb-2 h-32 rounded-lg object-cover" />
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
                        href="/admin/outorgas"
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