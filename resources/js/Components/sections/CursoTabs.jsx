export default function CursoTabs({ cursos, activo, onChange }) {
    return (
        <div className="flex bg-paper lg:block">
            {cursos.map((c, i) => (
                <button
                    key={c.area}
                    onClick={() => onChange(i)}
                    className={`block w-full cursor-pointer border-l-3 px-6 py-5 text-left text-sm font-semibold transition-all ${
                        activo === i
                            ? "border-brand-yellow bg-ink text-white"
                            : "border-transparent bg-transparent text-neutral-600"
                    }`}
                >
                    {c.area}
                </button>
            ))}
        </div>
    );
}
