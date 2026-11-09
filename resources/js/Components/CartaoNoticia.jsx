import { Link } from '@inertiajs/react';
import { formatarData } from '../lib/data';

export default function CartaoNoticia({ n }) {
    return (
        <Link
            href={`/noticias/${n.slug}`}
            className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
        >
            {n.imagem && <img src={`/storage/${n.imagem}`} alt={n.titulo} className="h-44 w-full object-cover" />}
            <div className="flex flex-1 flex-col p-5">
                <div className="mb-1.5 text-xs font-bold uppercase tracking-wider text-vermelho">
                    {formatarData(n.publicada_em)}
                </div>
                <h3 className="text-base font-bold text-preto">{n.titulo}</h3>
                <p className="flex-1 text-sm text-[#555]">{n.resumo}</p>
                <span className="mt-3 text-sm font-bold text-vermelho">Ler mais →</span>
            </div>
        </Link>
    );
}