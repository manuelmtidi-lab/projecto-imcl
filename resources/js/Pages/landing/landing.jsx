/*
  ITCL — visual cinematográfico, idêntico ao template publicado.
  Não depende do Tailwind: o CSS vai todo no <style> e está limitado a .itcl.
  Capa de entrada: clica (ou usa o menu) para abrir o site. O logótipo volta à capa.
  Cada link do menu abre a sua própria página (#cursos, #direcao, #docentes, #honra, #noticias, #comunicados, #outorgas, #contactos).
  Coloca em resources/js/Pages/ITCL.jsx → Inertia::render('ITCL', [...]).
  Todos os dados são props opcionais (se faltarem, usa os de exemplo).
  ATENÇÃO: planos, inscrições, calendário, FAQ, missão e mensagem do diretor são EXEMPLOS. Confirmar antes de publicar.
  Logótipo: public/logo_itcl.png
*/

import { useEffect, useRef, useState } from "react";

const ini = (n) => n.split(" ").filter((w) => w.length > 2).slice(0, 2).map((w) => w[0]).join("");

// Curso: [nome, descrição, etiquetas, foto (opcional, só no modelo D, ex.: "/images/cursos/financas.jpg")]
const CURSOS = [
    ["Gestão de Recursos Humanos", "Recrutamento, administração de pessoal e relações laborais.", ["Gestão de pessoas", "Legislação laboral"]],
    ["Finanças", "Gestão financeira, orçamentos e operações bancárias.", ["Economia", "Fiscalidade"]],
    ["Comércio", "Técnicas de venda, atendimento e gestão de pequenos negócios.", ["Marketing", "Logística"]],
    ["Secretariado", "Organização de serviços, arquivo e comunicação institucional.", ["Arquivo", "Atendimento"]],
    ["Contabilidade", "Escrituração, fiscalidade e análise de contas.", ["Contabilidade geral", "Fiscalidade"]],
    ["Informática de Gestão", "Sistemas, bases de dados e ferramentas digitais para a gestão.", ["Programação", "Bases de dados"]],
];
const DIRECAO = [
    ["Nome do Diretor Atual", "2021 — hoje", true, "/images/diretores/diretor-atual.png"],
    ["Diretor Anterior Um", "2015 — 2021", false, "/images/diretores/diretor-1.png"],
    ["Diretor Anterior Dois", "2009 — 2015", false, "/images/diretores/diretor-2.png"],
    ["Diretor Anterior Três", "2003 — 2009", false, "/images/diretores/diretor-3.png"],
];
const DOCENTES = [
    ["Maria Fernanda Costa", "Contabilidade", "/images/maria.png", "Ensina escrituração e análise de contas com casos práticos."],
    ["João Baptista Neto", "Informática de Gestão", "/images/joao.png", "Orienta os alunos em programação e bases de dados."],
    ["Ana Paula Domingos", "Língua Portuguesa", "/images/ana.png", "Trabalha a escrita e a comunicação em contexto profissional."],
    ["Carlos Manuel Silva", "Finanças", "/images/carlos.png", "Dedica-se à gestão financeira e à elaboração de orçamentos."],
    ["Teresa Kialunda", "Secretariado", "/images/teresa.png", "Prepara os alunos para a organização de serviços e do arquivo."],
    ["Pedro Miguel Afonso", "Comércio", "/images/pedro.png", "Ensina técnicas de venda e de atendimento ao cliente."],
];
const HONRA = [
    ["Nome do Aluno Um", "Gestão Comercial · 12ª", "Média geral: 18 valores. Delegado de turma.", "2025/2026", "/images/alunos/aluno-1.png"],
    ["Nome da Aluna Dois", "Contabilidade · 12ª", "Média geral: 19 valores. Presidente do clube de matemática.", "2025/2026", "/images/alunos/aluno-2.png"],
    ["Nome da Aluna Sete", "Informática · 10ª", "Média geral: 18 valores. Embaixadora da saúde escolar.", "2025/2026", "/images/alunos/aluno-3.png"],
    ["Nome do Aluno Quatro", "Finanças · 11ª", "Média geral: 16 valores. Participa no clube de empreendedorismo.", "2025/2026", "/images/alunos/aluno-4.png"],
    ["Nome da Aluna Cinco", "Secretariado · 12ª", "Média geral: 17 valores. Representante da turma.", "2025/2026", "/images/alunos/aluno-5.png"],
    ["Nome do Aluno Seis", "Recursos Humanos · 10ª", "Média geral: 15 valores. Destaque em assiduidade.", "2025/2026", "/images/alunos/aluno-6.png"],
    ["Nome da Aluna Oito", "Comércio · 11ª", "Média geral: 16 valores. Voluntária nas actividades da escola.", "2025/2026", "/images/alunos/aluno-7.png"],
    ["Nome do Aluno Nove", "Contabilidade · 10ª", "Média geral: 15 valores. Boa evolução ao longo do ano.", "2025/2026", "/images/alunos/aluno-8.png"],
];
const NOTICIAS = [
    ["15 Out 2026", "Abertura das matrículas para 2026/2027", "As candidaturas estão abertas para todos os cursos de nível médio técnico. Vagas limitadas."],
    ["02 Out 2026", "ITCL vence concurso nacional de empreendedorismo", "O projecto “Feira Digital do Comércio” conquistou o primeiro lugar à escala nacional."],
    ["20 Set 2026", "Novos laboratórios de informática inaugurados", "60 novos computadores e internet de alta velocidade."],
    ["12 Set 2026", "Reunião de pais e encarregados de educação", "Encontro para apresentar o calendário e as regras do novo ano."],
    ["05 Set 2026", "Feira de orientação profissional", "Os alunos conhecem melhor as saídas de cada curso."],
    ["28 Ago 2026", "Inscrições para o clube de informática", "Actividades práticas abertas aos alunos interessados."],
];
// Comunicado: [data, título, texto, tipo, ficheiro (opcional, ex.: "/docs/calendario.pdf")]
const COMUNICADOS = [
    ["27 Nov 2026", "Calendário de provas do 1º trimestre", "Consulta as datas e as salas das provas de cada curso e classe.", "Académico", null],
    ["24 Nov 2026", "Alteração do horário de atendimento da secretaria", "Durante o período de matrículas, a secretaria funciona em horário alargado.", "Administrativo", null],
    ["20 Nov 2026", "Suspensão das aulas na sexta-feira", "As aulas ficam suspensas por motivo de manutenção das instalações.", "Urgente", null],
    ["12 Nov 2026", "Entrega de boletins do 1º trimestre", "Os encarregados de educação devem levantar os boletins na secretaria.", "Académico", null],
    ["05 Nov 2026", "Regras de uso do uniforme escolar", "Lembramos a obrigatoriedade do uniforme completo dentro do instituto.", "Administrativo", null],
];
// Outorga: [título, entidade, referência, data, descrição, ficheiro (opcional)]
const OUTORGAS = [
    ["Autorização de criação do instituto", "Ministério da Educação", "Ref. a confirmar", "Data a confirmar", "Documento oficial que autoriza a criação e o funcionamento do ITCL.", null],
    ["Autorização de funcionamento dos cursos", "Ministério da Educação", "Ref. a confirmar", "Data a confirmar", "Autoriza a leccionação dos seis cursos técnicos de nível médio.", null],
    ["Certificação do ensino técnico-profissional", "Entidade a confirmar", "Ref. a confirmar", "Data a confirmar", "Reconhece os cursos como ensino técnico-profissional certificado.", null],
];
const SOBRE = {
    texto: "O Instituto Técnico Comercial de Luanda forma profissionais de nível médio e técnico nas áreas comercial, contabilística, informática e de gestão, contribuindo para o crescimento empresarial do país.",
    pontos: [
        "Ensino técnico-profissional certificado",
        "Laboratórios de informática e contabilidade",
        "Estágios em empresas parceiras",
        "Corpo docente experiente e qualificado",
        "Projectos de empreendedorismo juvenil",
    ],
};
const CONTACTOS = [["ENDEREÇO", "Luanda, Angola (a confirmar)"], ["TELEFONE", "+244 000 000 000"], ["E-MAIL", "geral@itcl.ao"], ["HORÁRIO", "Seg–Sex · 07h30–15h30"]];

