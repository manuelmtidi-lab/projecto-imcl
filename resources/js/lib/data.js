const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

export function formatarData(iso) {
    const [a, m, d] = iso.slice(0, 10).split('-');
    return `${d} ${meses[Number(m) - 1]} ${a}`;
}