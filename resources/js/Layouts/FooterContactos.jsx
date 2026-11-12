import { contactos } from "../data/footer";

export default function FooterContactos() {
    return (
        <div>
            <div className="mb-6 text-[11px] font-bold uppercase tracking-widest text-brand-yellow">
                Contacto
            </div>
            <div className="grid gap-4">
                {contactos.map((c) => (
                    <div key={c.label}>
                        <div className="mb-0.5 text-[11px] text-neutral-600">
                            {c.label}
                        </div>
                        <div className="text-sm text-neutral-300">
                            {c.valor}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
