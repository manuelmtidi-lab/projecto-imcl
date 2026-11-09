import TituloSecao from './TituloSecao';
import CartaoPessoa from './CartaoPessoa';

export default function Directores({ directores }) {
    return (
        <section id="diretores" className="bg-cinza-claro py-16">
            <div className="mx-auto w-[min(1200px,92%)]">
                <TituloSecao
                    tag="Liderança"
                    titulo="Galeria de Diretores"
                    texto="Os rostos que conduziram e conduzem o ITCL ao longo da sua história."
                />
                {directores.length === 0 ? (
                    <p className="text-center text-[#666]">Em breve.</p>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {directores.map((d) => (
                            <CartaoPessoa
                                key={d.id}
                                nome={d.nome}
                                subtitulo={d.actual ? 'Director Geral (Actual)' : 'Ex-Director'}
                                descricao={d.descricao}
                                rodape={d.actual ? 'Mandato actual' : d.inicio && d.fim ? `${d.inicio} – ${d.fim}` : null}
                                foto={d.foto}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}