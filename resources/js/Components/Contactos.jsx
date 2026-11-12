import { useForm, usePage } from '@inertiajs/react';

const campo =
    'w-full rounded-md border border-[#ccc] bg-white px-3 py-2 text-sm focus:border-vermelho focus:outline-none';

const assuntos = ['Matrículas', 'Informações gerais', 'Parcerias / Estágios', 'Outro assunto'];

function Erro({ msg }) {
    return msg ? <p className="mt-0.5 text-xs text-vermelho">{msg}</p> : null;
}

export default function Contactos() {
    const { definicoes, flash } = usePage().props;
    const { data, setData, post, processing, errors, reset } = useForm({
        nome: '',
        email: '',
        assunto: '',
        mensagem: '',
    });

    const enviar = (e) => {
        e.preventDefault();
        post('/contacto', { preserveScroll: true, onSuccess: () => reset() });
    };

    const info = [
        ['Endereço', definicoes.endereco],
        ['Telefone', definicoes.telefone],
        ['E-mail', definicoes.email],
        ['Horário', definicoes.horario],
    ].filter(([, valor]) => valor);

    return (
        <section id="contactos" className="bg-white py-8">
            <div className="mx-auto w-[min(1000px,92%)]">
                {/* Título compacto */}
                <div className="mb-5 text-center">
                    <span className="mb-2 inline-block rounded-full bg-vermelho px-3 py-0.5 text-[11px] font-bold uppercase tracking-[2px] text-white">
                        Fale Connosco
                    </span>
                    <h2 className="text-xl font-bold text-preto sm:text-2xl">Contactos &amp; Localização</h2>
                </div>

                <div className="grid items-start gap-6 lg:grid-cols-[1.3fr_1fr]">
                    {/* Formulário */}
                    <form onSubmit={enviar} className="flex flex-col gap-2.5">
                        {flash?.sucesso && (
                            <div className="rounded-md bg-green-100 px-3 py-2 text-sm font-semibold text-green-800">
                                {flash.sucesso}
                            </div>
                        )}

                        <div className="grid gap-2.5 sm:grid-cols-2">
                            <div>
                                <input
                                    type="text"
                                    placeholder="O seu nome"
                                    value={data.nome}
                                    onChange={(e) => setData('nome', e.target.value)}
                                    className={campo}
                                />
                                <Erro msg={errors.nome} />
                            </div>
                            <div>
                                <input
                                    type="email"
                                    placeholder="O seu e-mail"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className={campo}
                                />
                                <Erro msg={errors.email} />
                            </div>
                        </div>

                        <div>
                            <select
                                value={data.assunto}
                                onChange={(e) => setData('assunto', e.target.value)}
                                className={campo}
                            >
                                <option value="">Assunto</option>
                                {assuntos.map((a) => (
                                    <option key={a}>{a}</option>
                                ))}
                            </select>
                            <Erro msg={errors.assunto} />
                        </div>

                        <div>
                            <textarea
                                rows="3"
                                placeholder="A sua mensagem"
                                value={data.mensagem}
                                onChange={(e) => setData('mensagem', e.target.value)}
                                className={`${campo} resize-none`}
                            />
                            <Erro msg={errors.mensagem} />
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="cursor-pointer self-start rounded-md bg-amarelo px-6 py-2 text-sm font-bold text-preto transition hover:bg-amarelo-esc disabled:opacity-60"
                        >
                            {processing ? 'A enviar...' : 'Enviar mensagem'}
                        </button>
                    </form>

                    {/* Informações */}
                    {info.length > 0 && (
                        <dl className="rounded-lg border-l-4 border-amarelo bg-cinza-claro px-4 py-3 text-sm">
                            {info.map(([titulo, valor]) => (
                                <div key={titulo} className="border-b border-[#e2e2e2] py-2 first:pt-0 last:border-0 last:pb-0">
                                    <dt className="text-xs font-bold uppercase tracking-wide text-[#777]">{titulo}</dt>
                                    <dd className="text-preto">{valor}</dd>
                                </div>
                            ))}
                        </dl>
                    )}
                </div>
            </div>
        </section>
    );
}