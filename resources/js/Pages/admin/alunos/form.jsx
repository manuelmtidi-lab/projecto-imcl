import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';
import Campo, { estiloCampo } from '../../../Components/Campo';

// Ano lectivo actual (começa em Setembro)
function anoLectivoActual() {
    const hoje = new Date();
    const ano = hoje.getFullYear();
    return hoje.getMonth() >= 8 ? `${ano}/${ano + 1}` : `${ano - 1}/${ano}`;
}

export default function Form({ aluno, cursos, classes }) {
    const editar = Boolean(aluno);

    // Se o curso do aluno já não existir na lista, mantém-no como opção
    const opcoesCursos = aluno?.curso && !cursos.includes(aluno.curso) ? [aluno.curso, ...cursos] : cursos;

    const { data, setData, post, transform, processing, errors } = useForm({
        nome: aluno?.nome ?? '',
        curso: aluno?.curso ?? cursos[0] ?? '',
        classe: aluno?.classe ?? classes[0],
        descricao: aluno?.descricao ?? '',
        foto: null,
        ano_lectivo: aluno?.ano_lectivo ?? anoLectivoActual(),
        melhor: aluno?.melhor ?? false,
    });

    transform((d) => (editar ? { ...d, _method: 'put' } : d));

    const enviar = (e) => {
        e.preventDefault();
        post(editar ? `/admin/alunos/${aluno.id}` : '/admin/alunos', { forceFormData: true });
    };

    return (
        <>
            <Head title={editar ? 'Editar aluno' : 'Novo aluno'} />
            <h1 className="mb-6 text-2xl font-bold text-preto">{editar ? 'Editar aluno' : 'Novo aluno'}</h1>

            <form onSubmit={enviar} className="max-w-2xl rounded-2xl bg-white p-6 shadow-md">
                <Campo rotulo="Nome" erro={errors.nome}>
                    <input value={data.nome} onChange={(e) => setData('nome', e.target.value)} className={estiloCampo} />
                </Campo>

                <Campo rotulo="Curso" erro={errors.curso}>
                    {opcoesCursos.length === 0 ? (
                        <p className="rounded-lg bg-amarelo/30 px-4 py-3 text-sm">
                            Ainda não há cursos. Cria primeiro um curso em <Link href="/admin/cursos" className="font-bold underline">Cursos</Link>.
                        </p>
                    ) : (
                        <select value={data.curso} onChange={(e) => setData('curso', e.target.value)} className={estiloCampo}>
                            {opcoesCursos.map((c) => (
                                <option key={c}>{c}</option>
                            ))}
                        </select>
                    )}
                </Campo>

                <Campo rotulo="Classe" erro={errors.classe}>
                    <select value={data.classe} onChange={(e) => setData('classe', e.target.value)} className={estiloCampo}>
                        {classes.map((c) => (
                            <option key={c}>{c}</option>
                        ))}
                    </select>
                </Campo>

                <Campo rotulo="Ano lectivo (ex.: 2025/2026)" erro={errors.ano_lectivo}>
                    <input
                        value={data.ano_lectivo}
                        onChange={(e) => setData('ano_lectivo', e.target.value)}
                        placeholder="2025/2026"
                        className={estiloCampo}
                    />
                </Campo>

                <Campo rotulo="Descrição" erro={errors.descricao}>
                    <textarea
                        rows="4"
                        value={data.descricao}
                        onChange={(e) => setData('descricao', e.target.value)}
                        className={estiloCampo}
                    />
                </Campo>

                <Campo rotulo="Foto (máx. 2 MB)" erro={errors.foto}>
                    {editar && aluno.foto && !data.foto && (
                        <img src={`/storage/${aluno.foto}`} alt="" className="mb-2 h-32 rounded-lg object-cover" />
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
                    Melhor aluno (aparece com selo no site)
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
                        href="/admin/alunos"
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