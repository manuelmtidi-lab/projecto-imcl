export const estiloCampo =
    'w-full rounded-lg border-[1.5px] border-[#ccc] bg-white px-4 py-3 text-[.95rem] focus:border-vermelho focus:outline-none';

export default function Campo({ rotulo, erro, children }) {
    return (
        <label className="mb-5 block">
            <span className="mb-1.5 block text-sm font-semibold text-preto">{rotulo}</span>
            {children}
            {erro && <p className="mt-1 text-sm text-vermelho">{erro}</p>}
        </label>
    );
}