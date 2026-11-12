export default function Avatar({ nome, size = 56 }) {
    const initials = nome
        .split(" ")
        .filter((_, i, a) => i === 0 || i === a.length - 1)
        .map((n) => n[0])
        .join("");

    return (
        <div
            style={{ width: size, height: size, fontSize: size * 0.33 }}
            className="flex items-center justify-center font-bold rounded-full shrink-0 bg-linear-to-br from-brand-yellow to-brand-yellow-dark text-ink"
        >
            {initials}
        </div>
    );
}
