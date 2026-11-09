import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '../../../Layouts/AdminLayout';

const niveis = ['Nível Médio Técnico', 'Curso de Curta Duração', 'Certificação'];

const campo =
    'w-full rounded-lg border-[1.5px] border-[#ccc] bg-white px-4 py-3 text-[.95rem] focus:border-vermelho focus:outline-none';

function Campo({ rotulo, erro, children }) {
    return (
        <label className="mb-5 block">
            <span className="mb-1.5 block text-sm font-semibold text-preto">{rotulo}</span>
            {children}
            {erro && <p className="mt-1 text-sm text-vermelho">{erro}</p>}
        </label>
    );
}

export default function Form({ curso }) {
    const editar = Boolean(curso);

    const { data, setData, post, put, processing, errors } = useForm({
        nome: curso?.nome ?? '',
        descricao: curso?.descricao ?? '',
        nivel: curso?.nivel ?? niveis[0],
        ordem: curso?.ordem ?? 0,
        activo: curso?.activo ?? true,
    });

    const enviar = (e) => {
        e.preventDefault();
        editar ? put(`/admin/cursos/${curso.id}`) : post('/admin/cursos');
    };

    return (
        <>
            <Head title={editar ? 'Editar curso' : 'Novo curso'} />
            <h1 className="mb-6 text-2xl font-bold text-preto">{editar ? 'Editar curso' : 'Novo curso'}</h1>

            <form onSubmit={enviar} className="max-w-2xl rounded-2xl bg-white p-6 shadow-md">
                <Campo rotulo="Nome" erro={errors.nome}>
                    <input value={data.nome} onChange={(e) => setData('nome', e.target.value)} className={campo} />
                </Campo>

                <Campo rotulo="Descrição" erro={errors.descricao}>
                    <textarea
                        rows="4"
                        value={data.descricao}
                        onChange={(e) => setData('descricao', e.target.value)}
                        className={campo}
                    />
                </Campo>

                <Campo rotulo="Nível" erro={errors.nivel}>
                    <select value={data.nivel} onChange={(e) => setData('nivel', e.target.value)} className={campo}>
                        {niveis.map((n) => (
                            <option key={n}>{n}</option>
                        ))}
                    </select>
                </Campo>

                <Campo rotulo="Ordem de apresentação" erro={errors.ordem}>
                    <input
                        type="number"
                        min="0"
                        value={data.ordem}
                        onChange={(e) => setData('ordem', e.target.value)}
                        className={campo}
                    />
                </Campo>

                <label className="mb-6 flex items-center gap-2 text-sm font-semibold">
                    <input
                        type="checkbox"
                        checked={data.activo}
                        onChange={(e) => setData('activo', e.target.checked)}
                    />
                    Visível no site
                </label>

                <div className="flex gap-3">
                    <button
                        type="submit"
                        disabled={processing}
                        className="cursor-pointer rounded-lg bg-amarelo px-6 py-2.5 font-bold text-preto hover:bg-amarelo-esc disabled:opacity-60"
                    >
                        {processing ? 'A guardar...' : 'Guardar'}
                    </button>
                    <Link href="/admin/cursos" className="rounded-lg border-2 border-preto px-6 py-2.5 font-bold text-preto hover:bg-preto hover:text-amarelo">
                        Cancelar
                    </Link>
                </div>
            </form>
        </>
    );
}

Form.layout = (page) => <AdminLayout>{page}</AdminLayout>;