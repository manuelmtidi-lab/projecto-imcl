import { useForm, usePage } from '@inertiajs/react';
import TituloSecao from './TituloSecao';

const campo =
    'rounded-lg border-[1.5px] border-[#ccc] px-4 py-3 text-[.95rem] focus:border-vermelho focus:outline-none';

const assuntos = ['Matrículas', 'Informações gerais', 'Parcerias / Estágios', 'Outro assunto'];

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
        ['Horário de atendimento', definicoes.horario],
    ].filter(([, valor]) => valor);

    return (
        <section id="contactos" className="bg-white py-16">
            <div className="mx-auto w-[min(1200px,92%)]">
                <TituloSecao tag="Fale Connosco" titulo="Contactos & Localização" />
                <div className="grid gap-10 lg:grid-cols-2">
                    <form onSubmit={enviar} className="flex flex-col gap-3.5">
                        {flash?.sucesso && (
                            <div className="rounded-lg bg-green-100 px-4 py-3 text-sm font-semibold text-green-800">
                                {flash.sucesso}
                            </div>
                        )}

                        <div>
                            <input
                                type="text"
                                placeholder="O seu nome completo"
                                value={data.nome}
                                onChange={(e) => setData('nome', e.target.value)}
                                className={`${campo} w-full`}
                            />
                            {errors.nome && <p className="mt-1 text-sm text-vermelho">{errors.nome}</p>}
                        </div>

                        <div>
                            <input
                                type="email"
                                placeholder="O seu e-mail"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className={`${campo} w-full`}
                            />
                            {errors.email && <p className="mt-1 text-sm text-vermelho">{errors.email}</p>}
                        </div>

                        <div>
                            <select
                                value={data.assunto}
                                onChange={(e) => setData('assunto', e.target.value)}
                                className={`${campo} w-full`}
                            >
                                <option value="">Assunto</option>
                                {assuntos.map((a) => (
                                    <option key={a}>{a}</option>
                                ))}
                            </select>
                            {errors.assunto && <p className="mt-1 text-sm text-vermelho">{errors.assunto}</p>}
                        </div>

                        <div>
                            <textarea
                                rows="5"
                                placeholder="A sua mensagem"
                                value={data.mensagem}
                                onChange={(e) => setData('mensagem', e.target.value)}
                                className={`${campo} w-full`}
                            />
                            {errors.mensagem && <p className="mt-1 text-sm text-vermelho">{errors.mensagem}</p>}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="cursor-pointer rounded-lg bg-amarelo px-6 py-3 font-bold text-preto transition hover:bg-amarelo-esc disabled:opacity-60"
                        >
                            {processing ? 'A enviar...' : 'Enviar Mensagem'}
                        </button>
                    </form>

                    <div>
                        {info.map(([titulo, valor]) => (
                            <div
                                key={titulo}
                                className="mb-4 rounded-lg border-l-[5px] border-amarelo bg-white px-5 py-4 shadow-md"
                            >
                                <strong className="block text-preto">{titulo}</strong>
                                <span className="text-sm text-[#555]">{valor}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}