function iniciais(nome) {
    return nome
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((p) => p[0])
        .join('')
        .toUpperCase();
}

export default function CartaoPessoa({ nome, subtitulo, descricao, rodape, foto, badge }) {
    return (
        <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
            <div className="relative flex h-[210px] items-center justify-center bg-gradient-to-br from-vermelho to-vermelho-esc text-5xl font-extrabold text-white [text-shadow:0_2px_6px_rgba(0,0,0,.3)]">
                {badge && (
                    <span className="absolute left-3 top-3 z-10 rounded-full bg-amarelo px-3 py-1 text-[11px] font-extrabold tracking-wider text-preto [text-shadow:none]">
                        {badge}
                    </span>
                )}
                <span>{iniciais(nome)}</span>
                {foto && (
                    <img src={`/storage/${foto}`} alt={nome} className="absolute inset-0 h-full w-full object-cover" />
                )}
            </div>
            <div className="flex flex-1 flex-col p-5">
                <div className="mb-2 text-sm font-semibold text-vermelho">{subtitulo}</div>
                <h3 className="text-base font-bold text-preto">{nome}</h3>
                <p className="flex-1 text-sm text-[#555]">{descricao}</p>
                {rodape && (
                    <div className="mt-3 text-xs font-bold uppercase tracking-wider text-[#777]">{rodape}</div>
                )}
            </div>
        </div>
    );
}