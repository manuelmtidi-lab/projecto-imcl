export default function InfoCard({ titulo, texto, accent = "yellow" }) {
    const border =
        accent === "yellow" ? "border-t-brand-yellow" : "border-t-brand-red";

    return (
        <div className={`border border-line border-t-3 px-6 py-7 ${border}`}>
            <div className="mb-3 text-lg font-bold font-display text-ink">
                {titulo}
            </div>
            <p className="text-sm leading-[1.7] text-neutral-500">{texto}</p>
        </div>
    );
}
