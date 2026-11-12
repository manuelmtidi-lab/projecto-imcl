import Avatar from "../ui/Avatar";

export default function DirigenteActual({ nome, cargo, periodo }) {
    return (
        <div className="flex items-center gap-5 px-8 border border-line border-t-3 border-t-brand-yellow py-7">
            <Avatar nome={nome} size={64} />
            <div>
                <div className="mb-1 text-lg font-bold font-display text-ink">
                    {nome}
                </div>
                <div className="mb-1 text-[13px] font-semibold text-brand-red">
                    {cargo}
                </div>
                <div className="text-xs text-neutral-400">{periodo}</div>
            </div>
        </div>
    );
}
