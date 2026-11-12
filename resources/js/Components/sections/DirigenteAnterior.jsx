import Avatar from "../ui/Avatar";

export default function DirigenteAnterior({ nome, cargo, periodo }) {
    return (
        <div className="flex items-center gap-5 py-5 bg-white px-7">
            <Avatar nome={nome} size={44} />
            <div className="flex-1">
                <div className="text-[15px] font-semibold text-ink">{nome}</div>
                <div className="text-[13px] text-neutral-500">{cargo}</div>
            </div>
            <div className="text-[13px] font-medium text-neutral-400">
                {periodo}
            </div>
        </div>
    );
}
