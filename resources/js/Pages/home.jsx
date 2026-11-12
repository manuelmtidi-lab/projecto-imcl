import { useState } from "react";

// ─── Logo embedded as base64 ─────────────────────────────────────────────────

// ─── Data ────────────────────────────────────────────────────────────────────
const cursos = [
    {
        area: "Gestão & Comércio",
        items: [
            "Contabilidade e Gestão",
            "Gestão de Empresas",
            "Comércio Internacional",
            "Marketing e Publicidade",
        ],
    },
    {
        area: "Informática",
        items: [
            "Informática de Gestão",
            "Redes e Sistemas Informáticos",
            "Programação e Sistemas de Informação",
        ],
    },
    {
        area: "Administração",
        items: [
            "Secretariado e Comunicação Empresarial",
            "Administração Pública",
            "Recursos Humanos",
        ],
    },
    {
        area: "Finanças",
        items: [
            "Contabilidade Bancária",
            "Finanças e Seguros",
            "Economia e Gestão",
        ],
    },
];

const dirigentes = [
    {
        nome: "Dr. António Manuel Domingos",
        cargo: "Director Geral",
        periodo: "2020 – presente",
        actual: true,
        foto: null,
    },
    {
        nome: "Eng.ª Maria da Conceição Lopes",
        cargo: "Directora Pedagógica",
        periodo: "2020 – presente",
        actual: true,
        foto: null,
    },
    {
        nome: "Dr. José Carlos Fernandes",
        cargo: "Director Geral",
        periodo: "2015 – 2020",
        actual: false,
        foto: null,
    },
    {
        nome: "Dr. Paulo Alexandre Neto",
        cargo: "Director Geral",
        periodo: "2008 – 2015",
        actual: false,
        foto: null,
    },
    {
        nome: "Prof. Albertina dos Santos",
        cargo: "Director Geral",
        periodo: "1998 – 2008",
        actual: false,
        foto: null,
    },
];

const professores = [
    {
        nome: "Prof. Eduardo Carvalho",
        disciplina: "Contabilidade Geral",
        departamento: "Gestão",
    },
    {
        nome: "Prof.ª Filomena Araújo",
        disciplina: "Matemática Financeira",
        departamento: "Finanças",
    },
    {
        nome: "Prof. Ricardo Monteiro",
        disciplina: "Sistemas de Informação",
        departamento: "Informática",
    },
    {
        nome: "Prof.ª Suzana Pinheiro",
        disciplina: "Língua Portuguesa",
        departamento: "Linguística",
    },
    {
        nome: "Prof. Domingos Vieira",
        disciplina: "Economia",
        departamento: "Gestão",
    },
    {
        nome: "Prof.ª Ana Luísa Ferreira",
        disciplina: "Direito Comercial",
        departamento: "Administração",
    },
    {
        nome: "Prof. Nuno Baptista",
        disciplina: "Redes Informáticas",
        departamento: "Informática",
    },
    {
        nome: "Prof.ª Clara Mendonça",
        disciplina: "Marketing",
        departamento: "Comércio",
    },
];

const ortogas = [
    {
        ano: "2024",
        titulo: "Distinção MINED — Excelência Académica",
        descricao:
            "Reconhecimento pelo desempenho exemplar nos exames nacionais.",
    },
    {
        ano: "2022",
        titulo: "Prémio Nacional de Educação Técnica",
        descricao:
            "Melhor escola técnica de Luanda no ensino médio profissional.",
    },
    {
        ano: "2019",
        titulo: "Certificação ISO 9001:2015",
        descricao:
            "Certificação internacional de qualidade no ensino e gestão.",
    },
    {
        ano: "2015",
        titulo: "Distinção do Governo Provincial de Luanda",
        descricao:
            "50 anos de contribuição ao ensino técnico-comercial em Angola.",
    },
];

