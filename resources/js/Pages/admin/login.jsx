import Logo from '../../Components/Logo';
import { Head, useForm } from '@inertiajs/react';

const campo =
    'w-full rounded-lg border-[1.5px] border-[#ccc] px-4 py-3 text-[.95rem] focus:border-vermelho focus:outline-none';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        lembrar: false,
    });

    const enviar = (e) => {
        e.preventDefault();
        post('/admin/login');
    };

    return (
        <>
            <Head title="Entrar" />
            <div className="flex min-h-screen items-center justify-center bg-preto p-4">
                <form onSubmit={enviar} className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl">
                    <Logo alt="ITCL" className="mx-auto mb-4 w-24" />
                    <h1 className="mb-6 text-center text-xl font-bold text-preto">Painel de administração</h1>

                    <div className="mb-4">
                        <input
                            type="email"
                            placeholder="Email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className={campo}
                            autoFocus
                        />
                        {errors.email && <p className="mt-1 text-sm text-vermelho">{errors.email}</p>}
                    </div>

                    <div className="mb-4">
                        <input
                            type="password"
                            placeholder="Senha"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className={campo}
                        />
                        {errors.password && <p className="mt-1 text-sm text-vermelho">{errors.password}</p>}
                    </div>

                    <label className="mb-6 flex items-center gap-2 text-sm">
                        <input
                            type="checkbox"
                            checked={data.lembrar}
                            onChange={(e) => setData('lembrar', e.target.checked)}
                        />
                        Manter sessão iniciada
                    </label>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full cursor-pointer rounded-lg bg-vermelho px-6 py-3 font-bold text-white transition hover:bg-vermelho-esc disabled:opacity-60"
                    >
                        {processing ? 'A entrar...' : 'Entrar'}
                    </button>
                </form>
            </div>
        </>
    );
}