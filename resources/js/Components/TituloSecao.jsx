export default function TituloSecao({ tag, titulo, texto }) {
    return (
        <div className="mb-10 text-center">
            <span className="mb-3 inline-block rounded-full bg-vermelho px-3.5 py-1 text-xs font-bold uppercase tracking-[2px] text-white">
                {tag}
            </span>
            <h2 className="text-[clamp(1.5rem,3vw,2.2rem)] font-bold leading-tight text-preto">{titulo}</h2>
            {texto && <p className="mx-auto mt-2 max-w-[640px] text-[#666]">{texto}</p>}
        </div>
    );
}