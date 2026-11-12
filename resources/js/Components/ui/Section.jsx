import Container from "./Container";

export default function Section({ id, className = "bg-white", children }) {
    return (
        <section id={id} className={`py-25 ${className}`}>
            <Container>{children}</Container>
        </section>
    );
}