import { usePage } from '@inertiajs/react';

export default function Logo({ className = '', alt = 'ITCL' }) {
    const { definicoes } = usePage().props;
    const src = definicoes?.logo ? `/storage/${definicoes.logo}` : '/assets/logo.png';

    return <img src={src} alt={alt} className={className} />;
}