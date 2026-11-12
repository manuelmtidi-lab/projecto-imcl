import Avatar from "../ui/Avatar";

export default function ProfessorCard({ nome, disciplina, departamento }) {
    return (
        <div className="flex items-center gap-4 p-6 bg-white border border-line">
            <Avatar nome={nome} size={48} />
            <div>
                <div className="mb-0.5 text-sm font-bold text-ink">{nome}</div>
                <div className="mb-0.5 text-xs text-neutral-600">
                    {disciplina}
                </div>
                <div className="text-[11px] text-neutral-400">
                    {departamento}
                </div>
            </div>
        </div>
    );
}