// ===== NOVOS DADOS (todos de exemplo: confirmar com a secretaria) =====
// Plano por classe, pela ordem de CURSOS: [10ª, 11ª, 12ª]
const GERAIS = ["Língua Portuguesa", "Matemática", "Inglês"];
const ESPECIFICAS = [
    [["Introdução à Gestão", "Psicologia das Organizações"], ["Legislação Laboral", "Recrutamento e Selecção"], ["Processamento de Salários", "Estágio"]],
    [["Introdução à Economia", "Contabilidade Geral"], ["Cálculo Financeiro", "Fiscalidade"], ["Gestão Financeira", "Estágio"]],
    [["Introdução ao Comércio", "Economia"], ["Marketing", "Técnicas de Venda"], ["Logística", "Estágio"]],
    [["Técnicas de Secretariado", "Informática"], ["Arquivo", "Comunicação Institucional"], ["Organização de Eventos", "Estágio"]],
    [["Contabilidade Geral", "Economia"], ["Contabilidade Analítica", "Fiscalidade"], ["Análise de Contas", "Estágio"]],
    [["Fundamentos de Informática", "Programação"], ["Bases de Dados", "Redes"], ["Sistemas de Informação", "Estágio"]],
];
const PLANOS = ESPECIFICAS.map((p) => p.map((ano) => [...GERAIS, ...ano]));
const SAIDAS = [
    ["Técnico de recursos humanos", "Assistente de pessoal"],
    ["Assistente financeiro", "Técnico de tesouraria"],
    ["Técnico comercial", "Gestor de pequenos negócios"],
    ["Secretário(a) executivo(a)", "Técnico de arquivo"],
    ["Assistente de contabilidade", "Técnico de fiscalidade"],
    ["Técnico de informática", "Assistente de sistemas"],
];
const INSCRICAO = {
    ano: "2027/2028",
    estado: "Datas a confirmar",
    prazos: [["Início das candidaturas", "A confirmar"], ["Fim das candidaturas", "A confirmar"], ["Publicação dos resultados", "A confirmar"], ["Matrículas", "A confirmar"]],
    requisitos: ["9ª classe concluída", "Idade dentro do limite definido (a confirmar)", "Candidatura entregue dentro do prazo"],
    documentos: ["Certificado de habilitações", "Cópia do Bilhete de Identidade", "Fotografias tipo passe (quantidade a confirmar)", "Atestado médico (a confirmar)"],
    passos: [["Escolhe o curso", "Vê o plano de cada curso e as saídas profissionais."], ["Junta os documentos", "Prepara os originais e as cópias."], ["Entrega a candidatura", "Na secretaria, dentro do prazo."], ["Faz a prova de admissão", "Se for exigida (a confirmar)."], ["Confirma a matrícula", "Depois de saírem os resultados."]],
    emolumentos: "Valores a confirmar com a secretaria.",
    vagas: "A confirmar",
};
const FAQ = [
    ["Quem se pode inscrever?", "Candidatos que cumpram os requisitos desta página. As condições finais ainda têm de ser confirmadas."],
    ["Onde entrego os documentos?", "Na secretaria do instituto. O horário de atendimento está na página de Contactos."],
    ["Há exame de admissão?", "A confirmar com a secretaria."],
    ["É obrigatório o uniforme?", "Sim, dentro do instituto. O modelo é a confirmar."],
    ["Quais são os turnos?", "A confirmar."],
];
// Calendário: [mês, [[quando, evento, tipo]]]
const CALENDARIO = [
    ["1º trimestre", [["A confirmar", "Início das aulas", "Aulas"], ["A confirmar", "Provas do 1º trimestre", "Provas"], ["A confirmar", "Entrega de boletins", "Reunião"]]],
    ["2º trimestre", [["A confirmar", "Reinício das aulas", "Aulas"], ["A confirmar", "Provas do 2º trimestre", "Provas"], ["A confirmar", "Pausa lectiva", "Férias"]]],
    ["3º trimestre", [["A confirmar", "Provas finais", "Provas"], ["A confirmar", "Publicação das pautas", "Aulas"], ["A confirmar", "Matrículas", "Matrículas"]]],
];
// Galeria: [legenda, categoria, foto]
const GALERIA = [
    ["Fachada do instituto", "Instalações", "/images/galeria/fachada.jpg"],
    ["Laboratório de informática", "Laboratórios", "/images/galeria/lab-informatica.jpg"],
    ["Laboratório de contabilidade", "Laboratórios", "/images/galeria/lab-contabilidade.jpg"],
    ["Sala de aula", "Instalações", "/images/galeria/sala.jpg"],
    ["Feira de orientação profissional", "Actividades", "/images/galeria/feira.jpg"],
    ["Cerimónia de finalistas", "Actividades", "/images/galeria/finalistas.jpg"],
];
const IDENTIDADE = [
    ["Missão", "Formar técnicos competentes e responsáveis, preparados para o trabalho e para continuar os estudos."],
    ["Visão", "Ser uma referência no ensino técnico comercial em Angola."],
    ["Valores", "Rigor, respeito, responsabilidade e espírito de iniciativa."],
];
// WhatsApp: só dígitos, com indicativo (ex.: "2449XXXXXXXX"). Vazio = botão escondido.
const WHATSAPP = "";

// Uma página por link do menu (o id é o que aparece no endereço: /#cursos).
const PAGINAS = ["sobre", "direcao", "docentes", "outorgas", "galeria", "cursos", "inscricoes", "honra", "calendario", "noticias", "comunicados", "contactos"];

// Menu agrupado: [título, página] ou [título, [[subtítulo, página]]]
const MENU = [
    ["Instituto", [["Sobre", "sobre"], ["Direção", "direcao"], ["Docentes", "docentes"], ["Outorgas", "outorgas"], ["Galeria", "galeria"]]],
    ["Cursos", "cursos"],
    ["Inscrições", "inscricoes"],
    ["Alunos", [["Quadro de honra", "honra"], ["Calendário", "calendario"]]],
    ["Notícias", [["Notícias", "noticias"], ["Comunicados", "comunicados"]]],
    ["Contactos", "contactos"],
];

// Foto com iniciais se não houver caminho ou se o ficheiro falhar.
function Foto({ src, nome }) {
    const [erro, setErro] = useState(false);
    return src && !erro ? <img src={src} alt={nome} onError={() => setErro(true)} /> : ini(nome);
}

// Fila horizontal: 3 cartões visíveis; as setas mostram os restantes.
function Honra({ itens }) {
    const fila = useRef(null);
    const mover = (p) => {
        const el = fila.current;
        el.scrollBy({ left: p * (el.firstElementChild.offsetWidth + 16), behavior: "smooth" });
    };
    return (
        <>
            <div className="hn" ref={fila} tabIndex={0}>
                {itens.map((h, k) => (
                    <article className={"m" + (k === 0 ? " now" : "")} key={h[0]}>
                        <div className="y">{h[3]}</div>
                        <div className="pic"><Foto src={h[4]} nome={h[0]} /></div>
                        <strong>{h[0]}</strong><br />
                        <small>{h[1]}</small><p>{h[2]}</p>
                    </article>
                ))}
            </div>
            {itens.length > 1 && (
                <div className="hs">
                    <button type="button" className="ar" aria-label="Alunos anteriores" onClick={() => mover(-1)}>←</button>
                    <button type="button" className="ar" aria-label="Alunos seguintes" onClick={() => mover(1)}>→</button>
                </div>
            )}
        </>
    );
}

// Notícias: 3 cartões visíveis; as setas trazem os restantes.
// Cada notícia: [data, título, texto, imagem (opcional)]
function Noticias({ itens, abrir }) {
    const fila = useRef(null);
    const mover = (p) => {
        const el = fila.current;
        el.scrollBy({ left: p * (el.firstElementChild.offsetWidth + 16), behavior: "smooth" });
    };
    return (
        <>
            <div className="nf" ref={fila} tabIndex={0}>
                {itens.map((n) => (
                    <article className="nc" key={n[1]}>
                        {n[3] && <img src={n[3]} alt="" onError={(e) => { e.currentTarget.style.display = "none"; }} />}
                        <div><small>{n[0]}</small><h3>{n[1]}</h3><p>{n[2]}</p>
                            <button type="button" className="mais" onClick={() => abrir(n)}>Ler mais →</button></div>
                    </article>
                ))}
            </div>
            {itens.length > 1 && (
                <div className="hs">
                    <button type="button" className="ar" aria-label="Notícias anteriores" onClick={() => mover(-1)}>←</button>
                    <button type="button" className="ar" aria-label="Notícias seguintes" onClick={() => mover(1)}>→</button>
                </div>
            )}
        </>
    );
}

// Modelo dos cartões de curso: "A" (número grande e faixa de cor) ou "D" (capa ilustrada).
const MODELO_CURSOS = "A";
const FAIXAS = ["var(--y)", "var(--r)", "var(--fg)"];

