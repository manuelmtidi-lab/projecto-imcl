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
        colunas: 2,
        campos: [
            ['stat_anos', 'Anos de história', 'numero'],
            ['stat_alunos', 'Alunos formados', 'numero'],
            ['stat_professores', 'Professores & técnicos', 'numero'],
            ['stat_cursos', 'Cursos técnicos', 'numero'],
        ],
        nota: 'Deixa a 0 ou vazio para esconder um número no site.',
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

function Cartao({ titulo, children }) {
    return (
        <section className="rounded-2xl bg-white p-6 shadow-md">
            <h2 className="mb-5 border-l-4 border-amarelo pl-3 text-lg font-bold text-preto">{titulo}</h2>
            {children}
        </section>
    );
}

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

    const logoActual = logo.data.logo
        ? URL.createObjectURL(logo.data.logo)
        : definicoes.logo
          ? `/storage/${definicoes.logo}`
          : '/assets/logo.png';

    return (
        <>
            <Head title="Definições" />
            <h1 className="mb-6 text-2xl font-bold text-preto">Definições do site</h1>

            <div className="max-w-5xl">
                {/* Logótipo */}
                <form onSubmit={guardarLogo} className="mb-6">
                    <Cartao titulo="Logótipo">
                        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                            <img
                                src={logoActual}
                                alt="Logótipo"
                                className="h-28 w-28 shrink-0 rounded-xl border border-[#e5e5e5] bg-cinza-claro object-contain p-2"
                            />

                            <div className="flex-1">
                                <label className="mb-1.5 block text-sm font-semibold text-preto" htmlFor="ficheiro-logo">
                                    Escolher nova imagem
                                </label>
                                <input
                                    id="ficheiro-logo"
                                    type="file"
                                    accept="image/png,image/jpeg,image/webp"
                                    onChange={(e) => logo.setData('logo', e.target.files[0] ?? null)}
                                    className="block w-full cursor-pointer rounded-lg border-[1.5px] border-dashed border-[#bbb] bg-cinza-claro p-3 text-sm file:mr-4 file:cursor-pointer file:rounded-md file:border-0 file:bg-preto file:px-4 file:py-2 file:text-sm file:font-bold file:text-amarelo"
                                />
                                <small className="mt-1.5 block text-xs text-[#777]">
                                    PNG, JPG ou WebP, máx. 2 MB. PNG com fundo transparente fica melhor.
                                </small>
                                {logo.errors.logo && (
                                    <p className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-vermelho">
                                        {logo.errors.logo}
                                    </p>
                                )}

                                <div className="mt-4 flex flex-wrap gap-3">
                                    <button
                                        type="submit"
                                        disabled={!logo.data.logo || logo.processing}
                                        className="cursor-pointer rounded-lg bg-amarelo px-5 py-2 text-sm font-bold text-preto hover:bg-amarelo-esc disabled:cursor-not-allowed disabled:opacity-50"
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
                            </div>
                        </div>
                    </Cartao>
                </form>

                {/* Restantes definições */}
                <form onSubmit={enviar}>
                    <div className="grid items-start gap-6 lg:grid-cols-2">
                        {grupos.map((g) => (
                            <Cartao key={g.titulo} titulo={g.titulo}>
                                <div className={g.colunas === 2 ? 'grid gap-x-4 sm:grid-cols-2' : ''}>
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
                                </div>
                                {g.nota && <small className="block text-xs text-[#777]">{g.nota}</small>}
                            </Cartao>
                        ))}
                    </div>

                    <div className="sticky bottom-4 mt-6 flex justify-end">
                        <button
                            type="submit"
                            disabled={processing}
                            className="cursor-pointer rounded-lg bg-amarelo px-8 py-3 font-bold text-preto shadow-lg hover:bg-amarelo-esc disabled:opacity-60"
                        >
                            {processing ? 'A guardar...' : 'Guardar definições'}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}

Definicoes.layout = (page) => <AdminLayout>{page}</AdminLayout>;