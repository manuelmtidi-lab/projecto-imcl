export default function FooterColumn({ titulo, links }) {
    return (
        <div>
            <div className="mb-6 text-[11px] font-bold uppercase tracking-widest text-brand-yellow">
                {titulo}
            </div>
            {links.map((item) => (
                <div key={item} className="mb-3">
                    <a
                        href="#"
                        className="text-sm transition-colors text-neutral-500 hover:text-white"
                    >
                        {item}
                    </a>
                </div>
            ))}
        </div>
    );
}
