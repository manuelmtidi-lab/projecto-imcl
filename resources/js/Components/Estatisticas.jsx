import { useEffect, useRef, useState } from 'react';
import { usePage } from '@inertiajs/react';

function Contador({ fim }) {
    const ref = useRef(null);
    const [valor, setValor] = useState(0);
    const [terminou, setTerminou] = useState(false);

    useEffect(() => {
        const obs = new IntersectionObserver(
            ([e]) => {
                if (!e.isIntersecting) return;
                obs.disconnect();
                const ini = performance.now();
                const passo = (t) => {
                    const p = Math.min((t - ini) / 1600, 1);
                    setValor(Math.floor(fim * (1 - Math.pow(1 - p, 3))));
                    if (p < 1) requestAnimationFrame(passo);
                    else setTerminou(true);
                };
                requestAnimationFrame(passo);
            },
            { threshold: 0.6 }
        );
        obs.observe(ref.current);
        return () => obs.disconnect();
    }, [fim]);

    return (
        <span ref={ref}>
            {valor.toLocaleString('pt-AO')}
            {terminou && '+'}
        </span>
    );
}

const itens = [
    ['stat_anos', 'Anos de história'],
    ['stat_alunos', 'Alunos formados'],
    ['stat_professores', 'Professores & técnicos'],
    ['stat_cursos', 'Cursos técnicos'],
];

export default function Estatisticas() {
    const { definicoes } = usePage().props;
    const visiveis = itens.filter(([chave]) => Number(definicoes[chave]) > 0);

    if (visiveis.length === 0) return null;

    return (
        <div className="bg-amarelo">
            <div className="mx-auto grid w-[min(1200px,92%)] grid-cols-2 gap-4 px-4 py-6 text-center lg:grid-cols-4">
                {visiveis.map(([chave, rotulo]) => (
                    <div key={chave}>
                        <div className="text-2xl font-extrabold text-preto sm:text-4xl">
                            <Contador fim={Number(definicoes[chave])} />
                        </div>
                        <div className="text-sm font-semibold uppercase tracking-wide text-[#3a3200]">{rotulo}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}