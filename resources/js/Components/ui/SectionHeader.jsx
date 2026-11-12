export default function SectionHeader({
    eyebrow,
    title,
    description,
    dark = false,
}) {
    return (
        <div className="mb-14">
            <div
                className={`mb-4 text-[11px] font-bold uppercase tracking-[0.12em] ${
                    dark ? "text-brand-yellow" : "text-brand-red"
                }`}
            >
                {eyebrow}
            </div>
            <h2
                className={`font-display text-4xl font-bold leading-tight ${
                    dark ? "text-white" : "text-ink"
                }`}
            >
                {title}
            </h2>
            {description && (
                <p className="mt-4 max-w-130 text-base leading-[1.7] text-neutral-500">
                    {description}
                </p>
            )}
        </div>
    );
}
