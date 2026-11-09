import TituloSecao from './TituloSecao';

export default function Cursos({ cursos }) {
    return (
        <section id="cursos" className="bg-white py-16">
            <div className="mx-auto w-[min(1200px,92%)]">
                <TituloSecao
                    tag="Formação"
                    titulo="Cursos do ITCL"
                    texto="Oferta formativa orientada para as necessidades do mercado angolano."
                />

                {cursos.length === 0 ? (
                    <p className="text-center text-[#666]">Em breve.</p>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {cursos.map((curso) => (
                            <div
                                key={curso.id}
                                className="relative overflow-hidden rounded-2xl bg-preto p-6 text-white transition duration-300 before:absolute before:left-0 before:top-0 before:h-full before:w-1.5 before:bg-amarelo hover:-translate-y-1.5"
                            >
                                <h3 className="mb-2 text-lg font-bold text-amarelo">{curso.nome}</h3>
                                <p className="text-sm text-[#cfcfcf]">{curso.descricao}</p>
                                <span className="mt-4 inline-block rounded-full border border-vermelho px-3 py-1 text-xs font-bold text-[#ff8a92]">
                                    {curso.nivel}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}