export default function PremioCard({ ano, titulo, descricao }) {
    return (
        <div className="px-8 bg-ink py-9">
            <div className="mb-5 font-display text-[42px] font-bold leading-none text-brand-yellow">
                {ano}
            </div>
            <div className="mb-3 text-[15px] font-bold leading-[1.4] text-white">
                {titulo}
            </div>
            <p className="text-sm leading-[1.7] text-neutral-400">
                {descricao}
            </p>
        </div>
    );
}
