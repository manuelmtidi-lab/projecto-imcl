export default function StatCard({ valor, label }) {
    return (
        <div className="px-8 bg-paper py-9">
            <div className="font-display text-[44px] font-bold leading-none text-ink">
                {valor}
            </div>
            <div className="mt-2 text-[13px] font-medium text-neutral-500">
                {label}
            </div>
        </div>
    );
}
