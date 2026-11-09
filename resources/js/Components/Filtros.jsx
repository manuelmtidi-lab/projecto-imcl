export default function Filtros({ opcoes, ativo, onChange }) {
    return (
        <div className="mb-8 flex flex-wrap justify-center gap-2.5">
            {opcoes.map(([valor, rotulo]) => (
                <button
                    key={valor}
                    onClick={() => onChange(valor)}
                    className={`cursor-pointer rounded-full border-2 border-preto px-5 py-2 font-bold transition ${
                        ativo === valor
                            ? 'bg-preto text-amarelo'
                            : 'bg-white text-preto hover:bg-preto hover:text-amarelo'
                    }`}
                >
                    {rotulo}
                </button>
            ))}
        </div>
    );
}