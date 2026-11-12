export default function CursoLista({ curso }) {
    return (
        <div className="bg-white px-6 py-10 lg:px-12">
            <h3 className="mb-2 font-display text-[26px] font-bold text-ink">
                {curso.area}
            </h3>
            <div className="mb-8 h-0.5 w-9 bg-brand-yellow" />

            <ul className="grid gap-3">
                {curso.items.map((item) => (
                    <li
                        key={item}
                        className="flex items-center gap-4 rounded-xs border border-line px-5 py-4 text-[15px] text-neutral-800"
                    >
                        <span className="size-2 shrink-0 rounded-full bg-brand-yellow" />
                        {item}
                    </li>
                ))}
            </ul>

            <p className="mt-8 text-[13px] leading-[1.6] text-neutral-500">
                Duração: 3 anos · Grau: Médio Profissional · Certificado pelo
                MINED Angola
            </p>
        </div>
    );
}
