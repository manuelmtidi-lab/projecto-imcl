import { Link } from '@inertiajs/react';

function rotulo(l) {
    if (l.label.includes('Previous')) return '‹ Anterior';
    if (l.label.includes('Next')) return 'Seguinte ›';
    return l.label;
}

export default function Paginacao({ links }) {
    if (links.length <= 3) return null;

    return (
        <div className="mt-6 flex flex-wrap justify-center gap-1.5">
            {links.map((l, i) =>
                l.url ? (
                    <Link
                        key={i}
                        href={l.url}
                        preserveScroll
                        className={`rounded-lg px-3.5 py-2 text-sm font-semibold ${
                            l.active ? 'bg-preto text-amarelo' : 'bg-white text-preto hover:bg-amarelo'
                        }`}
                    >
                        {rotulo(l)}
                    </Link>
                ) : (
                    <span key={i} className="rounded-lg bg-white px-3.5 py-2 text-sm text-[#bbb]">
                        {rotulo(l)}
                    </span>
                )
            )}
        </div>
    );
}