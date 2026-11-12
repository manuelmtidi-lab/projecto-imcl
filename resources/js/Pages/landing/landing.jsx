import { useState, useEffect, useRef } from "react";

const SIGLA = "ITCL";
const NAME = "Instituto Técnico Comercial de Luanda";
/* Paleta do protótipo (amarelo, vermelho, preto) — confirmar com o logótipo oficial */
const Y = "#FFDE00",
    R = "#D9232E",
    K = "#141414",
    SOFT = "#f6f5f3";
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = "cubic-bezier(.2,.8,.2,1)";
const ini = (n) =>
    n
        .split(" ")
        .filter((w) => w.length > 2)
        .slice(0, 2)
        .map((w) => w[0])
        .join("");
const W =
    "mx-auto w-full max-w-7xl px-5 md:px-8"; /* container único da página */

function useIn() {
    const r = useRef();
    const [v, s] = useState(false);
    useEffect(() => {
        const o = new IntersectionObserver(
            ([e]) => e.isIntersecting && (s(true), o.disconnect()),
            { threshold: 0.2 },
        );
        r.current && o.observe(r.current);
        return () => o.disconnect();
    }, []);
    return [r, v];
}
function useScroll(ref, fn) {
    useEffect(() => {
        let raf;
        const run = () =>
            ref.current &&
            fn(ref.current, ref.current.getBoundingClientRect(), innerHeight);
        const on = () => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(run);
        };
        run();
        addEventListener("scroll", on, { passive: true });
        return () => {
            cancelAnimationFrame(raf);
            removeEventListener("scroll", on);
        };
    }, []);
}
const Mask = ({ children, on = true, d = 0 }) => (
    <span className="block overflow-hidden" style={{ paddingBottom: ".12em" }}>
        <span
            className="block"
            style={{
                transform: on ? "none" : "translateY(110%)",
                transition: `transform 1s ${ease} ${d}s`,
            }}
        >
            {children}
        </span>
    </span>
);
const Rise = ({ children, d = 0, className = "" }) => {
    const [r, v] = useIn();
    return (
        <div
            ref={r}
            className={className}
            style={{
                opacity: v ? 1 : 0,
                transform: v ? "none" : "translateY(18px)",
                transition: `all .9s ${ease} ${d}s`,
            }}
        >
            {children}
        </div>
    );
};
const Head = ({ title, sub, light }) => {
    const [r, v] = useIn();
    return (
        <div ref={r}>
            <h2
                className={
                    "text-3xl font-semibold tracking-tight md:text-4xl " +
                    (light ? "text-white" : "text-zinc-950")
                }
            >
                <Mask on={v}>{title}</Mask>
            </h2>
            <p
                className={
                    "mt-3 max-w-sm " +
                    (light ? "text-white/50" : "text-zinc-500")
                }
                style={{ opacity: v ? 1 : 0, transition: "opacity 1s .3s" }}
            >
                {sub}
            </p>
        </div>
    );
};
const Tri = () => (
    <span className="inline-flex w-10 h-1 overflow-hidden rounded-full">
        <i className="flex-1" style={{ background: K }} />
        <i className="flex-1" style={{ background: R }} />
        <i className="flex-1" style={{ background: Y }} />
    </span>
);

