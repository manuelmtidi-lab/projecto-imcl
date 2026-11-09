import { useState } from 'react';
import TituloSecao from './TituloSecao';
import CartaoPessoa from './CartaoPessoa';
import Filtros from './Filtros';

export default function Alunos({ alunos }) {
    const [filtro, setFiltro] = useState('todos');

    const classes = [...new Set(alunos.map((a) => a.classe))].sort();
    const opcoes = [
        ['todos', 'Todos'],
        ['melhor', 'Melhores Alunos'],
        ...classes.map((c) => [c, `${c} Classe`]),
    ];

    const visiveis = alunos.filter((a) => {
        if (filtro === 'todos') return true;
        if (filtro === 'melhor') return a.melhor;
        return a.classe === filtro;
    });

    return (
        <section id="alunos" className="bg-cinza-claro py-16">
            <div className="mx-auto w-[min(1200px,92%)]">
                <TituloSecao
                    tag="Comunidade Estudantil"
                    titulo="Alunos & Melhores Alunos"
                    texto="O talento e a dedicação dos nossos estudantes são o nosso maior orgulho."
                />
                {alunos.length === 0 ? (
                    <p className="text-center text-[#666]">Em breve.</p>
                ) : (
                    <>
                        <Filtros opcoes={opcoes} ativo={filtro} onChange={setFiltro} />
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {visiveis.map((a) => (
                                <CartaoPessoa
                                    key={a.id}
                                    nome={a.nome}
                                    subtitulo={`${a.curso} • ${a.classe} Classe`}
                                    descricao={a.descricao}
                                    rodape={`Ano lectivo ${a.ano_lectivo}`}
                                    foto={a.foto}
                                    badge={a.melhor ? '★ Melhor Aluno' : null}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}