// Cartão de curso, modelo A: número grande e faixa de cor no topo (amarelo, vermelho, preto).
function CartaoCursoA({ c, i, abrir }) {
    return (
        <article className="c ca" style={{ "--b": FAIXAS[i % 3] }}>
            <em className="n">{String(i + 1).padStart(2, "0")}</em>
            <small>Curso técnico</small>
            <h3>{c[0]}</h3><p>{c[1]}</p>
            <div className="tg">{[...c[2], "10ª–12ª"].map((t) => <span key={t}>{t}</span>)}</div>
            <button type="button" className="mais" onClick={abrir}>Ver plano do curso →</button>
        </article>
    );
}

// Entidades do rodapé: [nome, emblema (opcional, em public/images/)]. Sem ficheiro, mostra só o nome.
const ENTIDADES = [["República de Angola", "/images/insignia-angola.png"], ["Ministério da Educação", "/images/logo-mined.png"]];

function Emblema({ src }) {
    const [erro, setErro] = useState(false);
    return src && !erro ? <img src={src} alt="" onError={() => setErro(true)} /> : null;
}

// Faixa institucional + direitos, usada em todos os rodapés.
function Institucional() {
    return (
        <div className="inst">
            <div className="ents">
                {ENTIDADES.map(([nome, img]) => (
                    <div className="ent" key={nome}><Emblema src={img} /><strong>{nome}</strong></div>
                ))}
            </div>
            <p>© 2026 Instituto Técnico Comercial de Luanda · Conteúdo de exemplo</p>
        </div>
    );
}

// Ícone de cada curso (pela ordem de CURSOS); os restantes usam o ícone geral.
const ICONES = [
    <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></>,
    <><circle cx="12" cy="12" r="10" /><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" /><path d="M12 18V6" /></>,
    <><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></>,
    <><rect width="20" height="14" x="2" y="7" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></>,
    <><rect width="16" height="20" x="4" y="2" rx="2" /><line x1="8" x2="16" y1="6" y2="6" /><path d="M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M16 14h.01M12 18h.01M8 18h.01M16 18h.01" /></>,
    <><rect width="20" height="14" x="2" y="3" rx="2" /><line x1="8" x2="16" y1="21" y2="21" /><line x1="12" x2="12" y1="17" y2="21" /></>,
];
const ICONE_GERAL = <><path d="M22 10 12 5 2 10l10 5 10-5Z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></>;

// Cartão de curso com capa: foto (4.º campo, opcional) ou ícone sobre fundo escuro.
function CartaoCurso({ c, i, abrir }) {
    const [erro, setErro] = useState(false);
    const foto = c[3] && !erro ? c[3] : null;
    return (
        <article className="c cp">
            <div className="cv" style={{ "--gx": 15 + (i % 3) * 30 + "%" }}>
                {foto && <img src={foto} alt="" onError={() => setErro(true)} />}
                <span className="n">Nº {String(i + 1).padStart(2, "0")}</span>
                {!foto && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        {ICONES[i] || ICONE_GERAL}
                    </svg>
                )}
            </div>
            <div className="bd">
                <h3>{c[0]}</h3><p>{c[1]}</p>
                <div className="tg">{[...c[2], "10ª–12ª"].map((t) => <span key={t}>{t}</span>)}</div>
                <button type="button" className="mais" onClick={abrir}>Ver plano do curso →</button>
            </div>
        </article>
    );
}

// Comunicados: lista com filtro por tipo.
function Comunicados({ itens }) {
    const tipos = ["Todos", ...new Set(itens.map((c) => c[3]))];
    const [f, setF] = useState("Todos");
    const lista = itens.filter((c) => f === "Todos" || c[3] === f);
    return (
        <>
            <div className="fl" role="group" aria-label="Filtrar por tipo">
                {tipos.map((t) => <button type="button" className="pill" key={t} aria-pressed={f === t} onClick={() => setF(t)}>{t}</button>)}
            </div>
            <ul className="cm">
                {lista.map((c) => {
                    const [dia, mes, ano] = c[0].split(" ");
                    return (
                        <li key={c[1]}>
                            <div className="d">{dia}<small>{mes} {ano}</small></div>
                            <div><h3>{c[1]}</h3><p>{c[2]}</p></div>
                            <div className="rt">
                                <span className={"tp" + (c[3] === "Urgente" ? " u" : "")}>{c[3]}</span>
                                {c[4] && <a className="lk" href={c[4]} target="_blank" rel="noopener noreferrer">Descarregar</a>}
                            </div>
                        </li>
                    );
                })}
            </ul>
        </>
    );
}

// Janela por cima da página (plano do curso, notícia, foto). Fecha com Esc, no ✕ ou fora dela.
function Janela({ titulo, fechar, children }) {
    const ref = useRef(null);
    useEffect(() => {
        const d = ref.current;
        if (!d.open) d.showModal();
    }, []);
    return (
        <dialog ref={ref} className="jn" aria-label={titulo} onClose={fechar} onClick={(e) => e.target === ref.current && ref.current.close()}>
            <div className="jc">
                <button type="button" className="ar x" aria-label="Fechar" onClick={() => ref.current.close()}>✕</button>
                <h2>{titulo}</h2>
                {children}
            </div>
        </dialog>
    );
}

function PlanoCurso({ nome, plano, saidas }) {
    const [ano, setAno] = useState(0);
    return (
        <>
            {plano ? (
                <>
                    <div className="fl" role="group" aria-label="Escolher a classe">
                        {["10ª classe", "11ª classe", "12ª classe"].map((t, k) => <button type="button" className="pill" key={t} aria-pressed={ano === k} onClick={() => setAno(k)}>{t}</button>)}
                    </div>
                    <ul className="ds2">{plano[ano].map((d) => <li key={d}>{d}</li>)}</ul>
                </>
            ) : <p>Plano de {nome} ainda não disponível.</p>}
            {saidas && (<><h4>Saídas profissionais</h4><div className="tg">{saidas.map((t) => <span key={t}>{t}</span>)}</div></>)}
        </>
    );
}

function Perguntas({ itens }) {
    return <div className="fq">{itens.map(([p, r]) => <details key={p}><summary>{p}</summary><p>{r}</p></details>)}</div>;
}

function Inscricoes({ dados, faq, ir }) {
    return (
        <>
            <div className="av"><strong>Candidaturas {dados.ano}</strong><span>{dados.estado}</span></div>
            <h3 className="sub">Como funciona</h3>
            <ol className="ps">{dados.passos.map(([t, d]) => <li key={t}><strong>{t}</strong><p>{d}</p></li>)}</ol>
            <div className="duas">
                <div className="ct"><h3>Requisitos</h3><ul className="ds2">{dados.requisitos.map((t) => <li key={t}>{t}</li>)}</ul></div>
                <div className="ct"><h3>Documentos</h3><ul className="ds2">{dados.documentos.map((t) => <li key={t}>{t}</li>)}</ul></div>
                <div className="ct"><h3>Prazos</h3>{dados.prazos.map(([a, b]) => <div className="ln" key={a}><span>{a}</span><b>{b}</b></div>)}</div>
                <div className="ct"><h3>Vagas e custos</h3><div className="ln"><span>Vagas</span><b>{dados.vagas}</b></div><p>{dados.emolumentos}</p></div>
            </div>
            <h3 className="sub">Perguntas frequentes</h3>
            <Perguntas itens={faq} />
            <p className="fim"><a className="bt" href="#contactos" onClick={(e) => ir(e, "contactos")}>Tirar uma dúvida</a></p>
        </>
    );
}

function Calendario({ itens }) {
    const tipos = ["Todos", ...new Set(itens.flatMap((m) => m[1].map((e) => e[2])))];
    const [f, setF] = useState("Todos");
    return (
        <>
            <div className="fl" role="group" aria-label="Filtrar por tipo">
                {tipos.map((t) => <button type="button" className="pill" key={t} aria-pressed={f === t} onClick={() => setF(t)}>{t}</button>)}
            </div>
            <div className="duas tres">
                {itens.map(([periodo, eventos]) => {
                    const lista = eventos.filter((e) => f === "Todos" || e[2] === f);
                    return (
                        <div className="ct" key={periodo}>
                            <h3>{periodo}</h3>
                            {lista.length === 0 && <p>Sem eventos deste tipo.</p>}
                            {lista.map(([q, n, t]) => <div className="ev" key={n}><small>{q} · {t}</small><br />{n}</div>)}
                        </div>
                    );
                })}
            </div>
        </>
    );
}