/* ---------- Conteúdo (cursos reais; descrições e disciplinas são exemplo) ---------- */
const sobre = {
    texto: "O Instituto Técnico Comercial de Luanda forma profissionais de nível médio e técnico nas áreas comercial, contabilística, informática e de gestão, contribuindo para o crescimento empresarial do país.",
    pontos: [
        "Ensino técnico-profissional certificado",
        "Laboratórios de informática e contabilidade",
        "Estágios em empresas parceiras",
        "Corpo docente experiente e qualificado",
        "Projectos de empreendedorismo juvenil",
    ],
};
const cursos = [
    {
        n: "Técnico de Gestão de Recursos Humanos",
        d: "Recrutamento, administração de pessoal e relações laborais.",
        m: [
            "Gestão de pessoas",
            "Legislação laboral",
            "Comunicação",
            "Informática",
        ],
    },
    {
        n: "Técnico de Finanças",
        d: "Gestão financeira, orçamentos e operações bancárias.",
        m: [
            "Matemática financeira",
            "Economia",
            "Fiscalidade",
            "Contabilidade",
        ],
    },
    {
        n: "Técnico de Comércio",
        d: "Técnicas de venda, atendimento e gestão de pequenos negócios.",
        m: ["Marketing", "Vendas", "Logística", "Empreendedorismo"],
    },
    {
        n: "Técnico de Secretariado",
        d: "Organização de serviços, arquivo e comunicação institucional.",
        m: ["Comunicação", "Arquivo", "Inglês", "Atendimento"],
    },
    {
        n: "Técnico de Contabilidade",
        d: "Escrituração, fiscalidade e análise de contas.",
        m: ["Contabilidade geral", "Fiscalidade", "Economia", "Informática"],
    },
    {
        n: "Técnico de Informática de Gestão",
        d: "Sistemas, bases de dados e ferramentas digitais para a gestão.",
        m: ["Programação", "Bases de dados", "Redes", "Sistemas de informação"],
    },
];
const dirs = [
    { n: "Nome do Diretor Atual", p: "2021 — hoje", y: "2021", now: true },
    { n: "Diretor Anterior Um", p: "2015 — 2021", y: "2015" },
    { n: "Diretor Anterior Dois", p: "2009 — 2015", y: "2009" },
    { n: "Diretor Anterior Três", p: "2003 — 2009", y: "2003" },
];
/* Fotos em public/docentes/ — remove o img de quem não tiver foto (mostra as iniciais) */
const profs = [
    {
        n: "Maria Fernanda Costa",
        r: "Professora de Contabilidade",
        img: "/images/maria.png",
    },
    {
        n: "João Baptista Neto",
        r: "Professor de Informática de Gestão",
        img: "/images/joao.png",
    },
    {
        n: "Ana Paula Domingos",
        r: "Professora de Língua Portuguesa",
        img: "/images/ana.png",
    },
    {
        n: "Carlos Manuel Silva",
        r: "Professor de Finanças",
        img: "/images/carlos.png",
    },
    {
        n: "Teresa Kialunda",
        r: "Professora de Secretariado",
        img: "/images/teresa.png",
    },
    {
        n: "Pedro Miguel Afonso",
        r: "Professor de Comércio",
        img: "/images/pedro.png",
    },
    {
        n: "Luísa Gomes Tavares",
        r: "Professora de Recursos Humanos",
        img: "/images/ana.png",
    },
    {
        n: "Domingos Cardoso",
        r: "Professor de Matemática",
        img: "/images/carlos.png",
    },
];
/* Alunos: exemplo. Sem img = mostra as iniciais. melhor = destaque; classe = filtro */
const alunos = [
    {
        n: "Nome do Aluno Um",
        c: "Gestão Comercial",
        classe: "12",
        melhor: true,
        d: "Média geral: 18 valores. Delegado de turma e voluntário na biblioteca.",
        a: "2025/2026",
    },
    {
        n: "Nome da Aluna Dois",
        c: "Contabilidade",
        classe: "12",
        melhor: true,
        d: "Média geral: 19 valores. Presidente do clube de matemática.",
        a: "2025/2026",
    },
    {
        n: "Nome do Aluno Três",
        c: "Informática",
        classe: "10",
        d: "Vencedor do concurso inter-escolar de programação.",
        a: "2025/2026",
    },
    {
        n: "Nome da Aluna Quatro",
        c: "Recursos Humanos",
        classe: "10",
        d: "Activista estudantil e organizadora da semana cultural.",
        a: "2025/2026",
    },
    {
        n: "Nome do Aluno Cinco",
        c: "Logística",
        classe: "12",
        melhor: true,
        d: "Média geral: 17 valores; melhor trabalho de estágio curricular.",
        a: "2024/2025",
    },
    {
        n: "Nome da Aluna Seis",
        c: "Secretariado",
        classe: "10",
        d: "Redactora do jornal escolar “O Comercial”.",
        a: "2025/2026",
    },
    {
        n: "Nome da Aluna Sete",
        c: "Informática",
        classe: "10",
        melhor: true,
        d: "Média geral: 18 valores; embaixadora da saúde escolar.",
        a: "2025/2026",
    },
    {
        n: "Nome do Aluno Oito",
        c: "Gestão Comercial",
        classe: "12",
        d: "Capitão da equipa de futsal e monitor de apoio escolar.",
        a: "2025/2026",
    },
];
const filtrosAlunos = [
    ["todos", "Todos"],
    ["melhor", "Melhores alunos"],
    ["12", "12ª Classe"],
    ["10", "10ª Classe"],
];
const cols = [
    {
        sp: -24,
        t: [
            ["Entrega de diplomas", 1.25, Y],
            ["Turma de Informática", 0.8, "#e4e4e7"],
        ],
    },
    {
        sp: 20,
        t: [
            ["Juramento dos finalistas", 0.85, "#e4e4e7"],
            ["Foto de turma", 1.3, K],
        ],
    },
    {
        sp: -16,
        t: [
            ["Corpo docente", 1.1, "#e4e4e7"],
            ["Família e amigos", 0.95, "#d4d4d8"],
        ],
    },
];
/* Notícias: exemplo */
const noticias = [
    {
        data: "15 Out 2026",
        t: "Abertura das matrículas para 2026/2027",
        d: "As candidaturas estão abertas para todos os cursos de nível médio técnico. Vagas limitadas.",
    },
    {
        data: "02 Out 2026",
        t: "ITCL vence concurso nacional de empreendedorismo escolar",
        d: "O projecto “Feira Digital do Comércio” conquistou o primeiro lugar à escala nacional.",
    },
    {
        data: "20 Set 2026",
        t: "Novos laboratórios de informática inaugurados",
        d: "O instituto reforçou a sua capacidade tecnológica com 60 novos computadores e internet de alta velocidade.",
    },
];
const contactos = [
    ["Endereço", "Luanda, Angola (morada a confirmar)"],
    ["Telefone", "+244 000 000 000"],
    ["E-mail", "geral@itcl.ao"],
    ["Horário de atendimento", "Segunda a Sexta: 07h30 — 15h30"],
];
const assuntos = [
    "Matrículas",
    "Informações gerais",
    "Parcerias / Estágios",
    "Outro assunto",
];
const campo =
    "w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition-colors focus:border-white/50";