const stats = [
    { valor: "1965", label: "Ano de fundação" },
    { valor: "60+", label: "Anos de excelência" },
    { valor: "12.000+", label: "Alunos formados" },
    { valor: "180+", label: "Docentes activos" },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
const Avatar = ({ nome, size = 56 }) => {
    const initials = nome
        .split(" ")
        .filter((_, i, a) => i === 0 || i === a.length - 1)
        .map((n) => n[0])
        .join("");
    return (
        <div
            style={{
                width: size,
                height: size,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #E8C200 0%, #c8a800 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: size * 0.33,
                fontWeight: 700,
                color: "#1A1A1A",
                flexShrink: 0,
                fontFamily: "Inter, sans-serif",
            }}
        >
            {initials}
        </div>
    );
};

// ─── Nav ─────────────────────────────────────────────────────────────────────
function Nav() {
    const [open, setOpen] = useState(false);
    const links = [
        "Sobre",
        "Cursos",
        "Dirigentes",
        "Professores",
        "Ortogas",
        "Contacto",
    ];
    return (
        <nav
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 100,
                background: "rgba(249,249,247,0.96)",
                backdropFilter: "blur(12px)",
                borderBottom: "1px solid #EBEBEB",
            }}
        >
            <div
                style={{
                    maxWidth: 1200,
                    margin: "0 auto",
                    padding: "0 32px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    height: 68,
                }}
            >
                <img src={"#"} alt="ITCL" style={{ height: 44 }} />
                {/* Desktop links */}
                <ul
                    style={{
                        display: "flex",
                        gap: 32,
                        listStyle: "none",
                        margin: 0,
                        padding: 0,
                        alignItems: "center",
                    }}
                    className="nav-links"
                >
                    {links.map((l) => (
                        <li key={l}>
                            <a
                                href={`#${l.toLowerCase()}`}
                                style={{
                                    fontSize: 13.5,
                                    fontFamily: "Inter, sans-serif",
                                    color: "#444",
                                    textDecoration: "none",
                                    fontWeight: 500,
                                    letterSpacing: "0.01em",
                                    transition: "color .2s",
                                }}
                                onMouseOver={(e) =>
                                    (e.target.style.color = "#1A1A1A")
                                }
                                onMouseOut={(e) =>
                                    (e.target.style.color = "#444")
                                }
                            >
                                {l}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a
                            href="#contacto"
                            style={{
                                background: "#C8181A",
                                color: "#fff",
                                padding: "8px 20px",
                                borderRadius: 4,
                                fontSize: 13,
                                fontFamily: "Inter, sans-serif",
                                fontWeight: 600,
                                textDecoration: "none",
                                transition: "background .2s",
                            }}
                            onMouseOver={(e) =>
                                (e.target.style.background = "#a81416")
                            }
                            onMouseOut={(e) =>
                                (e.target.style.background = "#C8181A")
                            }
                        >
                            Candidatar-se
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
    return (
        <section
            style={{
                paddingTop: 68,
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                position: "relative",
                overflow: "hidden",
                background: "#F9F9F7",
            }}
        >
            {/* Geometric accent — inspired by the flag/book shape in the logo */}
            <div
                style={{
                    position: "absolute",
                    right: -60,
                    top: "10%",
                    width: 480,
                    height: 580,
                    background: "#E8C200",
                    opacity: 0.08,
                    transform: "skewY(-8deg) rotate(-6deg)",
                    borderRadius: 8,
                }}
            />
            <div
                style={{
                    position: "absolute",
                    right: 60,
                    top: "20%",
                    width: 320,
                    height: 420,
                    background: "#C8181A",
                    opacity: 0.05,
                    transform: "skewY(-8deg) rotate(-6deg)",
                    borderRadius: 8,
                }}
            />

            <div
                style={{
                    maxWidth: 1200,
                    margin: "0 auto",
                    padding: "80px 32px",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 64,
                    alignItems: "center",
                }}
            >
                <div>
                    <div
                        style={{
                            display: "inline-block",
                            background: "#E8C200",
                            height: 3,
                            width: 48,
                            marginBottom: 28,
                        }}
                    />
                    <h1
                        style={{
                            fontFamily: "'Playfair Display', Georgia, serif",
                            fontSize: "clamp(36px, 5vw, 60px)",
                            fontWeight: 700,
                            color: "#1A1A1A",
                            lineHeight: 1.1,
                            margin: "0 0 24px",
                            maxWidth: 520,
                        }}
                    >
                        Formando líderes
                        <br />
                        para Angola
                        <br />
                        desde 1965.
                    </h1>
                    <p
                        style={{
                            fontFamily: "Inter, sans-serif",
                            fontSize: 17,
                            color: "#555",
                            lineHeight: 1.75,
                            margin: "0 0 40px",
                            maxWidth: 460,
                        }}
                    >
                        O Instituto Técnico Comercial de Luanda é uma das mais
                        antigas e conceituadas instituições de ensino
                        técnico-profissional do país, preparando jovens para o
                        mercado de trabalho com rigor, ética e excelência.
                    </p>
                    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                        <a
                            href="#cursos"
                            style={{
                                background: "#1A1A1A",
                                color: "#fff",
                                padding: "14px 28px",
                                borderRadius: 4,
                                fontSize: 14,
                                fontFamily: "Inter, sans-serif",
                                fontWeight: 600,
                                textDecoration: "none",
                                display: "inline-block",
                            }}
                        >
                            Ver cursos disponíveis
                        </a>
                        <a
                            href="#sobre"
                            style={{
                                background: "transparent",
                                color: "#1A1A1A",
                                padding: "14px 28px",
                                borderRadius: 4,
                                fontSize: 14,
                                fontFamily: "Inter, sans-serif",
                                fontWeight: 600,
                                textDecoration: "none",
                                border: "1.5px solid #CCCCCC",
                                display: "inline-block",
                            }}
                        >
                            Conhecer o instituto
                        </a>
                    </div>
                </div>

                {/* Stats grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 2,
                        background: "#E5E5E3",
                    }}
                >
                    {stats.map((s, i) => (
                        <div
                            key={i}
                            style={{
                                background: "#F9F9F7",
                                padding: "36px 32px",
                            }}
                        >
                            <div
                                style={{
                                    fontFamily:
                                        "'Playfair Display', Georgia, serif",
                                    fontSize: 44,
                                    fontWeight: 700,
                                    color: "#1A1A1A",
                                    lineHeight: 1,
                                }}
                            >
                                {s.valor}
                            </div>
                            <div
                                style={{
                                    fontFamily: "Inter, sans-serif",
                                    fontSize: 13,
                                    color: "#888",
                                    marginTop: 8,
                                    fontWeight: 500,
                                }}
                            >
                                {s.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ─── Sobre ────────────────────────────────────────────────────────────────────
function Sobre() {
    return (
        <section
            id="sobre"
            style={{ padding: "100px 32px", background: "#fff" }}
        >
            <div
                style={{
                    maxWidth: 1200,
                    margin: "0 auto",
                    display: "grid",
                    gridTemplateColumns: "1fr 1.4fr",
                    gap: 80,
                    alignItems: "start",
                }}
            >
                <div>
                    <div
                        style={{
                            fontFamily: "Inter, sans-serif",
                            fontSize: 11,
                            fontWeight: 700,
                            color: "#C8181A",
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            marginBottom: 16,
                        }}
                    >
                        O Instituto
                    </div>
                    <h2
                        style={{
                            fontFamily: "'Playfair Display', Georgia, serif",
                            fontSize: 38,
                            fontWeight: 700,
                            color: "#1A1A1A",
                            lineHeight: 1.2,
                            margin: "0 0 32px",
                        }}
                    >
                        Uma escola técnica com história
                    </h2>
                    <div
                        style={{
                            width: 48,
                            height: 3,
                            background: "#E8C200",
                            marginBottom: 32,
                        }}
                    />
                    <p
                        style={{
                            fontFamily: "Inter, sans-serif",
                            fontSize: 16,
                            color: "#555",
                            lineHeight: 1.8,
                            marginBottom: 20,
                        }}
                    >
                        Fundado em 1965, o ITCL nasceu com a missão de formar
                        quadros técnicos e comerciais para suprir as
                        necessidades do tecido empresarial angolano. Ao longo de
                        mais de seis décadas, tornou-se referência nacional no
                        ensino médio profissional.
                    </p>
                    <p
                        style={{
                            fontFamily: "Inter, sans-serif",
                            fontSize: 16,
                            color: "#555",
                            lineHeight: 1.8,
                        }}
                    >
                        Com um currículo actualizado, corpo docente qualificado
                        e infraestruturas modernas, o ITCL prepara os seus
                        alunos para os desafios do mundo contemporâneo, aliando
                        a sólida base teórica à prática profissional.
                    </p>
                </div>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 24,
                    }}
                >
                    {[
                        {
                            titulo: "Missão",
                            texto: "Formar profissionais técnicos com competências sólidas, valores éticos e capacidade de contribuir para o desenvolvimento sustentável de Angola.",
                        },
                        {
                            titulo: "Visão",
                            texto: "Ser reconhecida como a melhor instituição de ensino técnico-comercial de Angola até 2030, com padrões internacionais de qualidade.",
                        },
                        {
                            titulo: "Valores",
                            texto: "Rigor académico, integridade, respeito pela diversidade, inovação pedagógica e compromisso com a excelência e o desenvolvimento nacional.",
                        },
                        {
                            titulo: "Acreditação",
                            texto: "Instituição reconhecida e licenciada pelo Ministério da Educação de Angola, com certificação de qualidade ISO 9001:2015.",
                        },
                    ].map((item, i) => (
                        <div
                            key={i}
                            style={{
                                padding: "28px 24px",
                                border: "1px solid #EBEBEB",
                                borderTop: `3px solid ${i % 2 === 0 ? "#E8C200" : "#C8181A"}`,
                            }}
                        >
                            <div
                                style={{
                                    fontFamily:
                                        "'Playfair Display', Georgia, serif",
                                    fontSize: 18,
                                    fontWeight: 700,
                                    color: "#1A1A1A",
                                    marginBottom: 12,
                                }}
                            >
                                {item.titulo}
                            </div>
                            <p
                                style={{
                                    fontFamily: "Inter, sans-serif",
                                    fontSize: 14,
                                    color: "#666",
                                    lineHeight: 1.7,
                                    margin: 0,
                                }}
                            >
                                {item.texto}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ─── Cursos ───────────────────────────────────────────────────────────────────
function Cursos() {
    const [activo, setActivo] = useState(0);
    return (
        <section
            id="cursos"
            style={{ padding: "100px 32px", background: "#F9F9F7" }}
        >
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                <div style={{ marginBottom: 56 }}>
                    <div
                        style={{
                            fontFamily: "Inter, sans-serif",
                            fontSize: 11,
                            fontWeight: 700,
                            color: "#C8181A",
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            marginBottom: 16,
                        }}
                    >
                        Oferta Formativa
                    </div>
                    <h2
                        style={{
                            fontFamily: "'Playfair Display', Georgia, serif",
                            fontSize: 38,
                            fontWeight: 700,
                            color: "#1A1A1A",
                            lineHeight: 1.2,
                            margin: 0,
                        }}
                    >
                        Cursos que leccionamos
                    </h2>
                </div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "280px 1fr",
                        gap: 2,
                        background: "#E5E5E3",
                    }}
                >
                    {/* Tabs */}
                    <div style={{ background: "#F9F9F7" }}>
                        {cursos.map((c, i) => (
                            <button
                                key={i}
                                onClick={() => setActivo(i)}
                                style={{
                                    display: "block",
                                    width: "100%",
                                    padding: "20px 24px",
                                    textAlign: "left",
                                    background:
                                        activo === i
                                            ? "#1A1A1A"
                                            : "transparent",
                                    color: activo === i ? "#fff" : "#555",
                                    border: "none",
                                    cursor: "pointer",
                                    fontFamily: "Inter, sans-serif",
                                    fontSize: 14,
                                    fontWeight: 600,
                                    borderLeft:
                                        activo === i
                                            ? "3px solid #E8C200"
                                            : "3px solid transparent",
                                    transition: "all .2s",
                                }}
                            >
                                {c.area}
                            </button>
                        ))}
                    </div>
                    {/* Content */}
                    <div style={{ background: "#fff", padding: "40px 48px" }}>
                        <h3
                            style={{
                                fontFamily:
                                    "'Playfair Display', Georgia, serif",
                                fontSize: 26,
                                fontWeight: 700,
                                color: "#1A1A1A",
                                marginTop: 0,
                                marginBottom: 8,
                            }}
                        >
                            {cursos[activo].area}
                        </h3>
                        <div
                            style={{
                                width: 36,
                                height: 2,
                                background: "#E8C200",
                                marginBottom: 32,
                            }}
                        />
                        <ul
                            style={{
                                listStyle: "none",
                                padding: 0,
                                margin: 0,
                                display: "grid",
                                gap: 12,
                            }}
                        >
                            {cursos[activo].items.map((item, j) => (
                                <li
                                    key={j}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 16,
                                        padding: "16px 20px",
                                        border: "1px solid #EBEBEB",
                                        borderRadius: 2,
                                        fontFamily: "Inter, sans-serif",
                                        fontSize: 15,
                                        color: "#333",
                                    }}
                                >
                                    <span
                                        style={{
                                            width: 8,
                                            height: 8,
                                            background: "#E8C200",
                                            borderRadius: "50%",
                                            flexShrink: 0,
                                        }}
                                    />
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <p
                            style={{
                                fontFamily: "Inter, sans-serif",
                                fontSize: 13,
                                color: "#888",
                                marginTop: 32,
                                lineHeight: 1.6,
                            }}
                        >
                            Duração: 3 anos · Grau: Médio Profissional ·
                            Certificado pelo MINED Angola
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ─── Dirigentes ───────────────────────────────────────────────────────────────
function Dirigentes() {
    return (
        <section
            id="dirigentes"
            style={{ padding: "100px 32px", background: "#fff" }}
        >
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                <div style={{ marginBottom: 56 }}>
                    <div
                        style={{
                            fontFamily: "Inter, sans-serif",
                            fontSize: 11,
                            fontWeight: 700,
                            color: "#C8181A",
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            marginBottom: 16,
                        }}
                    >
                        Liderança
                    </div>
                    <h2
                        style={{
                            fontFamily: "'Playfair Display', Georgia, serif",
                            fontSize: 38,
                            fontWeight: 700,
                            color: "#1A1A1A",
                            lineHeight: 1.2,
                            margin: 0,
                        }}
                    >
                        Direcção do instituto
                    </h2>
                </div>

                {/* Actuais em destaque */}
                <div style={{ marginBottom: 48 }}>
                    <div
                        style={{
                            fontFamily: "Inter, sans-serif",
                            fontSize: 12,
                            fontWeight: 600,
                            color: "#888",
                            marginBottom: 24,
                            letterSpacing: "0.06em",
                        }}
                    >
                        Direcção actual
                    </div>
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fit, minmax(320px, 1fr))",
                            gap: 24,
                        }}
                    >
                        {dirigentes
                            .filter((d) => d.actual)
                            .map((d, i) => (
                                <div
                                    key={i}
                                    style={{
                                        display: "flex",
                                        gap: 20,
                                        alignItems: "center",
                                        padding: "28px 32px",
                                        border: "1px solid #EBEBEB",
                                        borderTop: "3px solid #E8C200",
                                    }}
                                >
                                    <Avatar nome={d.nome} size={64} />
                                    <div>
                                        <div
                                            style={{
                                                fontFamily:
                                                    "'Playfair Display', Georgia, serif",
                                                fontSize: 18,
                                                fontWeight: 700,
                                                color: "#1A1A1A",
                                                marginBottom: 4,
                                            }}
                                        >
                                            {d.nome}
                                        </div>
                                        <div
                                            style={{
                                                fontFamily: "Inter, sans-serif",
                                                fontSize: 13,
                                                color: "#C8181A",
                                                fontWeight: 600,
                                                marginBottom: 4,
                                            }}
                                        >
                                            {d.cargo}
                                        </div>
                                        <div
                                            style={{
                                                fontFamily: "Inter, sans-serif",
                                                fontSize: 12,
                                                color: "#999",
                                            }}
                                        >
                                            {d.periodo}
                                        </div>
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>

                {/* Anteriores */}
                <div>
                    <div
                        style={{
                            fontFamily: "Inter, sans-serif",
                            fontSize: 12,
                            fontWeight: 600,
                            color: "#888",
                            marginBottom: 24,
                            letterSpacing: "0.06em",
                        }}
                    >
                        Directores anteriores
                    </div>
                    <div
                        style={{
                            display: "grid",
                            gap: 1,
                            background: "#EBEBEB",
                        }}
                    >
                        {dirigentes
                            .filter((d) => !d.actual)
                            .map((d, i) => (
                                <div
                                    key={i}
                                    style={{
                                        display: "flex",
                                        gap: 20,
                                        alignItems: "center",
                                        padding: "20px 28px",
                                        background: "#fff",
                                    }}
                                >
                                    <Avatar nome={d.nome} size={44} />
                                    <div style={{ flex: 1 }}>
                                        <div
                                            style={{
                                                fontFamily: "Inter, sans-serif",
                                                fontSize: 15,
                                                fontWeight: 600,
                                                color: "#1A1A1A",
                                            }}
                                        >
                                            {d.nome}
                                        </div>
                                        <div
                                            style={{
                                                fontFamily: "Inter, sans-serif",
                                                fontSize: 13,
                                                color: "#888",
                                            }}
                                        >
                                            {d.cargo}
                                        </div>
                                    </div>
                                    <div
                                        style={{
                                            fontFamily: "Inter, sans-serif",
                                            fontSize: 13,
                                            color: "#AAA",
                                            fontWeight: 500,
                                        }}
                                    >
                                        {d.periodo}
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

// ─── Professores ──────────────────────────────────────────────────────────────
function Professores() {
    return (
        <section
            id="professores"
            style={{ padding: "100px 32px", background: "#F9F9F7" }}
        >
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                <div style={{ marginBottom: 56 }}>
                    <div
                        style={{
                            fontFamily: "Inter, sans-serif",
                            fontSize: 11,
                            fontWeight: 700,
                            color: "#C8181A",
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            marginBottom: 16,
                        }}
                    >
                        Corpo Docente
                    </div>
                    <h2
                        style={{
                            fontFamily: "'Playfair Display', Georgia, serif",
                            fontSize: 38,
                            fontWeight: 700,
                            color: "#1A1A1A",
                            lineHeight: 1.2,
                            margin: "0 0 16px",
                        }}
                    >
                        Os nossos professores
                    </h2>
                    <p
                        style={{
                            fontFamily: "Inter, sans-serif",
                            fontSize: 16,
                            color: "#666",
                            maxWidth: 520,
                            lineHeight: 1.7,
                            margin: 0,
                        }}
                    >
                        Um corpo docente experiente, formado em universidades
                        nacionais e internacionais, comprometido com a qualidade
                        do ensino.
                    </p>
                </div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fill, minmax(260px, 1fr))",
                        gap: 24,
                    }}
                >
                    {professores.map((p, i) => (
                        <div
                            key={i}
                            style={{
                                background: "#fff",
                                padding: "24px",
                                display: "flex",
                                gap: 16,
                                alignItems: "center",
                                border: "1px solid #EBEBEB",
                            }}
                        >
                            <Avatar nome={p.nome} size={48} />
                            <div>
                                <div
                                    style={{
                                        fontFamily: "Inter, sans-serif",
                                        fontSize: 14,
                                        fontWeight: 700,
                                        color: "#1A1A1A",
                                        marginBottom: 2,
                                    }}
                                >
                                    {p.nome}
                                </div>
                                <div
                                    style={{
                                        fontFamily: "Inter, sans-serif",
                                        fontSize: 12,
                                        color: "#555",
                                        marginBottom: 2,
                                    }}
                                >
                                    {p.disciplina}
                                </div>
                                <div
                                    style={{
                                        fontFamily: "Inter, sans-serif",
                                        fontSize: 11,
                                        color: "#AAA",
                                    }}
                                >
                                    {p.departamento}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <p
                    style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: 14,
                        color: "#AAA",
                        marginTop: 40,
                        textAlign: "center",
                    }}
                >
                    + 180 docentes activos em todos os departamentos
                </p>
            </div>
        </section>
    );
}

// ─── Ortogas ──────────────────────────────────────────────────────────────────
function Ortogas() {
    return (
        <section
            id="ortogas"
            style={{ padding: "100px 32px", background: "#1A1A1A" }}
        >
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                <div style={{ marginBottom: 56 }}>
                    <div
                        style={{
                            fontFamily: "Inter, sans-serif",
                            fontSize: 11,
                            fontWeight: 700,
                            color: "#E8C200",
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            marginBottom: 16,
                        }}
                    >
                        Reconhecimentos
                    </div>
                    <h2
                        style={{
                            fontFamily: "'Playfair Display', Georgia, serif",
                            fontSize: 38,
                            fontWeight: 700,
                            color: "#fff",
                            lineHeight: 1.2,
                            margin: 0,
                        }}
                    >
                        Ortogas & distinções
                    </h2>
                </div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(auto-fit, minmax(260px, 1fr))",
                        gap: 2,
                        background: "#333",
                    }}
                >
                    {ortogas.map((o, i) => (
                        <div
                            key={i}
                            style={{
                                background: "#1A1A1A",
                                padding: "36px 32px",
                            }}
                        >
                            <div
                                style={{
                                    fontFamily:
                                        "'Playfair Display', Georgia, serif",
                                    fontSize: 42,
                                    fontWeight: 700,
                                    color: "#E8C200",
                                    lineHeight: 1,
                                    marginBottom: 20,
                                }}
                            >
                                {o.ano}
                            </div>
                            <div
                                style={{
                                    fontFamily: "Inter, sans-serif",
                                    fontSize: 15,
                                    fontWeight: 700,
                                    color: "#fff",
                                    marginBottom: 12,
                                    lineHeight: 1.4,
                                }}
                            >
                                {o.titulo}
                            </div>
                            <p
                                style={{
                                    fontFamily: "Inter, sans-serif",
                                    fontSize: 14,
                                    color: "#AAA",
                                    lineHeight: 1.7,
                                    margin: 0,
                                }}
                            >
                                {o.descricao}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
    return (
        <footer
            id="contacto"
            style={{
                background: "#111",
                color: "#fff",
                padding: "72px 32px 0",
            }}
        >
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "2fr 1fr 1fr 1fr",
                        gap: 48,
                        paddingBottom: 56,
                        borderBottom: "1px solid #2A2A2A",
                    }}
                >
                    {/* Col 1 */}
                    <div>
                        <img
                            src={"#"}
                            alt="ITCL"
                            style={{
                                height: 50,
                                marginBottom: 24,
                                filter: "brightness(1.2)",
                            }}
                        />
                        <p
                            style={{
                                fontFamily: "Inter, sans-serif",
                                fontSize: 14,
                                color: "#888",
                                lineHeight: 1.8,
                                maxWidth: 300,
                                margin: "0 0 24px",
                            }}
                        >
                            Instituto Técnico Comercial de Luanda — formando
                            profissionais qualificados para o desenvolvimento de
                            Angola desde 1965.
                        </p>
                        <div style={{ display: "flex", gap: 12 }}>
                            {["Facebook", "Instagram", "LinkedIn"].map((s) => (
                                <a
                                    key={s}
                                    href="#"
                                    style={{
                                        fontFamily: "Inter, sans-serif",
                                        fontSize: 11,
                                        color: "#666",
                                        padding: "6px 12px",
                                        border: "1px solid #333",
                                        borderRadius: 2,
                                        textDecoration: "none",
                                        transition: "border-color .2s",
                                    }}
                                    onMouseOver={(e) =>
                                        (e.target.style.borderColor = "#E8C200")
                                    }
                                    onMouseOut={(e) =>
                                        (e.target.style.borderColor = "#333")
                                    }
                                >
                                    {s}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Col 2 */}
                    <div>
                        <div
                            style={{
                                fontFamily: "Inter, sans-serif",
                                fontSize: 11,
                                fontWeight: 700,
                                color: "#E8C200",
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                marginBottom: 24,
                            }}
                        >
                            Escola
                        </div>
                        {[
                            "Sobre o ITCL",
                            "Cursos",
                            "Calendário Escolar",
                            "Biblioteca",
                            "Galeria",
                        ].map((item) => (
                            <div key={item} style={{ marginBottom: 12 }}>
                                <a
                                    href="#"
                                    style={{
                                        fontFamily: "Inter, sans-serif",
                                        fontSize: 14,
                                        color: "#777",
                                        textDecoration: "none",
                                        transition: "color .2s",
                                    }}
                                    onMouseOver={(e) =>
                                        (e.target.style.color = "#fff")
                                    }
                                    onMouseOut={(e) =>
                                        (e.target.style.color = "#777")
                                    }
                                >
                                    {item}
                                </a>
                            </div>
                        ))}
                    </div>

                    {/* Col 3 */}
                    <div>
                        <div
                            style={{
                                fontFamily: "Inter, sans-serif",
                                fontSize: 11,
                                fontWeight: 700,
                                color: "#E8C200",
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                marginBottom: 24,
                            }}
                        >
                            Alunos
                        </div>
                        {[
                            "Candidaturas",
                            "Portal do Aluno",
                            "Propinas",
                            "Apoio Psicológico",
                            "Secretaria",
                        ].map((item) => (
                            <div key={item} style={{ marginBottom: 12 }}>
                                <a
                                    href="#"
                                    style={{
                                        fontFamily: "Inter, sans-serif",
                                        fontSize: 14,
                                        color: "#777",
                                        textDecoration: "none",
                                        transition: "color .2s",
                                    }}
                                    onMouseOver={(e) =>
                                        (e.target.style.color = "#fff")
                                    }
                                    onMouseOut={(e) =>
                                        (e.target.style.color = "#777")
                                    }
                                >
                                    {item}
                                </a>
                            </div>
                        ))}
                    </div>

                    {/* Col 4 */}
                    <div>
                        <div
                            style={{
                                fontFamily: "Inter, sans-serif",
                                fontSize: 11,
                                fontWeight: 700,
                                color: "#E8C200",
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                marginBottom: 24,
                            }}
                        >
                            Contacto
                        </div>
                        <div style={{ display: "grid", gap: 16 }}>
                            {[
                                {
                                    label: "Endereço",
                                    valor: "Rua do Comércio, Luanda, Angola",
                                },
                                {
                                    label: "Telefone",
                                    valor: "+244 222 334 455",
                                },
                                { label: "Email", valor: "geral@itcl.edu.ao" },
                                {
                                    label: "Horário",
                                    valor: "Seg–Sex: 7h00–18h30",
                                },
                            ].map((c) => (
                                <div key={c.label}>
                                    <div
                                        style={{
                                            fontFamily: "Inter, sans-serif",
                                            fontSize: 11,
                                            color: "#555",
                                            marginBottom: 2,
                                        }}
                                    >
                                        {c.label}
                                    </div>
                                    <div
                                        style={{
                                            fontFamily: "Inter, sans-serif",
                                            fontSize: 14,
                                            color: "#CCC",
                                        }}
                                    >
                                        {c.valor}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "24px 0",
                        flexWrap: "wrap",
                        gap: 16,
                    }}
                >
                    <div
                        style={{
                            fontFamily: "Inter, sans-serif",
                            fontSize: 13,
                            color: "#555",
                        }}
                    >
                        © {new Date().getFullYear()} Instituto Técnico Comercial
                        de Luanda. Todos os direitos reservados.
                    </div>
                    <div style={{ display: "flex", gap: 24 }}>
                        {["Política de Privacidade", "Termos de Uso"].map(
                            (item) => (
                                <a
                                    key={item}
                                    href="#"
                                    style={{
                                        fontFamily: "Inter, sans-serif",
                                        fontSize: 13,
                                        color: "#555",
                                        textDecoration: "none",
                                    }}
                                    onMouseOver={(e) =>
                                        (e.target.style.color = "#fff")
                                    }
                                    onMouseOut={(e) =>
                                        (e.target.style.color = "#555")
                                    }
                                >
                                    {item}
                                </a>
                            ),
                        )}
                    </div>
                </div>
            </div>
        </footer>
    );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; background: #F9F9F7; }
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
        }
      `}</style>
            <Nav />
            <Hero />
            <Sobre />
            <Cursos />
            <Dirigentes />
            <Professores />
            <Ortogas />
            <Footer />
        </>
    );
}
