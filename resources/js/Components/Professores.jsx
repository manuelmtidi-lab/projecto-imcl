import { useState } from 'react';
import TituloSecao from './TituloSecao';
import CartaoPessoa from './CartaoPessoa';
import Filtros from './Filtros';

const opcoes = [
    ['todos', 'Todos'],
    ['melhor', 'Melhores Professores'],
    ['comercial', 'Área Comercial'],
    ['contab', 'Contabilidade'],
    ['info', 'Informática'],
];

export default function Professores({ professores }) {
    const [filtro, setFiltro] = useState('todos');

    const visiveis = professores.filter((p) => {
        if (filtro === 'todos') return true;
        if (filtro === 'melhor') return p.melhor;
        return p.area === filtro;
    });

    return (
        <section id="professores" className="bg-white py-16">
            <div className="mx-auto w-[min(1200px,92%)]">
                <TituloSecao
                    tag="Corpo Docente"
                    titulo="Professores & Melhores Professores"
                    texto="Reconhecemos a dedicação de quem ensina — destaque para os docentes distinguidos."
                />
                {professores.length === 0 ? (
                    <p className="text-center text-[#666]">Em breve.</p>
                ) : (
                    <>
                        <Filtros opcoes={opcoes} ativo={filtro} onChange={setFiltro} />
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {visiveis.map((p) => (
                                <CartaoPessoa
                                    key={p.id}
                                    nome={p.nome}
                                    subtitulo={p.disciplina}
                                    descricao={p.descricao}
                                    rodape={p.desde ? `Desde ${p.desde}` : null}
                                    foto={p.foto}
                                    badge={p.melhor ? '★ Melhor Professor' : null}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}