function Mosaico({ src, nome }) {
    const [erro, setErro] = useState(false);
    return src && !erro ? <img src={src} alt={nome} onError={() => setErro(true)} /> : <span className="vz">Foto a colocar</span>;
}

function Galeria({ itens, abrir }) {
    const cats = ["Todas", ...new Set(itens.map((g) => g[1]))];
    const [f, setF] = useState("Todas");
    return (
        <>
            <div className="fl" role="group" aria-label="Filtrar fotos">
                {cats.map((t) => <button type="button" className="pill" key={t} aria-pressed={f === t} onClick={() => setF(t)}>{t}</button>)}
            </div>
            <div className="gl">
                {itens.filter((g) => f === "Todas" || g[1] === f).map((g) => (
                    <button type="button" key={g[0]} onClick={() => abrir(g)}>
                        <Mosaico src={g[2]} nome={g[0]} /><b>{g[0]}</b>
                    </button>
                ))}
            </div>
        </>
    );
}

// Sem backend: abre o programa de e-mail do visitante com a mensagem preparada.
// No Laravel, trocar por useForm() do Inertia e uma rota POST com validação.
function Formulario({ email }) {
    const enviar = (e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        const corpo = d.get("mensagem") + "\n\n" + d.get("nome") + " · " + d.get("contacto");
        window.location.href = "mailto:" + email + "?subject=" + encodeURIComponent(d.get("assunto")) + "&body=" + encodeURIComponent(corpo);
    };
    return (
        <form className="ct fm" onSubmit={enviar}>
            <h3>Envia uma mensagem</h3>
            <label>Nome<input name="nome" required autoComplete="name" /></label>
            <label>Telefone ou e-mail<input name="contacto" required /></label>
            <label>Assunto<select name="assunto"><option>Inscrições</option><option>Documentos</option><option>Outro assunto</option></select></label>
            <label>Mensagem<textarea name="mensagem" rows="4" required /></label>
            <button type="submit" className="bt">Preparar e-mail</button>
        </form>
    );
}

