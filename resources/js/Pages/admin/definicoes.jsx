import { Head, router, useForm } from '@inertiajs/react';
import AdminLayout from '../../Layouts/AdminLayout';
import Campo, { estiloCampo } from '../../Components/Campo';

// [chave, rótulo, tipo, dica]
const grupos = [
    {
        titulo: 'Página inicial (Hero)',
        campos: [
            ['hero_titulo', 'Título', 'texto', 'Palavras entre *asteriscos* ficam a amarelo. Ex.: Formando *líderes* para o comércio'],
            ['hero_texto', 'Texto de apresentação', 'area'],
            ['hero_frase', 'Frase de destaque (junto ao logótipo)', 'texto'],
        ],
    },
    {
        titulo: 'Sobre o ITCL',
        campos: [
            ['sobre_titulo', 'Título', 'texto'],
            ['sobre_texto', 'Texto', 'area'],
            ['sobre_destaques', 'Destaques (um por linha)', 'area', 'Cada linha aparece com um ✔ no site.'],
        ],
    },
    {
        titulo: 'Estatísticas (faixa amarela)',
        campos: [
            ['stat_anos', 'Anos de história', 'numero', 'Deixa a 0 ou vazio para esconder.'],
            ['stat_alunos', 'Alunos formados', 'numero'],
            ['stat_professores', 'Professores & técnicos', 'numero'],
            ['stat_cursos', 'Cursos técnicos', 'numero'],
        ],
    },
    {
        titulo: 'Contactos',
        campos: [
            ['endereco', 'Endereço', 'texto'],
            ['telefone', 'Telefone', 'texto'],
            ['email', 'E-mail', 'texto'],
            ['horario', 'Horário de atendimento', 'texto'],
        ],
    },
];

export default function Definicoes({ definicoes }) {
    const inicial = Object.fromEntries(
        grupos.flatMap((g) => g.campos.map(([chave]) => [chave, definicoes[chave] ?? '']))
    );

    const { data, setData, put, processing, errors } = useForm(inicial);

    const logo = useForm({ logo: null });

    const guardarLogo = (e) => {
        e.preventDefault();
        logo.post('/admin/definicoes/logo', {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => logo.reset(),
        });
    };

    const reporLogo = () => {
        if (confirm('Repor o logótipo original?')) {
            router.delete('/admin/definicoes/logo', { preserveScroll: true });
        }
    };

    const enviar = (e) => {
        e.preventDefault();
        put('/admin/definicoes', { preserveScroll: true });
    };

    const imagemLogo = logo.data.logo
        ? URL.createObjectURL(logo.data.logo)
        : definicoes.logo
          ? `/storage/${definicoes.logo}`
          : '/assets/logo.png';

    return (
        <>
            <Head title="Definições" />
            <h1 className="mb-6 text-2xl font-bold text-preto">Definições do site</h1>

            {/* Logótipo */}
            <form onSubmit={guardarLogo} className="mb-6 max-w-2xl rounded-2xl bg-white p-6 shadow-md">
                <h2 className="mb-5 border-l-4 border-amarelo pl-3 text-lg font-bold text-preto">Logótipo</h2>

                <div className="mb-4 flex items-center gap-5">
                    <img
                        src={imagemLogo}
                        alt="Logótipo"
                        className="h-24 w-24 rounded-lg border border-[#eee] bg-cinza-claro object-contain p-1"
                    />
                    <div>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => logo.setData('logo', e.target.files[0] ?? null)}
                            className="block text-sm"
                        />
                        <small className="mt-1 block text-xs text-[#777]">PNG com fundo transparente, máx. 2 MB.</small>
                        {logo.errors.logo && <p className="mt-1 text-sm text-vermelho">{logo.errors.logo}</p>}
                    </div>
                </div>

                <div className="flex gap-3">
                    <button
                        type="submit"
                        disabled={!logo.data.logo || logo.processing}
                        className="cursor-pointer rounded-lg bg-amarelo px-5 py-2 text-sm font-bold text-preto hover:bg-amarelo-esc disabled:opacity-50"
                    >
                        {logo.processing ? 'A enviar...' : 'Guardar logótipo'}
                    </button>
                    {definicoes.logo && (
                        <button
                            type="button"
                            onClick={reporLogo}
                            className="cursor-pointer rounded-lg border-2 border-vermelho px-5 py-2 text-sm font-bold text-vermelho hover:bg-vermelho hover:text-white"
                        >
                            Repor o original
                        </button>
                    )}
                </div>
            </form>

            {/* Restantes definições */}
            <form onSubmit={enviar} className="max-w-2xl">
                {grupos.map((g) => (
                    <section key={g.titulo} className="mb-6 rounded-2xl bg-white p-6 shadow-md">
                        <h2 className="mb-5 border-l-4 border-amarelo pl-3 text-lg font-bold text-preto">{g.titulo}</h2>

                        {g.campos.map(([chave, rotulo, tipo, dica]) => (
                            <Campo key={chave} rotulo={rotulo} erro={errors[chave]}>
                                {tipo === 'area' ? (
                                    <textarea
                                        rows={chave === 'sobre_texto' ? 5 : 3}
                                        value={data[chave]}
                                        onChange={(e) => setData(chave, e.target.value)}
                                        className={estiloCampo}
                                    />
                                ) : (
                                    <input
                                        type={tipo === 'numero' ? 'number' : 'text'}
                                        min={tipo === 'numero' ? 0 : undefined}
                                        value={data[chave]}
                                        onChange={(e) => setData(chave, e.target.value)}
                                        className={estiloCampo}
                                    />
                                )}
                                {dica && <small className="mt-1 block text-xs text-[#777]">{dica}</small>}
                            </Campo>
                        ))}
                    </section>
                ))}

                <div className="sticky bottom-4">
                    <button
                        type="submit"
                        disabled={processing}
                        className="cursor-pointer rounded-lg bg-amarelo px-8 py-3 font-bold text-preto shadow-lg hover:bg-amarelo-esc disabled:opacity-60"
                    >
                        {processing ? 'A guardar...' : 'Guardar definições'}
                    </button>
                </div>
            </form>
        </>
    );
}

Definicoes.layout = (page) => <AdminLayout>{page}</AdminLayout>;