export default function ITCL({ logo }) {
    const [on, setOn] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [topo, setTopo] = useState(false);
    const [menu, setMenu] = useState(false);
    const [open, setOpen] = useState(0);
    const [filtro, setFiltro] = useState("todos");
    const [enviado, setEnviado] = useState(false);
    const par = useRef();
    console.log(logo);
    const logoUrl = `http://localhost:8000/${logo}`; // Ajuste conforme necessário para o caminho correto do logotipo

    useEffect(() => {
        const t = setTimeout(() => setOn(true), 60);
        const s = () => {
            setScrolled(scrollY > 8);
            setTopo(scrollY > 700);
        };
        s();
        addEventListener("scroll", s, { passive: true });
        return () => {
            clearTimeout(t);
            removeEventListener("scroll", s);
        };
    }, []);
    useScroll(par, (el, r, vh) => {
        const p = clamp((vh - r.top) / (vh + r.height));
        el.querySelectorAll("[data-sp]").forEach(
            (c) =>
                (c.style.transform = `translateY(${(p - 0.5) * c.dataset.sp * 3}px)`),
        );
    });
    const links = [
        ["Sobre", "#sobre"],
        ["Cursos", "#cursos"],
        ["Direção", "#direcao"],
        ["Docentes", "#docentes"],
        ["Alunos", "#alunos"],
        ["Finalistas", "#finalistas"],
        ["Notícias", "#noticias"],
    ];
    const alunosVisiveis = alunos.filter((a) =>
        filtro === "todos"
            ? true
            : filtro === "melhor"
              ? a.melhor
              : a.classe === filtro,
    );
    const enviar = (e) => {
        e.preventDefault();
        e.target.reset();
        setEnviado(true);
        setTimeout(() => setEnviado(false), 5000);
    };

    return (
        <div
            className="bg-white text-zinc-950"
            style={{
                fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
            }}
        >
            <style>{`
        html{scroll-behavior:smooth}
        section[id]{scroll-margin-top:4rem}
        .acc{display:grid;grid-template-rows:0fr;transition:grid-template-rows .55s ${ease}}
        .acc[data-open="true"]{grid-template-rows:1fr}
        .acc>div{overflow:hidden}
        .row{position:relative;cursor:pointer}
        .row::after{content:"";position:absolute;left:0;bottom:-1px;height:1px;width:100%;background:${K};transform:scaleX(0);transform-origin:left;transition:transform .6s ${ease}}
        .row:hover::after,.row[data-open="true"]::after{transform:scaleX(1)}
        .ph{transition:transform .8s ${ease}}
        figure:hover .ph{transform:scale(1.04)}
        .split{display:grid;gap:40px}
        @media(min-width:768px){.split{grid-template-columns:minmax(0,1fr) minmax(0,2.6fr)}}
        .tc{position:relative;overflow:hidden;outline:none}
        .tc .up{transform:translateY(101%);transition:transform .6s ${ease}}
        .tc:hover .up,.tc:focus-visible .up{transform:none}
        .nw{position:relative}
        .nw::after{content:"";position:absolute;left:0;bottom:-1px;height:2px;width:100%;background:${Y};transform:scaleX(0);transform-origin:left;transition:transform .6s ${ease}}
        .nw:hover::after{transform:scaleX(1)}
        @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
      `}</style>

            {/* Cabeçalho fixo, largura total */}
            <header
                className="fixed inset-x-0 top-0 transition-colors duration-300 border-b"
                style={{
                    zIndex: 50,
                    background:
                        scrolled || menu
                            ? "rgba(255,255,255,.82)"
                            : "transparent",
                    backdropFilter: scrolled || menu ? "blur(12px)" : "none",
                    borderColor: scrolled || menu ? "#e4e4e7" : "transparent",
                }}
            >
                <div className={W + " flex h-16 items-center justify-between"}>
                    <a href="#top" className="flex items-center shrink-0">
                        <img
                            src="/logo_itcl.png"
                            alt="Logo ITCL"
                            className="object-contain w-auto h-12 md:h-14"
                        />
                    </a>

                    <nav className="items-center hidden gap-1 lg:flex">
                        {links.map(([l, h]) => (
                            <a
                                key={l}
                                href={h}
                                className="px-3 py-2 text-sm transition-colors rounded-md text-zinc-500 hover:text-zinc-950"
                            >
                                {l}
                            </a>
                        ))}
                        <a
                            href="#contactos"
                            className="px-4 py-2 ml-3 text-sm font-medium text-white rounded-lg"
                            style={{ background: K }}
                        >
                            Contactos
                        </a>
                    </nav>
                    <button
                        className="px-3 py-2 text-sm rounded-md text-zinc-600 lg:hidden"
                        onClick={() => setMenu(!menu)}
                    >
                        {menu ? "Fechar" : "Menu"}
                    </button>
                </div>
                {menu && (
                    <div className={W + " grid gap-1 pb-4 lg:hidden"}>
                        {[...links, ["Contactos", "#contactos"]].map(
                            ([l, h]) => (
                                <a
                                    key={l}
                                    href={h}
                                    onClick={() => setMenu(false)}
                                    className="rounded-lg px-3 py-2.5 text-sm text-zinc-700"
                                >
                                    {l}
                                </a>
                            ),
                        )}
                    </div>
                )}
            </header>

            {/* Hero */}
            <section
                id="top"
                className="relative overflow-hidden pt-36 md:pt-44"
            >
                <div className={W}>
                    <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_.75fr]">
                    <div className="max-w-3xl">
                        <div
                            className="flex items-center gap-3 text-sm text-zinc-500"
                            style={{
                                opacity: on ? 1 : 0,
                                transition: "opacity 1s",
                            }}
                        >
                            <Tri />
                            Escola pública · Luanda, Angola
                        </div>
                        <h1
                            className="mt-6 font-semibold text-zinc-950"
                            style={{
                                fontSize: "clamp(2.4rem,5.6vw,4.5rem)",
                                lineHeight: 1.02,
                                letterSpacing: "-0.045em",
                            }}
                        >
                            <Mask on={on} d={0.1}>
                                Formação técnica para
                            </Mask>
                            <Mask on={on} d={0.2}>
                                <span
                                    style={{
                                        boxShadow: `inset 0 -.16em 0 ${Y}`,
                                    }}
                                >
                                    quem vai fazer carreira.
                                </span>
                            </Mask>
                        </h1>
                        <p
                            className="max-w-xl mt-6 text-lg text-zinc-500"
                            style={{
                                opacity: on ? 1 : 0,
                                transform: on ? "none" : "translateY(12px)",
                                transition: `all 1s ${ease} .5s`,
                            }}
                        >
                            O {NAME} prepara técnicos em seis áreas, da
                            contabilidade à informática de gestão.
                        </p>
                        <div
                            className="flex flex-wrap gap-3 mt-8"
                            style={{
                                opacity: on ? 1 : 0,
                                transition: "opacity 1s .65s",
                            }}
                        >
                            <a
                                href="#cursos"
                                className="rounded-lg px-5 py-2.5 text-sm font-medium text-white"
                                style={{ background: K }}
                            >
                                Conhecer os cursos
                            </a>
                            <a
                                href="#contactos"
                                className="rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium"
                            >
                                Como me inscrevo
                            </a>
                        </div>
                    </div>
                    <div
                        className="p-8 text-center border rounded-2xl border-zinc-200"
                        style={{
                            background: SOFT,
                            opacity: on ? 1 : 0,
                            transition: "opacity 1s .7s",
                        }}
                    >
                        <img
                            src="/logo_itcl.png"
                            alt="Logo ITCL"
                            className="object-contain w-auto h-24 mx-auto"
                        />
                        <blockquote
                            className="pl-4 mt-6 text-left text-zinc-500"
                            style={{ borderLeft: `3px solid ${Y}` }}
                        >
                            Educação técnica de qualidade, ética e excelência
                            ao serviço de Luanda e de Angola.
                        </blockquote>
                    </div>
                    </div>
                    <div
                        className="grid grid-cols-3 mt-16 border divide-x divide-zinc-200 rounded-2xl border-zinc-200 bg-white/70 md:mt-24"
                        style={{
                            opacity: on ? 1 : 0,
                            transition: "opacity 1s .8s",
                        }}
                    >
                        {[
                            ["6", "cursos técnicos"],
                            ["Pública", "instituição de ensino"],
                            ["Luanda", "Angola"],
                        ].map(([a, b]) => (
                            <div key={a} className="p-5 md:p-7">
                                <p className="text-xl font-semibold tracking-tight md:text-3xl">
                                    {a}
                                </p>
                                <p className="mt-1 text-xs text-zinc-500 md:text-sm">
                                    {b}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Sobre */}
            <section id="sobre" className={W + " split pt-24 md:pt-32"}>
                <Head
                    title="Sobre o ITCL"
                    sub="Ensino técnico ligado ao mercado de trabalho."
                />
                <div>
                    <Rise>
                        <p className="max-w-2xl text-lg text-zinc-600">
                            {sobre.texto}
                        </p>
                    </Rise>
                    <ul className="grid gap-x-8 gap-y-4 mt-8 sm:grid-cols-2">
                        {sobre.pontos.map((p, i) => (
                            <Rise key={p} d={i * 0.12}>
                                <li className="flex items-start gap-3 text-zinc-700">
                                    <i
                                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                                        style={{ background: R }}
                                    />
                                    {p}
                                </li>
                            </Rise>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Cursos: lista com acordeão */}
            <section id="cursos" className={W + " split py-24 md:py-32"}>
                <Head
                    title="Cursos"
                    sub="Seis cursos técnicos. Abre um para ver o que se estuda."
                />
                <div>
                    {cursos.map((c, i) => (
                        <Rise key={c.n} d={i * 0.1}>
                            <div
                                className="border-t row border-zinc-200"
                                data-open={open === i}
                                onClick={() => setOpen(open === i ? -1 : i)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) =>
                                    e.key === "Enter" &&
                                    setOpen(open === i ? -1 : i)
                                }
                            >
                                <div className="flex items-center justify-between gap-4 py-5">
                                    <span className="flex items-center gap-3 text-lg font-medium tracking-tight md:text-2xl">
                                        <i
                                            className="w-2 h-2 border rounded-full shrink-0"
                                            style={{
                                                borderColor:
                                                    open === i
                                                        ? R
                                                        : "#a1a1aa",
                                                background:
                                                    open === i
                                                        ? R
                                                        : "transparent",
                                                transition: "all .4s",
                                            }}
                                        />
                                        {c.n}
                                    </span>
                                    <span
                                        className="text-2xl text-zinc-400"
                                        style={{
                                            transform:
                                                open === i
                                                    ? "rotate(45deg)"
                                                    : "none",
                                            transition: `transform .5s ${ease}`,
                                        }}
                                    >
                                        +
                                    </span>
                                </div>
                                <div className="acc" data-open={open === i}>
                                    <div>
                                        <div className="pb-6 pl-5 md:pl-5">
                                            <p className="max-w-2xl text-zinc-500">
                                                {c.d}
                                            </p>
                                            <div className="flex flex-wrap gap-2 mt-4">
                                                {c.m.map((m) => (
                                                    <span
                                                        key={m}
                                                        className="px-3 py-1 text-xs border rounded-full border-zinc-200 text-zinc-700"
                                                    >
                                                        {m}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Rise>
                    ))}
                </div>
            </section>

            {/* Direção */}
            <section id="direcao" style={{ background: K, color: "#fff" }}>
                <div className={W + " py-16 md:py-20"}>
                    <Head
                        title="Direção"
                        sub="Quem lidera o instituto hoje e quem o liderou ao longo dos anos."
                        light
                    />
                    <div className="grid grid-cols-2 gap-4 mt-12 md:grid-cols-4 md:gap-5">
                        {dirs.map((d, i) => (
                            <Rise key={d.n} d={i * 0.1}>
                                <figure>
                                    <div className="flex items-center gap-2 mb-3 text-xs text-white/40">
                                        <i
                                            className="h-1.5 w-1.5 rounded-full"
                                            style={{
                                                background: d.now
                                                    ? Y
                                                    : "rgba(255,255,255,.35)",
                                            }}
                                        />
                                        <span>{d.y}</span>
                                        <span className="flex-1 h-px bg-white/15" />
                                    </div>
                                    <div
                                        className="relative overflow-hidden rounded-xl"
                                        style={{
                                            aspectRatio: "9/13",
                                            background: d.now ? Y : "#18181b",
                                            color: d.now ? K : "#fff",
                                        }}
                                    >
                                        <div
                                            className="absolute inset-0 grid text-6xl font-semibold ph place-items-center"
                                            style={{ opacity: 0.12 }}
                                        >
                                            {ini(d.n)}
                                        </div>
                                        {d.now && (
                                            <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-zinc-950">
                                                <i
                                                    className="h-1.5 w-1.5 rounded-full"
                                                    style={{ background: R }}
                                                />
                                                Em funções
                                            </span>
                                        )}
                                        <figcaption className="absolute inset-x-0 bottom-0 p-4">
                                            <p className="text-xl font-semibold tracking-tight">
                                                {d.p}
                                            </p>
                                            <p className="mt-1 text-sm opacity-60">
                                                {d.n}
                                            </p>
                                        </figcaption>
                                    </div>
                                </figure>
                            </Rise>
                        ))}
                    </div>
                </div>
            </section>

            {/* Docentes */}
            <section id="docentes" className={W + " py-16 md:py-20"}>
                <Head title="Docentes" sub="O corpo docente do instituto." />
                <div className="grid grid-cols-2 gap-3 mt-12 md:grid-cols-4 md:gap-5">
                    {profs.map((p, i) => (
                        <Rise key={p.n} d={(i % 4) * 0.08}>
                            <div
                                className="border tc rounded-xl border-zinc-200 bg-zinc-100"
                                tabIndex={0}
                                style={{ aspectRatio: "3/4" }}
                            >
                                <div className="absolute inset-0 pic">
                                    {p.img ? (
                                        <img
                                            src={p.img}
                                            alt={p.n}
                                            className="object-cover w-full h-full"
                                        />
                                    ) : (
                                        <div className="grid w-full h-full text-5xl font-semibold place-items-center text-zinc-300">
                                            {ini(p.n)}
                                        </div>
                                    )}
                                </div>
                                <div
                                    className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-4 up md:p-5"
                                    style={{
                                        height: "45%",
                                        background:
                                            "linear-gradient(to top, rgba(9,9,11,.85) 0%, rgba(9,9,11,.55) 60%, rgba(9,9,11,0) 100%)",
                                    }}
                                >
                                    <i
                                        className="mb-3 block h-0.5 w-8"
                                        style={{ background: Y }}
                                    />
                                    <p className="font-semibold leading-tight tracking-tight text-white">
                                        {p.n}
                                    </p>
                                    <p className="mt-1 text-sm text-white/70">
                                        {p.r}
                                    </p>
                                </div>
                            </div>
                        </Rise>
                    ))}
                </div>
            </section>

            {/* Alunos */}
            <section
                id="alunos"
                className="border-t border-zinc-200"
                style={{ background: SOFT }}
            >
                <div className={W + " py-16 md:py-20"}>
                    <Head
                        title="Alunos"
                        sub="O talento e a dedicação de quem estuda no instituto."
                    />
                    <div className="flex flex-wrap gap-2 mt-10">
                        {filtrosAlunos.map(([k, l]) => (
                            <button
                                key={k}
                                onClick={() => setFiltro(k)}
                                className="px-4 py-2 text-sm transition-colors border rounded-full"
                                style={{
                                    background: filtro === k ? K : "#fff",
                                    color: filtro === k ? "#fff" : "#52525b",
                                    borderColor: filtro === k ? K : "#e4e4e7",
                                }}
                            >
                                {l}
                            </button>
                        ))}
                    </div>
                    <div className="grid grid-cols-2 gap-3 mt-8 md:grid-cols-4 md:gap-5">
                        {alunosVisiveis.map((a) => (
                            <article
                                key={a.n}
                                className="overflow-hidden bg-white border rounded-xl border-zinc-200"
                            >
                                <div
                                    className="relative bg-zinc-100"
                                    style={{
                                        aspectRatio: "4/3",
                                        background: a.melhor ? Y : undefined,
                                    }}
                                >
                                    {a.img ? (
                                        <img
                                            src={a.img}
                                            alt={a.n}
                                            className="object-cover w-full h-full"
                                        />
                                    ) : (
                                        <div
                                            className="grid w-full h-full text-4xl font-semibold place-items-center"
                                            style={{
                                                color: a.melhor
                                                    ? "rgba(20,20,20,.2)"
                                                    : "#d4d4d8",
                                            }}
                                        >
                                            {ini(a.n)}
                                        </div>
                                    )}
                                    {a.melhor && (
                                        <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-zinc-950 shadow-sm">
                                            <i
                                                className="h-1.5 w-1.5 rounded-full"
                                                style={{ background: R }}
                                            />
                                            Melhor aluno
                                        </span>
                                    )}
                                </div>
                                <div className="p-4 md:p-5">
                                    <p className="text-xs text-zinc-500">
                                        {a.c} · {a.classe}ª Classe
                                    </p>
                                    <h3 className="mt-1 font-semibold leading-tight tracking-tight">
                                        {a.n}
                                    </h3>
                                    <p className="mt-2 text-sm text-zinc-500">
                                        {a.d}
                                    </p>
                                    <p className="pt-3 mt-4 text-xs border-t border-zinc-200 text-zinc-400">
                                        Ano lectivo {a.a}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Finalistas */}
            <section
                id="finalistas"
                ref={par}
                className="overflow-hidden border-t border-zinc-200"
            >
                <div className={W + "py-16 md:py-20"}>
                    <Head
                        title="Finalistas"
                        sub="Cerimónias de fim de curso e quem concluiu a formação."
                    />
                    <div
                        className="grid grid-cols-3 gap-3 mt-12 md:gap-6"
                        style={{ paddingBottom: 60 }}
                    >
                        {cols.map((c, i) => (
                            <div
                                key={i}
                                data-sp={c.sp}
                                className="flex flex-col gap-3 md:gap-6"
                                style={{ willChange: "transform" }}
                            >
                                {c.t.map(([t, r, bg]) => (
                                    <figure
                                        key={t}
                                        className="relative overflow-hidden border rounded-xl border-zinc-200"
                                        style={{
                                            aspectRatio: `1/${r}`,
                                            background: bg,
                                            color: bg === K ? "#fff" : K,
                                        }}
                                    >
                                        <div className="absolute inset-0 ph" />
                                        <figcaption className="absolute inset-x-0 bottom-0 p-3 text-xs font-medium md:p-4 md:text-sm">
                                            {t}
                                        </figcaption>
                                    </figure>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Notícias */}
            <section
                id="noticias"
                className="border-t border-zinc-200"
                style={{ background: SOFT }}
            >
                <div className={W + " py-16 md:py-20"}>
                    <Head
                        title="Notícias"
                        sub="O que se passa no instituto: avisos, eventos e conquistas."
                    />
                    <div className="grid gap-4 mt-12 md:grid-cols-3 md:gap-5">
                        {noticias.map((n, i) => (
                            <Rise key={n.t} d={i * 0.1}>
                                <article className="nw flex h-full flex-col rounded-xl border border-zinc-200 bg-white p-6 md:p-7">
                                    <p className="flex items-center gap-2 text-xs text-zinc-500">
                                        <i
                                            className="h-1.5 w-1.5 rounded-full"
                                            style={{ background: R }}
                                        />
                                        {n.data}
                                    </p>
                                    <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight">
                                        {n.t}
                                    </h3>
                                    <p className="mt-3 text-sm text-zinc-500">
                                        {n.d}
                                    </p>
                                </article>
                            </Rise>
                        ))}
                    </div>
                </div>
            </section>


                    <footer className="border-t border-zinc-200">
                <div className={W + " py-10 md:py-12"}>
                    <div className="flex flex-wrap items-center gap-4">
                        <img
                            src="/logo_itcl.png"
                            alt="Logo ITCL"
                            className="object-contain w-auto h-12 shrink-0"
                        />
                        <p className="text-sm text-zinc-500">
                            {NAME}. Educação técnica de qualidade desde a fundação.
                        </p>
                    </div>
                </div>
                <div className="border-t border-zinc-200 py-6">
                    <p className={W + " text-xs text-zinc-500"}>
                        © 2026 {NAME} · Instituição pública de ensino
                    </p>
                </div>
            </footer>

            {/* Voltar ao topo */}
            <a
                href="#top"
                aria-label="Voltar ao topo"
                className="fixed grid w-11 h-11 place-items-center rounded-full text-white"
                style={{
                    right: 20,
                    bottom: 20,
                    zIndex: 40,
                    background: K,
                    opacity: topo ? 1 : 0,
                    pointerEvents: topo ? "auto" : "none",
                    transform: topo ? "none" : "translateY(8px)",
                    transition: `all .4s ${ease}`,
                }}
            >
                ↑
            </a>
        </div>
    );
}