function Logo() {
    const [erro, setErro] = useState(false);
    return erro ? <span className="lt">ITCL</span> : <img src="/logo_itcl.png" alt="Logo ITCL" onError={() => setErro(true)} />;
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;500;800&display=swap');
html{scroll-behavior:smooth;scroll-padding-top:calc(env(safe-area-inset-top,0px) + 70px)}
.itcl,.itcl *{box-sizing:border-box}
.itcl{--y:#FFDE00;--r:#D9232E;--k:#141414;--bg:#f0f0ee;--fg:#141414;--mut:#6a6a66;--card:#ffffff;--ln:#dcdcd7;--rad:20px;--hf:Manrope,system-ui,sans-serif;--hw:800;--hl:-.05em;
background:var(--bg);color:var(--fg);font:16px/1.6 Manrope,system-ui,sans-serif;min-height:100vh;padding-top:env(safe-area-inset-top,0px)}
.itcl .w{max-width:1160px;margin:0 auto;padding:0 22px}
.itcl h1,.itcl h2,.itcl h3{font-family:var(--hf);font-weight:var(--hw);letter-spacing:var(--hl);margin:0;line-height:1.02}
.itcl a{color:inherit;text-decoration:none}
.itcl .nv{position:sticky;top:env(safe-area-inset-top,0px);z-index:40;background:rgba(240,240,238,.78);backdrop-filter:blur(12px);border-bottom:1px solid var(--ln)}
.itcl .nv .w{display:flex;justify-content:space-between;align-items:center;height:64px;gap:16px}
.itcl .lg img{height:40px;width:auto;object-fit:contain;display:block}
.itcl .nv nav{display:flex;gap:4px;overflow-x:auto}
.itcl .nv nav a{padding:6px 12px;font-size:14px;color:var(--mut);white-space:nowrap}
.itcl .nv nav a:hover{color:var(--fg)}
.itcl .nv nav a.on{color:var(--fg);font-weight:600;box-shadow:inset 0 -2px 0 var(--y)}
.itcl .hero{position:fixed;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;overflow-x:hidden;overflow-y:auto;text-align:center;padding:90px 0 80px;cursor:pointer;background:var(--bg);transition:transform .9s cubic-bezier(.7,0,.2,1),visibility 0s}
.itcl .hero.off{transform:translateY(-100%);visibility:hidden;transition:transform .9s cubic-bezier(.7,0,.2,1),visibility 0s .9s}
.itcl .hero .w{width:100%}
.itcl .go{position:absolute;left:0;right:0;bottom:calc(22px + env(safe-area-inset-bottom,0px));text-align:center;font-size:13px;color:var(--mut);letter-spacing:.14em;text-transform:uppercase;animation:bob 1.8s ease-in-out infinite;pointer-events:none}
.itcl .go b{display:grid;place-items:center;width:42px;height:42px;margin:8px auto 0;border-radius:50%;border:1px solid #bdbdb7;color:var(--y);font-size:18px}
.itcl .rev{animation:rev .9s cubic-bezier(.2,.8,.2,1) both}
@keyframes bob{50%{transform:translateY(8px)}}
@keyframes rev{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none}}
.itcl .hero::before{content:"";position:absolute;inset:-20% -10% auto;height:90%;background:radial-gradient(40% 50% at 30% 30%,rgba(255,222,0,.38),transparent),radial-gradient(40% 50% at 75% 40%,rgba(217,35,46,.18),transparent);filter:blur(30px);pointer-events:none}
.itcl .hero .w{position:relative}
.itcl .eb{display:inline-flex;gap:10px;align-items:center;font-size:13px;color:var(--mut);margin-bottom:22px}
.itcl .eb s{display:inline-flex;width:38px;height:4px;border-radius:9px;overflow:hidden;text-decoration:none}
.itcl .eb s b{flex:1}
.itcl .eb b:nth-child(1){background:var(--k)}.itcl .eb b:nth-child(2){background:var(--r)}.itcl .eb b:nth-child(3){background:var(--y)}
.itcl .hero h1{margin:0 auto;max-width:900px;font-size:clamp(2.8rem,8vw,6.6rem);font-weight:300;letter-spacing:-.06em}
.itcl .hero h1 em{font-style:normal;font-weight:800;background:linear-gradient(90deg,#e3a800,#ee6a1f,var(--r));-webkit-background-clip:text;background-clip:text;color:transparent}
.itcl .hero p{max-width:520px;color:var(--mut);font-size:1.1rem;margin:24px auto 30px}
.itcl .bt{display:inline-block;padding:12px 22px;border-radius:99px;background:var(--y);color:var(--k);font-weight:600;font-size:14px;margin:0 5px}
.itcl .bt.o{background:none;color:var(--fg);border:1px solid #bdbdb7}
.itcl .st{display:grid;grid-template-columns:repeat(3,1fr);margin:60px auto 0;max-width:760px;border:1px solid var(--ln);border-radius:var(--rad);overflow:hidden;background:var(--card);text-align:left}
.itcl .st div{padding:20px 24px;border-right:1px solid var(--ln)}.itcl .st div:last-child{border:0}
.itcl .st b{display:block;font:var(--hw) clamp(1.4rem,3.5vw,2.4rem)/1 var(--hf);letter-spacing:var(--hl)}
.itcl .st span{font-size:13px;color:var(--mut)}
.itcl section{padding:80px 0;border-top:1px solid var(--ln)}
.itcl .pgh+section{border-top:0}
.itcl .pgh+footer{border-top:0}
.itcl .sh{margin-bottom:36px}.itcl .sh h2{font-size:clamp(2rem,5vw,3.6rem)}.itcl .sh p{color:var(--mut);margin:12px 0 0;max-width:420px}
.itcl .cs{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(290px,1fr))}
.itcl .c{background:#fff;border:1px solid var(--ln);border-radius:var(--rad);padding:24px;transition:transform .4s,border-color .4s,box-shadow .4s}
.itcl .c:hover{transform:translateY(-4px);border-color:var(--fg);box-shadow:0 14px 40px rgba(0,0,0,.08)}
.itcl .c small{color:var(--r);font-weight:600;letter-spacing:.08em}
.itcl .c h3{font-size:1.35rem;margin:10px 0}.itcl .c p{color:var(--mut);margin:0 0 14px;font-size:.95rem}
.itcl .tg{display:flex;gap:6px;flex-wrap:wrap}.itcl .tg span{font-size:12px;padding:3px 10px;border:1px solid var(--ln);border-radius:99px}
.itcl .tl{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px}
.itcl .m{border-top:3px solid var(--fg);padding-top:14px}.itcl .m.now{border-color:var(--r)}
.itcl .m .y{font:var(--hw) 2.4rem/1 var(--hf);letter-spacing:var(--hl)}
.itcl .m small{color:var(--mut)}
.itcl .pic{aspect-ratio:3/4;border-radius:var(--rad);background:#e6e6e2;border:1px solid var(--ln);display:grid;place-items:center;font:var(--hw) 2.6rem var(--hf);color:var(--mut);margin:12px 0;overflow:hidden}
.itcl .m.now .pic{background:var(--y);color:var(--k)}
.itcl .pic img,.itcl .ph img{width:100%;height:100%;object-fit:cover;display:block}
.itcl .ph{aspect-ratio:4/3;border-radius:calc(var(--rad) - 8px);background:#e6e6e2;color:var(--mut);display:grid;place-items:center;font:var(--hw) 2.4rem var(--hf);overflow:hidden;margin-bottom:16px}
.itcl .hn article:first-child .ph{background:rgba(20,20,20,.1);color:rgba(20,20,20,.45)}
.itcl .pf{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}
.itcl .dc{background:var(--card);border:1px solid var(--ln);border-radius:var(--rad);overflow:hidden;transition:transform .4s,border-color .4s,box-shadow .4s}
.itcl .dc:hover{transform:translateY(-4px);border-color:var(--fg);box-shadow:0 14px 40px rgba(0,0,0,.08)}
.itcl .dc i{display:grid;place-items:center;aspect-ratio:3/4;background:#e6e6e2;color:var(--mut);font:var(--hw) 3rem var(--hf);font-style:normal;overflow:hidden}
.itcl .dc i img{width:100%;height:100%;object-fit:cover;display:block}
.itcl .dc span{display:block;padding:16px 18px 18px;border-top:3px solid var(--y)}
.itcl .dc strong{display:block;line-height:1.2}
.itcl .dc small{display:block;color:var(--mut);margin-top:4px}
.itcl .dc .fr{position:relative}
.itcl .dc .fr i{width:100%}
.itcl .dc .ds{position:absolute;inset:0;display:flex;align-items:flex-end;padding:18px;background:linear-gradient(to top,rgba(20,20,20,.85),rgba(20,20,20,.4));color:#fff;font-size:.92rem;line-height:1.45;opacity:0;transition:opacity .35s}
.itcl .dc .ds em{font-style:normal;transform:translateY(12px);transition:transform .35s}
.itcl .dc:hover .ds,.itcl .dc:focus .ds{opacity:1}
.itcl .dc:hover .ds em,.itcl .dc:focus .ds em{transform:none}
@media(max-width:560px){.itcl .dc .ds{padding:10px;font-size:.78rem}}
@media(max-width:980px){.itcl .pf{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.itcl .pf{gap:12px}.itcl .dc span{padding:12px 14px 14px}}
.itcl .hn{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 32px)/3);gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
.itcl .hn::-webkit-scrollbar{display:none}
.itcl .hn .m{scroll-snap-align:start;min-width:0}
.itcl .hn .pic{aspect-ratio:1/1}
.itcl .hn p{margin:8px 0 0;font-size:.92rem;color:var(--mut)}
.itcl .hs{display:flex;justify-content:flex-end;margin-top:18px}
@media(max-width:780px){.itcl .hn{grid-auto-columns:78%}}
.itcl .nf{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 32px)/3);gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
.itcl .nf::-webkit-scrollbar{display:none}
.itcl .nc{scroll-snap-align:start;min-width:0;background:var(--card);border:1px solid var(--ln);border-radius:var(--rad);overflow:hidden}
.itcl .nc img{width:100%;aspect-ratio:16/10;object-fit:cover;display:block}
.itcl .nc div{padding:24px}
.itcl .nc small{color:var(--r);font-weight:600}
.itcl .nc h3{font-size:1.3rem;line-height:1.15;margin:10px 0}
.itcl .nc p{color:var(--mut);margin:0;font-size:.95rem}
@media(max-width:780px){.itcl .nf{grid-auto-columns:78%}}
.itcl .ar{width:42px;height:42px;margin-left:8px;border-radius:50%;border:1px solid #bdbdb7;background:var(--card);color:var(--fg);font-size:18px;cursor:pointer}
.itcl .ar:hover{background:var(--y);border-color:var(--y)}
.itcl footer{margin-top:auto;padding:60px 0;border-top:1px solid var(--ln);color:var(--mut);font-size:14px}
.itcl footer h2{color:var(--fg);font-size:clamp(2rem,6vw,4rem);margin-bottom:28px}
.itcl footer h2 span{background:linear-gradient(90deg,#e3a800,#ee6a1f,#D9232E);-webkit-background-clip:text;background-clip:text;color:transparent}
.itcl footer .g{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:20px}
.itcl .sb{display:grid;grid-template-columns:1.2fr 1fr;gap:28px;align-items:start}
.itcl .sb .tx{color:var(--fg);font-size:1.15rem;max-width:560px;margin:0 0 22px}
.itcl .sb ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.itcl .sb li{display:flex;gap:12px;color:var(--fg)}
.itcl .sb li::before{content:"";flex:none;width:7px;height:7px;margin-top:10px;border-radius:50%;background:var(--r)}
.itcl .ct{background:#fff;border:1px solid var(--ln);border-radius:var(--rad);padding:28px;display:grid;gap:18px}
.itcl .ct h3{font-size:1.6rem}
.itcl .ct div{color:var(--fg)}
.itcl .ct small{color:var(--mut);letter-spacing:.08em}
@media(max-width:780px){.itcl .sb{grid-template-columns:1fr}.itcl .st div{padding:14px}}
.itcl .c.cp{display:flex;flex-direction:column;padding:0;overflow:hidden}
.itcl .cp .cv{position:relative;display:grid;place-items:center;aspect-ratio:16/10;background:var(--k);color:var(--y);overflow:hidden}
.itcl .cp .cv::before{content:"";position:absolute;inset:-30%;background:radial-gradient(35% 40% at var(--gx) 30%,rgba(255,222,0,.5),transparent),radial-gradient(35% 40% at 85% 85%,rgba(217,35,46,.55),transparent);transition:transform .6s}
.itcl .cp:hover .cv::before{transform:scale(1.15)}
.itcl .cp .cv img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.itcl .cp .cv svg{position:relative;width:56px;height:56px}
.itcl .cp .cv .n{position:absolute;left:18px;top:14px;z-index:1;color:#f0f0ee;font-weight:600;font-size:13px;letter-spacing:.08em;text-shadow:0 1px 8px rgba(0,0,0,.5)}
.itcl .cp .bd{display:flex;flex-direction:column;flex:1;padding:22px 24px 24px}
.itcl .cp h3{margin:0 0 8px}
.itcl .cp .tg{margin-top:auto}
.itcl .c.ca{position:relative;overflow:hidden;padding:34px 24px 24px}
.itcl .ca::before{content:"";position:absolute;left:0;right:0;top:0;height:8px;background:var(--b)}
.itcl .ca .n{position:absolute;right:18px;top:14px;font:var(--hw) 5.4rem/1 var(--hf);font-style:normal;letter-spacing:var(--hl);color:var(--ln);transition:color .4s}
.itcl .ca:hover .n{color:var(--y)}
.itcl .ca h3{margin:38px 0 10px}
.itcl .inst p{margin:0}
.itcl .ents{display:flex;gap:16px 36px;flex-wrap:wrap;align-items:center;margin-bottom:18px}
.itcl .ent{display:flex;gap:12px;align-items:center;color:var(--fg)}
.itcl .ent img{height:46px;width:auto;object-fit:contain;display:block}
.itcl .ent strong{font:var(--hw) 1rem/1.15 var(--hf);letter-spacing:-.03em}
.itcl #contactos .inst{margin-top:40px;padding-top:28px;border-top:1px solid var(--ln)}
.itcl .fl{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:26px}
.itcl .pill{font:600 13px Manrope,system-ui,sans-serif;padding:6px 14px;border-radius:99px;border:1px solid #bdbdb7;background:none;color:var(--fg);cursor:pointer;transition:background .25s,border-color .25s}
.itcl .pill:hover{border-color:var(--fg)}
.itcl .pill[aria-pressed="true"]{background:var(--y);border-color:var(--y);color:var(--k)}
.itcl .cm{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.itcl .cm li{display:grid;grid-template-columns:84px 1fr auto;gap:20px;align-items:center;background:var(--card);border:1px solid var(--ln);border-radius:var(--rad);padding:18px 24px;transition:border-color .4s}
.itcl .cm li:hover{border-color:var(--fg)}
.itcl .cm .d{font:var(--hw) 2.4rem/1 var(--hf);letter-spacing:var(--hl)}
.itcl .cm .d small{display:block;margin-top:4px;font:500 13px var(--hf);letter-spacing:0;color:var(--mut)}
.itcl .cm h3{font-size:1.2rem;line-height:1.15;margin-bottom:6px}
.itcl .cm p{margin:0;color:var(--mut);font-size:.95rem}
.itcl .rt{display:grid;gap:8px;justify-items:end}
.itcl .tp{font-size:12px;padding:3px 10px;border:1px solid var(--ln);border-radius:99px;white-space:nowrap}
.itcl .tp.u{border-color:var(--r);color:var(--r)}
.itcl .lk{font-size:13px;font-weight:600;border-bottom:2px solid var(--y)}
.itcl .c .lk{display:inline-block;margin-top:16px}
@media(max-width:780px){.itcl .cm li{grid-template-columns:64px 1fr}.itcl .rt{grid-column:2;display:flex;gap:12px;align-items:center;justify-items:start}}
.itcl .pgh{position:relative;overflow:hidden;padding:170px 0 80px;border-bottom:1px solid var(--ln)}
.itcl .pgh::before{content:"";position:absolute;inset:auto -10% -40% 30%;height:90%;background:radial-gradient(40% 50% at 50% 50%,rgba(255,222,0,.30),transparent),radial-gradient(40% 50% at 80% 60%,rgba(217,35,46,.16),transparent);filter:blur(30px);pointer-events:none}
.itcl .wv{position:absolute;left:0;top:0;width:100%;height:230px;pointer-events:none}
.itcl .pgh .w{position:relative;display:grid;grid-template-columns:1.15fr .85fr;gap:40px;align-items:center}
.itcl .pgh h1{max-width:640px;font-size:clamp(2.4rem,6vw,5rem);font-weight:300;letter-spacing:-.06em}
.itcl .pgh h1 em{font-style:normal;font-weight:800;background:linear-gradient(90deg,#e3a800,#ee6a1f,var(--r));-webkit-background-clip:text;background-clip:text;color:transparent}
.itcl .pgh p{max-width:480px;color:var(--mut);font-size:1.1rem;margin:22px 0 28px}
.itcl .pgh .bt{margin:0 10px 8px 0}
.itcl .bl{position:relative;justify-self:center;width:min(100%,380px);aspect-ratio:1/1;display:grid;place-items:center;align-content:center;text-align:center;background:var(--k);color:#f0f0ee;border-radius:58% 42% 55% 45%/50% 56% 44% 50%;overflow:hidden}
.itcl .bl::before{content:"";position:absolute;inset:-20%;background:radial-gradient(35% 35% at 25% 25%,rgba(255,222,0,.45),transparent),radial-gradient(35% 35% at 80% 80%,rgba(217,35,46,.5),transparent)}
.itcl .bl b,.itcl .bl span{position:relative}
.itcl .bl b{display:block;font:var(--hw) clamp(4.5rem,11vw,8rem)/1 var(--hf);letter-spacing:var(--hl);background:linear-gradient(90deg,#FFDE00,#ee6a1f,#ff4b57);-webkit-background-clip:text;background-clip:text;color:transparent}
.itcl .bl span{font-size:14px;color:#cfcfca;letter-spacing:.08em}
@media(max-width:780px){.itcl .pgh{padding:120px 0 56px}.itcl .pgh .w{grid-template-columns:1fr}.itcl .bl{width:min(70%,260px);justify-self:start}.itcl .wv{height:150px}}
.itcl .lt{font:800 1.5rem Manrope,system-ui,sans-serif;letter-spacing:-.06em;border-bottom:4px solid var(--y)}
.itcl .nv nav{overflow:visible;align-items:center}
.itcl .gr{position:relative}
.itcl .gr>button,.itcl .nv nav>a{font:14px Manrope,system-ui,sans-serif;padding:6px 12px;background:none;border:0;color:var(--mut);cursor:pointer}
.itcl .gr>button::after{content:" ▾";font-size:10px}
.itcl .gr>button.on,.itcl .nv nav>a.on{color:var(--fg);font-weight:600;box-shadow:inset 0 -2px 0 var(--y)}
.itcl .sm{position:absolute;top:100%;left:0;min-width:190px;padding:8px;background:var(--card);border:1px solid var(--ln);border-radius:14px;box-shadow:0 14px 40px rgba(0,0,0,.12);display:none}
.itcl .gr:hover .sm,.itcl .gr:focus-within .sm,.itcl .gr.ab .sm{display:grid}
.itcl .nv nav .sm a{border-radius:8px;box-shadow:none}
.itcl .nv nav .sm a:hover,.itcl .nv nav .sm a.on{background:var(--bg)}
.itcl .hb{display:none;width:44px;height:44px;border-radius:12px;border:1px solid #bdbdb7;background:var(--card);color:var(--fg);font-size:20px;cursor:pointer}
@media(max-width:860px){
.itcl .hb{display:block}
.itcl .nv nav{display:none;position:absolute;top:100%;left:0;right:0;max-height:calc(100vh - 70px);overflow-y:auto;background:var(--bg);border-bottom:1px solid var(--ln);padding:10px 22px 20px}
.itcl .nv nav.ab{display:grid;justify-items:stretch}
.itcl .gr>button{display:block;width:100%;text-align:left;pointer-events:none;color:var(--fg);font-weight:800;padding:12px 0 2px}
.itcl .gr>button::after{content:""}
.itcl .gr>button.on{box-shadow:none;font-weight:800}
.itcl .hero .bt{margin-bottom:10px}
.itcl .sm{position:static;display:grid;border:0;box-shadow:none;background:none;padding:0 0 0 8px}
.itcl .nv nav a{padding:10px 8px;font-size:15px}
.itcl .nv nav>a{padding:12px 0;color:var(--fg);font-weight:800}
}
.itcl .hero{cursor:default;padding:100px 0 40px;align-items:safe center}
.itcl .urg{display:inline-flex;gap:10px;align-items:center;margin:0 0 18px;padding:7px 8px 7px 14px;border:1px solid var(--r);border-radius:99px;background:var(--card);color:var(--fg);font-size:13px;text-align:left}
.itcl .urg b{color:var(--r)}
.itcl .mais{display:inline-block;margin-top:16px;padding:0;background:none;border:0;border-bottom:2px solid var(--y);font:600 13px Manrope,system-ui,sans-serif;color:var(--fg);cursor:pointer}
.itcl .cp .mais{align-self:flex-start}
.itcl .jn{width:min(620px,calc(100% - 28px));max-height:86vh;padding:0;border:0;border-radius:var(--rad);background:var(--card);color:var(--fg)}
.itcl .jn::backdrop{background:rgba(20,20,20,.65)}
.itcl .jc{position:relative;padding:30px}
.itcl .jc h2{font-size:1.9rem;margin:0 44px 18px 0}.itcl .jc h4{margin:22px 0 10px}
.itcl .jc img{width:100%;border-radius:12px;display:block;margin-bottom:14px}
.itcl .jc .x{position:absolute;right:18px;top:18px}
.itcl .ds2{margin:0;padding-left:18px;display:grid;gap:7px}
.itcl .av{display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:20px 24px;border-radius:var(--rad);background:var(--y);color:var(--k)}
.itcl .sub{font-size:1.6rem;margin:46px 0 18px}
.itcl .ps{list-style:none;counter-reset:p;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px}
.itcl .ps li{counter-increment:p;border-top:3px solid var(--fg);padding-top:12px}
.itcl .ps li::before{content:counter(p);display:block;font:800 2.4rem/1.1 Manrope,system-ui,sans-serif;color:var(--r)}
.itcl .ps p{margin:6px 0 0;color:var(--mut);font-size:.93rem}
.itcl .duas{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;margin-top:40px;align-items:start}
.itcl .duas.tres{grid-template-columns:repeat(3,1fr);margin-top:0}
.itcl .ct p{margin:0;color:var(--mut)}
.itcl .ln{display:flex;justify-content:space-between;gap:12px;padding-bottom:10px;border-bottom:1px solid var(--ln)}
.itcl .ev{padding-left:12px;border-left:3px solid var(--y)}
.itcl .fq{display:grid;gap:10px}
.itcl .fq details{background:var(--card);border:1px solid var(--ln);border-radius:14px;padding:14px 20px}
.itcl .fq summary{cursor:pointer;font-weight:600}.itcl .fq p{margin:10px 0 0;color:var(--mut)}
.itcl .fim{margin:30px 0 0}.itcl .fim .bt{margin:0}
.itcl .gl{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.itcl .gl button{padding:0;overflow:hidden;background:var(--card);border:1px solid var(--ln);border-radius:var(--rad);font:inherit;color:var(--fg);text-align:left;cursor:pointer}
.itcl .gl img,.itcl .gl .vz{width:100%;aspect-ratio:4/3;object-fit:cover;display:grid;place-items:center;background:#e6e6e2;color:var(--mut)}
.itcl .gl b{display:block;padding:12px 16px;font-size:14px}
.itcl .fm label{display:grid;gap:5px;font-size:13px;font-weight:600}
.itcl .fm input,.itcl .fm select,.itcl .fm textarea{width:100%;font:16px Manrope,system-ui,sans-serif;padding:10px 12px;border:1px solid #bdbdb7;border-radius:12px;background:#fff;color:var(--fg)}
.itcl .fm .bt{border:0;cursor:pointer;margin:0;font:600 14px Manrope,system-ui,sans-serif;padding:13px}
.itcl .id{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
@media(max-width:860px){.itcl .duas,.itcl .duas.tres,.itcl .id{grid-template-columns:1fr}.itcl .gl{grid-template-columns:repeat(2,1fr)}}
@media(max-width:480px){.itcl .gl{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.itcl *{transition:none!important;animation:none!important}html{scroll-behavior:auto}}
`;

export default function ITCL({
    cursos = CURSOS, direcao = DIRECAO, docentes = DOCENTES, honra = HONRA, noticias = NOTICIAS, comunicados = COMUNICADOS, outorgas = OUTORGAS, contactos = CONTACTOS, sobre = SOBRE,
    planos = PLANOS, saidas = SAIDAS, inscricao = INSCRICAO, faq = FAQ, calendario = CALENDARIO, galeria = GALERIA, identidade = IDENTIDADE,
    mensagemDiretor = "Texto de exemplo: o diretor dá as boas-vindas e apresenta as prioridades do ano lectivo.", whatsapp = WHATSAPP,
}) {
    const [janela, setJanela] = useState(null); // { tipo, dados }
    const [menu, setMenu] = useState(false);
    const [pag, setPag] = useState(null); // null = capa
    const aberto = pag !== null;

    // Lê a página do endereço (#cursos…), também no botão "voltar" do browser.
    useEffect(() => {
        const ler = () => {
            const h = window.location.hash.slice(1);
            setPag(PAGINAS.includes(h) ? h : null);
            setJanela(null);
            setMenu(false);
        };
        ler();
        window.addEventListener("popstate", ler);
        window.addEventListener("hashchange", ler);
        return () => {
            window.removeEventListener("popstate", ler);
            window.removeEventListener("hashchange", ler);
        };
    }, []);

    const ir = (e, id = "cursos") => {
        e.preventDefault();
        e.stopPropagation();
        setPag(id);
        setMenu(false);
        document.activeElement?.blur();
        window.history.pushState(null, "", "#" + id);
        window.scrollTo({ top: 0, behavior: "instant" });
    };
    const capa = (e) => {
        e.preventDefault();
        setPag(null);
        setMenu(false);
        window.history.pushState(null, "", window.location.pathname);
        window.scrollTo({ top: 0, behavior: "instant" });
    };
    const urgente = comunicados.find((c) => c[3] === "Urgente");
    const email = contactos.find((c) => c[0] === "E-MAIL")?.[1];

    // Cabeçalho de cada página: [etiqueta, título, destaque, texto, número, legenda, [botão, página]]
    const CAB = {
        cursos: ["Ensino técnico-profissional", cursos.length + " áreas para", "fazer carreira.", "Conhece as áreas de formação do instituto e escolhe o teu caminho.", cursos.length, "cursos técnicos", ["Como me inscrevo", "inscricoes"]],
        direcao: ["Liderança", "Quem lidera o", "instituto.", "O diretor atual e quem liderou o ITCL ao longo dos anos.", direcao.length, "diretores", ["Conhecer os docentes", "docentes"]],
        docentes: ["Corpo docente", "Quem ensina no", "ITCL.", "Professores de cada área, dedicados ao ensino técnico.", docentes.length, "docentes", ["Ver os cursos", "cursos"]],
        honra: ["Quadro de honra", "Os alunos que", "se destacam.", "Os destaques de cada ano lectivo, pelo mérito e pelo exemplo.", honra.length, "alunos em destaque", ["Ver as notícias", "noticias"]],
        noticias: ["Notícias", "O que se passa no", "instituto.", "Avisos, eventos e conquistas da comunidade escolar.", noticias.length, "notícias recentes", ["Ver os comunicados", "comunicados"]],
        comunicados: ["Comunicados", "Avisos oficiais da", "direção.", "Informação importante para alunos e encarregados de educação.", comunicados.length, "comunicados", ["Ver as notícias", "noticias"]],
        outorgas: ["Documentos oficiais", "Autorizações e", "certificações.", "Os documentos que autorizam o funcionamento do instituto e certificam os cursos.", outorgas.length, "documentos oficiais", ["Falar connosco", "contactos"]],
        contactos: ["Fala connosco", "Vem conhecer o", "ITCL.", "Visita-nos, liga ou envia uma mensagem.", "Olá", "estamos para ajudar", ["Como me inscrevo", "inscricoes"]],
        sobre: ["O instituto", "Conhece o", "ITCL.", "Quem somos, o que fazemos e o que nos orienta.", "ITCL", "Luanda · Angola", ["Conhecer os cursos", "cursos"]],
        inscricoes: ["Inscrições", "O teu lugar no", "ITCL.", "Requisitos, documentos, prazos e passos para a candidatura.", inscricao.passos.length, "passos para entrar", ["Ver os cursos", "cursos"]],
        calendario: ["Ano lectivo", "O ano escolar,", "num só lugar.", "Aulas, provas, reuniões, férias e matrículas.", calendario.length, "trimestres", ["Ver os comunicados", "comunicados"]],
        galeria: ["Galeria", "A vida no", "instituto.", "Instalações, laboratórios e actividades.", galeria.length, "fotografias", ["Sobre o ITCL", "sobre"]],
    };
    const cab = CAB[pag];

    return (
        <div className="itcl" id="top">
            <style>{CSS}</style>

            <div className="nv">
                <div className="w">
                    <a href="#top" className="lg" onClick={capa}><Logo /></a>
                    <button type="button" className="hb" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? "✕" : "☰"}</button>
                    <nav className={menu ? "ab" : ""}>
                        {MENU.map(([l, alvo]) => typeof alvo === "string" ? (
                            <a key={l} href={"#" + alvo} className={pag === alvo ? "on" : ""} onClick={(e) => ir(e, alvo)}>{l}</a>
                        ) : (
                            <div className="gr" key={l}>
                                <button type="button" className={alvo.some((x) => x[1] === pag) ? "on" : ""}>{l}</button>
                                <div className="sm">
                                    {alvo.map(([t, id]) => <a key={id} href={"#" + id} className={pag === id ? "on" : ""} onClick={(e) => ir(e, id)}>{t}</a>)}
                                </div>
                            </div>
                        ))}
                    </nav>
                </div>
            </div>

            <header className={"hero" + (aberto ? " off" : "")}>
                <div className="w">
                    {urgente && (
                        <div><a className="urg" href="#comunicados" onClick={(e) => ir(e, "comunicados")}><b>Aviso</b>{urgente[1]} · {urgente[0]} →</a></div>
                    )}
                    <div className="eb"><s><b /><b /><b /></s>Escola pública · Luanda, Angola</div>
                    <h1>Formação técnica para quem vai <em>fazer carreira.</em></h1>
                    <p>O Instituto Técnico Comercial de Luanda prepara técnicos em várias áreas, da contabilidade à informática de gestão.</p>
                    <a className="bt" href="#cursos" onClick={(e) => ir(e, "cursos")}>Conhecer os cursos</a>
                    <a className="bt o" href="#inscricoes" onClick={(e) => ir(e, "inscricoes")}>Como me inscrevo</a>
                    <div className="st">
                        {[[cursos.length, "cursos técnicos"], ["Pública", "instituição de ensino"], ["Luanda", "Angola"]].map(([a, b]) => (
                            <div key={b}><b>{a}</b><span>{b}</span></div>
                        ))}
                    </div>
                </div>
            </header>

            <main key={pag} className={aberto ? "rev" : ""} style={{ display: aberto ? "flex" : "none", flexDirection: "column", minHeight: "calc(100vh - 64px)" }}>

            {cab && (
                <header className="pgh">
                    <svg className="wv" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true">
                        <defs>
                            <linearGradient id="onda" x1="0" x2="1" y1="0" y2="0">
                                <stop offset="0" stopColor="#FFDE00" />
                                <stop offset=".55" stopColor="#ee6a1f" />
                                <stop offset="1" stopColor="#D9232E" />
                            </linearGradient>
                        </defs>
                        <path d="M0,0H1440V70C1240,10 1040,40 820,120C560,215 260,300 0,190Z" fill="url(#onda)" opacity=".9" />
                    </svg>
                    <div className="w">
                        <div>
                            <div className="eb"><s><b /><b /><b /></s>{cab[0]}</div>
                            <h1>{cab[1]} <em>{cab[2]}</em></h1>
                            <p>{cab[3]}</p>
                            <a className="bt" href={"#" + cab[6][1]} onClick={(e) => ir(e, cab[6][1])}>{cab[6][0]}</a>
                            <a className="bt o" href="#top" onClick={capa}>Voltar à capa</a>
                        </div>
                        <div className="bl" aria-hidden="true"><b>{cab[4]}</b><span>{cab[5]}</span></div>
                    </div>
                </header>
            )}

            {pag === "cursos" && (
                <section id="cursos"><div className="w">
                    <div className="sh"><h2>Cursos</h2><p>Cursos técnicos de nível médio, com plano por classe.</p></div>
                    <div className="cs">
                        {cursos.map((c, i) => {
                            const Cartao = MODELO_CURSOS === "D" ? CartaoCurso : CartaoCursoA;
                            return <Cartao c={c} i={i} key={c[0]} abrir={() => setJanela({ tipo: "curso", dados: c, i })} />;
                        })}
                    </div>
                </div></section>
            )}

            {pag === "direcao" && (
                <section id="direcao"><div className="w">
                    <div className="sh"><h2>Direção</h2><p>Quem lidera o instituto hoje e quem o liderou ao longo dos anos.</p></div>
                    <div className="tl">
                        {direcao.map((d) => (
                            <div className={"m" + (d[2] ? " now" : "")} key={d[0]}>
                                <div className="y">{d[1].slice(0, 4)}</div>
                                <div className="pic"><Foto src={d[3]} nome={d[0]} /></div>
                                <strong>{d[0]}</strong><br />
                                <small>{d[1]}{d[2] ? " · em funções" : ""}</small>
                            </div>
                        ))}
                    </div>
                </div></section>
            )}

            {pag === "docentes" && (
                <section id="docentes"><div className="w">
                    <div className="sh"><h2>Docentes</h2><p>O corpo docente do instituto.</p></div>
                    <div className="pf">
                        {docentes.map((p) => (
                            <article className="dc" key={p[0]} tabIndex={0}>
                                <div className="fr">
                                    <i><Foto src={p[2]} nome={p[0]} /></i>
                                    {p[3] && <div className="ds"><em>{p[3]}</em></div>}
                                </div>
                                <span><strong>{p[0]}</strong><small>{p[1]}</small></span>
                            </article>
                        ))}
                    </div>
                </div></section>
            )}

            {pag === "honra" && (
                <section id="honra"><div className="w">
                    <div className="sh"><h2>Quadro de honra</h2><p>Os destaques de cada ano lectivo.</p></div>
                    <Honra itens={honra} />
                </div></section>
            )}

            {pag === "noticias" && (
                <section id="noticias"><div className="w">
                    <div className="sh"><h2>Notícias</h2><p>Avisos, eventos e conquistas.</p></div>
                    <Noticias itens={noticias} abrir={(n) => setJanela({ tipo: "noticia", dados: n })} />
                </div></section>
            )}

            {pag === "comunicados" && (
                <section id="comunicados"><div className="w">
                    <div className="sh"><h2>Comunicados</h2><p>Avisos oficiais da direção, por tipo.</p></div>
                    <Comunicados itens={comunicados} />
                </div></section>
            )}

            {pag === "outorgas" && (
                <section id="outorgas"><div className="w">
                    <div className="sh"><h2>Outorgas</h2><p>Os documentos oficiais que autorizam e certificam o instituto.</p></div>
                    <div className="cs">
                        {outorgas.map((o) => (
                            <article className="c" key={o[0]}>
                                <small>{o[1]}</small>
                                <h3>{o[0]}</h3><p>{o[4]}</p>
                                <div className="tg"><span>{o[2]}</span><span>{o[3]}</span></div>
                                {o[5] && <a className="lk" href={o[5]} target="_blank" rel="noopener noreferrer">Ver documento</a>}
                            </article>
                        ))}
                    </div>
                </div></section>
            )}

            {pag === "inscricoes" && (
                <section id="inscricoes"><div className="w">
                    <div className="sh"><h2>Inscrições</h2><p>Tudo o que precisas antes de ir à secretaria.</p></div>
                    <Inscricoes dados={inscricao} faq={faq} ir={ir} />
                </div></section>
            )}

            {pag === "calendario" && (
                <section id="calendario"><div className="w">
                    <div className="sh"><h2>Calendário escolar</h2><p>As datas importantes do ano lectivo.</p></div>
                    <Calendario itens={calendario} />
                </div></section>
            )}

            {pag === "galeria" && (
                <section id="galeria"><div className="w">
                    <div className="sh"><h2>Galeria</h2><p>Instalações, laboratórios e actividades.</p></div>
                    <Galeria itens={galeria} abrir={(g) => setJanela({ tipo: "foto", dados: g })} />
                </div></section>
            )}

            {pag === "sobre" && (
                <section id="sobre"><div className="w">
                    <div className="sh"><h2>Sobre o ITCL</h2></div>
                    <div className="sb">
                        <div>
                            <p className="tx">{sobre.texto}</p>
                            <ul>{sobre.pontos.map((t) => <li key={t}>{t}</li>)}</ul>
                        </div>
                        <div className="ct">
                            <h3>Mensagem do diretor</h3>
                            <p>{mensagemDiretor}</p>
                        </div>
                    </div>
                    <h3 className="sub">O que nos orienta</h3>
                    <div className="id">{identidade.map(([t, d]) => <div className="ct" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
                </div></section>
            )}

            {pag === "contactos" ? (
                <footer id="contactos"><div className="w">
                    <h2>Fala com o <span>ITCL</span></h2>
                    <div className="sb">
                        <Formulario email={email} />
                        <div className="ct">
                            <h3>Contactos</h3>
                            {contactos.map(([a, b]) => <div key={a}><small>{a}</small><br />{b}</div>)}
                            {whatsapp && <a className="lk" href={"https://wa.me/" + whatsapp} target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a>}
                            <a className="lk" href="https://www.google.com/maps/search/?api=1&query=Instituto+T%C3%A9cnico+Comercial+de+Luanda" target="_blank" rel="noopener noreferrer">Procurar no mapa</a>
                        </div>
                    </div>
                    <h3 className="sub">Perguntas frequentes</h3>
                    <Perguntas itens={faq} />
                    <Institucional />
                </div></footer>
            ) : (
                <footer><div className="w"><Institucional /></div></footer>
            )}
            </main>

            {janela?.tipo === "curso" && (
                <Janela titulo={janela.dados[0]} fechar={() => setJanela(null)}>
                    <p>{janela.dados[1]}</p>
                    <PlanoCurso nome={janela.dados[0]} plano={planos[janela.i]} saidas={saidas[janela.i]} />
                    <p className="fim"><a className="bt" href="#inscricoes" onClick={(e) => { setJanela(null); ir(e, "inscricoes"); }}>Como me inscrevo</a></p>
                </Janela>
            )}
            {janela?.tipo === "noticia" && (
                <Janela titulo={janela.dados[1]} fechar={() => setJanela(null)}>
                    {janela.dados[3] && <img src={janela.dados[3]} alt="" />}
                    <small>{janela.dados[0]}</small>
                    {/* 5.º campo (opcional): texto completo da notícia */}
                    <p>{janela.dados[4] || janela.dados[2]}</p>
                    {!janela.dados[4] && <p><em>O texto completo da notícia aparece aqui.</em></p>}
                </Janela>
            )}
            {janela?.tipo === "foto" && (
                <Janela titulo={janela.dados[0]} fechar={() => setJanela(null)}>
                    <div className="gl" style={{ gridTemplateColumns: "1fr" }}><div><Mosaico src={janela.dados[2]} nome={janela.dados[0]} /></div></div>
                    <p>{janela.dados[1]}</p>
                </Janela>
            )}
        </div>
    );
}