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
// FOTOS DE EXEMPLO (Wikimedia Commons; não são do ITCL). Confirmar imagem e licença antes de publicar.
const CURSOS = [
    ["Gestão de Recursos Humanos", "Recrutamento, administração de pessoal e relações laborais.", ["Gestão de pessoas", "Legislação laboral"], "https://commons.wikimedia.org/wiki/Special:FilePath/Woman_on_a_Job_Interview_-_38826218972.jpg?width=700"],
    ["Finanças", "Gestão financeira, orçamentos e operações bancárias.", ["Economia", "Fiscalidade"], "https://commons.wikimedia.org/wiki/Special:FilePath/Analyzing_Financial_Data_%285099605109%29.jpg?width=700"],
    ["Comércio", "Técnicas de venda, atendimento e gestão de pequenos negócios.", ["Marketing", "Logística"], "https://commons.wikimedia.org/wiki/Special:FilePath/Huambo_Market_Angola.jpg?width=700"],
    ["Secretariado", "Organização de serviços, arquivo e comunicação institucional.", ["Arquivo", "Atendimento"], "https://commons.wikimedia.org/wiki/Special:FilePath/Secretary_at_work.jpg?width=700"],
    ["Contabilidade", "Escrituração, fiscalidade e análise de contas.", ["Contabilidade geral", "Fiscalidade"], "https://commons.wikimedia.org/wiki/Special:FilePath/Accounting_book.jpg?width=700"],
    ["Informática de Gestão", "Sistemas, bases de dados e ferramentas digitais para a gestão.", ["Programação", "Bases de dados"], "https://commons.wikimedia.org/wiki/Special:FilePath/Students_working_on_class_assignment_in_computer_lab.jpg?width=700"],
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
// FOTOS DE EXEMPLO (Wikimedia Commons, de outros países; não são do ITCL).
// Antes de publicar, troca por fotos do instituto, ex.: "/images/galeria/fachada.jpg".
const GALERIA = [
    ["Foto de exemplo · Escola", "Instalações", "https://commons.wikimedia.org/wiki/Special:FilePath/Flickr_-_usaid.africa_-_Uganda_school.jpg?width=900"],
    ["Foto de exemplo · Sala de aula", "Instalações", "https://commons.wikimedia.org/wiki/Special:FilePath/Rwanda_Classroom_edited.png?width=900"],
    ["Foto de exemplo · Aula de informática", "Laboratórios", "https://commons.wikimedia.org/wiki/Special:FilePath/Zambian_kids_learning_how_to_use_computers.jpg?width=900"],
    ["Foto de exemplo · Aula prática de mecânica", "Laboratórios", "https://commons.wikimedia.org/wiki/Special:FilePath/Auto_mechanics_class_at_Chawama_Youth_Resource_Centre_%285348624275%29.jpg?width=900"],
    ["Foto de exemplo · Formação de competências", "Actividades", "https://commons.wikimedia.org/wiki/Special:FilePath/Flickr_-_usaid.africa_-_Basic_education_programs_build_skills_for_the_future_in_Rwanda.jpg?width=900"],
    ["Foto de exemplo · Actividade educativa", "Actividades", "https://commons.wikimedia.org/wiki/Special:FilePath/Legal_education_in_Chad_2010_%285080920938%29.jpg?width=900"],
];
const IDENTIDADE = [
    ["Missão", "Formar técnicos competentes e responsáveis, preparados para o trabalho e para continuar os estudos."],
    ["Visão", "Ser uma referência no ensino técnico comercial em Angola."],
    ["Valores", "Rigor, respeito, responsabilidade e espírito de iniciativa."],
];
// Mensagem do diretor (EXEMPLO: substituir pelo texto aprovado pelo diretor).
const MENSAGEM_DIRETOR = {
    saudacao: "Caros alunos, encarregados de educação e visitantes,",
    paragrafos: [
        "Sejam bem-vindos ao Instituto Técnico Comercial de Luanda. Aqui preparamos jovens para o trabalho e para a continuação dos estudos.",
        "Contamos com o empenho dos alunos, a dedicação dos professores e o acompanhamento das famílias.",
        "Convidamos todos a conhecer os nossos cursos e a participar na vida do instituto.",
    ],
    prioridades: [["Ensino de qualidade", "Aulas ligadas à prática de cada área."], ["Ligação ao trabalho", "Estágios e contacto com empresas."], ["Comunidade", "Proximidade com alunos e famílias."]],
    despedida: "Com os melhores cumprimentos,",
};

// WhatsApp: só dígitos, com indicativo (ex.: "2449XXXXXXXX"). Vazio = botão escondido.
const WHATSAPP = "";

// Uma página por link do menu (o id é o que aparece no endereço: /#cursos).
// Simulador "Que curso é para mim?" (EXEMPLO).
// Cada opção: [texto, [pontos para cada curso, pela ordem de CURSOS: RH, Finanças, Comércio, Secretariado, Contabilidade, Informática]]
const PERGUNTAS = [
    ["O que preferes fazer?", [
        ["Trabalhar com pessoas e ajudar a resolver problemas", [3, 0, 1, 1, 0, 0]],
        ["Lidar com números e contas", [0, 2, 0, 0, 3, 1]],
        ["Vender, negociar e atender clientes", [0, 0, 3, 1, 0, 0]],
        ["Organizar documentos, agendas e reuniões", [1, 0, 0, 3, 1, 0]],
        ["Mexer em computadores e programas", [0, 0, 0, 0, 1, 3]],
    ]],
    ["Qual é a tua disciplina favorita?", [
        ["Matemática", [0, 2, 0, 0, 3, 1]],
        ["Língua Portuguesa", [1, 0, 1, 3, 0, 0]],
        ["Informática", [0, 0, 0, 1, 0, 3]],
        ["Economia", [0, 3, 2, 0, 1, 0]],
        ["Psicologia e relações humanas", [3, 0, 1, 0, 0, 0]],
    ]],
    ["Onde te imaginas a trabalhar?", [
        ["Num banco ou numa empresa financeira", [0, 3, 0, 0, 2, 0]],
        ["No departamento de pessoal de uma empresa", [3, 0, 0, 1, 0, 0]],
        ["Numa loja ou no meu próprio negócio", [0, 1, 3, 0, 0, 0]],
        ["Num gabinete de administração", [1, 0, 0, 3, 1, 0]],
        ["Numa empresa de tecnologia", [0, 0, 0, 0, 0, 3]],
    ]],
    ["Como gostas de trabalhar?", [
        ["Com rigor, conferindo cada detalhe", [0, 1, 0, 1, 3, 1]],
        ["Em contacto com muita gente", [2, 0, 3, 1, 0, 0]],
        ["A resolver problemas técnicos", [0, 0, 0, 0, 1, 3]],
        ["Com planeamento e organização", [1, 1, 0, 3, 0, 0]],
        ["A analisar dados para decidir", [1, 3, 1, 0, 2, 1]],
    ]],
    ["O que descreve melhor as tuas qualidades?", [
        ["Comunicativo e atento às pessoas", [3, 0, 2, 1, 0, 0]],
        ["Persuasivo e com espírito de iniciativa", [0, 1, 3, 0, 0, 1]],
        ["Organizado e pontual", [1, 0, 0, 3, 1, 0]],
        ["Analítico e metódico", [0, 2, 0, 0, 3, 1]],
        ["Curioso com a tecnologia", [0, 0, 0, 0, 0, 3]],
    ]],
];

const PAGINAS = ["sobre", "docentes", "galeria", "cursos", "comparar", "simulador", "inscricoes", "honra", "calendario", "noticias", "comunicados", "contactos"];

// Menu agrupado: [título, página] ou [título, [[subtítulo, página]]]
const MENU = [
    ["Instituto", "sobre"],
    ["Docentes", "docentes"],
    ["Galeria", "galeria"],
    ["Cursos", [["Todos os cursos", "cursos"], ["Comparar cursos", "comparar"], ["Que curso é para mim?", "simulador"]]],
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

// Modelo dos cartões de curso: "A" (simples) ou "D" (capa ilustrada).
const MODELO_CURSOS = "A";

// Ilustração de cada curso (pela ordem de CURSOS). Se o curso tiver foto (4.º campo), a foto substitui-a.
const Y = "#FFDE00", R = "#D9232E", L = "#ee6a1f", W = "#f0f0ee", K = "#141414";
const ILUSTRACOES = [
    // Recursos Humanos: equipa
    <><circle cx="96" cy="78" r="17" fill={W} /><path d="M66 140v-8a30 30 0 0 1 60 0v8Z" fill={W} /><circle cx="224" cy="78" r="17" fill={W} /><path d="M194 140v-8a30 30 0 0 1 60 0v8Z" fill={W} /><circle cx="160" cy="68" r="23" fill={Y} /><path d="M119 146v-9a41 41 0 0 1 82 0v9Z" fill={Y} /></>,
    // Finanças: moedas e crescimento
    <>{[[84, 2], [140, 4], [196, 6]].map(([x, n]) => Array.from({ length: n }, (_, k) => <rect key={x + "-" + k} x={x} y={138 - k * 13} width="40" height="10" rx="5" fill={Y} />))}<path d="M84 98 130 78l30 8 68-44" fill="none" stroke={R} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /><path d="M210 40h20v20" fill="none" stroke={R} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></>,
    // Comércio: loja
    <><rect x="94" y="70" width="132" height="76" fill={W} /><path d="M92 38h136l10 32H82Z" fill={R} />{[0, 1, 2, 3].map((k) => <circle key={k} cx={101.5 + k * 39} cy="70" r="19.5" fill={k % 2 ? W : R} />)}<rect x="110" y="102" width="34" height="44" rx="3" fill={K} /><rect x="160" y="102" width="50" height="28" rx="3" fill={Y} /></>,
    // Secretariado: agenda e documentos
    <><rect x="150" y="48" width="80" height="100" rx="8" fill={W} />{[70, 86, 102, 118].map((y) => <rect key={y} x="165" y={y} width="50" height="6" rx="3" fill="#a9a9a4" />)}<rect x="84" y="60" width="94" height="86" rx="10" fill={Y} /><rect x="84" y="60" width="94" height="24" rx="10" fill={R} />{[102, 126].map((x) => <rect key={x} x={x - 3} y="50" width="6" height="20" rx="3" fill={W} />)}{[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={98 + (k % 3) * 25} y={96 + Math.floor(k / 3) * 22} width="16" height="14" rx="3" fill={k === 4 ? R : K} />)}</>,
    // Contabilidade: folha de contas e calculadora
    <><rect x="80" y="38" width="100" height="112" rx="8" fill={W} />{[56, 74, 92, 110, 128].map((y) => <g key={y}><rect x="94" y={y} width="40" height="6" rx="3" fill="#a9a9a4" /><rect x="144" y={y} width="22" height="6" rx="3" fill={K} /></g>)}<rect x="164" y="62" width="76" height="92" rx="10" fill={Y} /><rect x="174" y="72" width="56" height="22" rx="4" fill={K} />{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => <rect key={k} x={174 + (k % 3) * 20} y={104 + Math.floor(k / 3) * 15} width="16" height="11" rx="3" fill={k === 8 ? R : K} />)}</>,
    // Informática de Gestão: computador e base de dados
    <><rect x="70" y="46" width="130" height="86" rx="8" fill={W} /><rect x="78" y="54" width="114" height="70" rx="3" fill={K} />{[[88, 66, 40, Y], [100, 80, 62, W], [100, 94, 34, L], [88, 108, 24, Y]].map(([x, y, w, cor]) => <rect key={y} x={x} y={y} width={w} height="6" rx="3" fill={cor} />)}<path d="M120 132h30l6 16h-42Z" fill={W} />{[112, 92, 72].map((y) => <g key={y}><path d={"M210 " + y + "v18c0 12 50 12 50 0v-18Z"} fill={y === 92 ? L : R} /><ellipse cx="235" cy={y} rx="25" ry="8" fill={Y} /></g>)}</>,
];

function Ilustracao({ i, foto }) {
    const [erro, setErro] = useState(false);
    if (foto && !erro) return <img className="ilu" src={foto} alt="" onError={() => setErro(true)} />;
    return <svg className="ilu" viewBox="40 20 240 150" aria-hidden="true">{ILUSTRACOES[i]}</svg>;
}

// Cartão de curso, modelo A: capa escura com número, título, descrição e botão. O mesmo formato serve às Inscrições.
function CartaoCursoA({ c, i, abrir }) {
    return (
        <article className="cc">
            <div className="cv"><Ilustracao i={i} foto={c[3]} /><span className="n">Nº {String(i + 1).padStart(2, "0")}</span></div>
            <div className="bd">
                <h3>{c[0]}</h3><p>{c[1]}</p>
                <button type="button" className="vp" onClick={abrir}>Ver plano</button>
            </div>
        </article>
    );
}

// Cartão das Inscrições: o mesmo formato, com o conteúdo por baixo do título.
function CartaoInsc({ n, titulo, children }) {
    return (
        <article className="cc ci">
            <div className="cv"><span className="n">Nº {String(n).padStart(2, "0")}</span></div>
            <div className="bd"><h3>{titulo}</h3>{children}</div>
        </article>
    );
}

// ===== IMAGENS DO RODAPÉ =====
// Logo do ITCL: public/logo_itcl.png. A imagem do Governo / Ministério está embutida aqui em baixo.
const ASSINATURA = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAXoAAABGCAYAAADCb1/yAAAWfmNhQlgAABZ+anVtYgAAAB5qdW1kYzJwYQARABCAAACqADibcQNjMnBhAAAAFlhqdW1iAAAAR2p1bWRjMm1hABEAEIAAAKoAOJtxA3VybjpjMnBhOjg2NTY3MTZjLWU4ZjktNGY3OS1hODBlLTZlZjI2NDk5Y2Y4MwAAAAOTanVtYgAAAClqdW1kYzJhcwARABCAAACqADibcQNjMnBhLmFzc2VydGlvbnMAAAAAuGp1bWIAAABEanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5pbmdyZWRpZW50LnYzAAAAABhjMnNoqB5IIh0i9gO0/Jx81KU9FwAAAGxjYm9yo2lkYzpmb3JtYXRpaW1hZ2UvcG5namluc3RhbmNlSUR4LHhtcDppaWQ6ZTNhZjY1MjQtMDkxNC00OWRlLWJlZWEtYjgxM2FjMGZlYzI4bHJlbGF0aW9uc2hpcGhwYXJlbnRPZgAAAeJqdW1iAAAAQWp1bWRjYm9yABEAEIAAAKoAOJtxE2MycGEuYWN0aW9ucy52MgAAAAAYYzJzaCkECbG5T08NqmhwUXXGxRUAAAGZY2JvcqJnYWN0aW9uc4KiZmFjdGlvbmtjMnBhLm9wZW5lZGpwYXJhbWV0ZXJzoWtpbmdyZWRpZW50c4GiY3VybHgtc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5pbmdyZWRpZW50LnYzZGhhc2hYIA0yRgNeqy3VJgEABalgCaKpBpVuVGoGLtv9259EcCKMpGZhY3Rpb254HWNvbS5hbnRocm9waWMuY2xhdWRlLnByb3ZpZGVkanBhcmFtZXRlcnOheB9jb20uYW50aHJvcGljLm9yaWdpbi1jb25maWRlbmNlZ3Vua25vd25rZGVzY3JpcHRpb254ZkNsYXVkZSBwcm92aWRlZCB0aGlzIGZpbGUgYXQgdGhlIHJlcXVlc3Qgb2YgYSB1c2VyIGFuZCBtYXkgaGF2ZSBjcmVhdGVkIG9yIG1vZGlmaWVkIHRoZSBmaWxlIGNvbnRlbnRzLm1zb2Z0d2FyZUFnZW50oWRuYW1lZkNsYXVkZXJhbGxBY3Rpb25zSW5jbHVkZWT1AAAAyGp1bWIAAABAanVtZGNib3IAEQAQgAAAqgA4m3ETYzJwYS5oYXNoLmRhdGEAAAAAGGMyc2hW4oPlF+VKrN8bZUMxxseEAAAAgGNib3KlY2FsZ2ZzaGEyNTZjcGFkTQAAAAAAAAAAAAAAAABkaGFzaFggKUU1n+32MqCSOQ8W9inRkRLjTXcqxjDQVIYyvTf6vAxkbmFtZW5qdW1iZiBtYW5pZmVzdGpleGNsdXNpb25zgaJlc3RhcnQYIWZsZW5ndGgZFooAAAI+anVtYgAAACdqdW1kYzJjbAARABCAAACqADibcQNjMnBhLmNsYWltLnYyAAAAAg9jYm9ypWNhbGdmc2hhMjU2aXNpZ25hdHVyZXhNc2VsZiNqdW1iZj0vYzJwYS91cm46YzJwYTo4NjU2NzE2Yy1lOGY5LTRmNzktYTgwZS02ZWYyNjQ5OWNmODMvYzJwYS5zaWduYXR1cmVqaW5zdGFuY2VJRHgseG1wOmlpZDo5ZWNmOTI0Yi1hNzMwLTQ1NzMtODc2ZC1lZDc3NzkzOTY2YjByY3JlYXRlZF9hc3NlcnRpb25zg6JjdXJseC1zZWxmI2p1bWJmPWMycGEuYXNzZXJ0aW9ucy9jMnBhLmluZ3JlZGllbnQudjNkaGFzaFggDTJGA16rLdUmAQAFqWAJoqkGlW5UagYu2/3bn0RwIoyiY3VybHgqc2VsZiNqdW1iZj1jMnBhLmFzc2VydGlvbnMvYzJwYS5hY3Rpb25zLnYyZGhhc2hYIKZWqdsg8QOF1r7kEBDHJnr0RyZp0tkbE0ZkitnroP9BomN1cmx4KXNlbGYjanVtYmY9YzJwYS5hc3NlcnRpb25zL2MycGEuaGFzaC5kYXRhZGhhc2hYID1S++IcX0kaXu26QOGWySNhTHt19/8Aq1FvXtzFdpiLdGNsYWltX2dlbmVyYXRvcl9pbmZvo2RuYW1lb0FudGhyb3BpYyBGaWxlc2d2ZXJzaW9uZTEuMC4wa3NwZWNWZXJzaW9uZTIuNC4wAAAQOGp1bWIAAAAoanVtZGMyY3MAEQAQgAAAqgA4m3EDYzJwYS5zaWduYXR1cmUAAAAQCGNib3LShFkCEqIBJhghWQIKMIICBjCCAY2gAwIBAgIUQOWgCu7COdC+uIP6BkIFPWdVEwAwCgYIKoZIzj0EAwMwSTEXMBUGA1UEChMOQW50aHJvcGljLCBQQkMxLjAsBgNVBAMTJUFudGhyb3BpYyBDb250ZW50IENyZWRlbnRpYWxzIFJvb3QgQ0EwHhcNMjYwODA3MTg0MzU2WhcNMjgwODA2MTk0MzU2WjBEMRcwFQYDVQQKEw5BbnRocm9waWMsIFBCQzEpMCcGA1UEAxMgQW50aHJvcGljIENsYXVkZSBDb250ZW50IFNpZ25pbmcwWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAASYegpry1AYBRTVNL1CpTlbROnY3dey+UrsF9C3phYrATN3ZHf93Mo8RQN0KOUuOn19P4oWNFWe5n2/She9N7eTo1gwVjAOBgNVHQ8BAf8EBAMCB4AwFQYDVR0lBA4wDAYKKwYBBAGD6F4CATAMBgNVHRMBAf8EAjAAMB8GA1UdIwQYMBaAFM5R4gSBTmRbI/jjxM+aPpzB11zCMAoGCCqGSM49BAMDA2cAMGQCMDFzHRSeAXrSy1WOzkbhPZ6Km2wGTmZ/2gK18k8BQGXyqz88Rdrz6CTX9flAnYNVxgIwcF9c3fVhqmJKpi+UhasNUMko69cyX6STPfta3Q8EjyzDjzoyrol46FP6VFHhvUcJoWNwYWRZDZ4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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";
const LOGO_RODAPE = "/logo_itcl.png";

// Imagem do Governo / Ministério da Educação; se não abrir, mostra o texto.
function Assinatura() {
    const [erro, setErro] = useState(false);
    return erro
        ? <span className="med-t">República de Angola · Ministério da Educação</span>
        : <img src={ASSINATURA} alt="República de Angola · Ministério da Educação" height="44" onError={() => setErro(true)} />;
}

// Faixa institucional + direitos, usada em todos os rodapés.
function Institucional() {
    return (
        <div className="inst">
            <div className="med">
                <Assinatura />
            </div>
            <div className="escola">
                <img src={LOGO_RODAPE} alt="Logo ITCL" height="44" />
                <p>© 2026 Instituto Técnico Comercial de Luanda</p>
            </div>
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
                        <li className="cd" key={c[1]}>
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
    return <div className="fq">{itens.map(([p, r]) => <details className="fd" key={p}><summary>{p}</summary><p>{r}</p></details>)}</div>;
}

function Inscricoes({ dados, faq, ir }) {
    return (
        <>
            <div className="av"><strong>Candidaturas {dados.ano}</strong><span>{dados.estado}</span></div>
            <h3 className="sub">Como funciona</h3>
            <ol className="ps">{dados.passos.map(([t, d]) => <li className="pc" key={t}><strong>{t}</strong><p>{d}</p></li>)}</ol>
            <div className="duas">
                <CartaoInsc n={1} titulo="Requisitos"><ul className="ds2">{dados.requisitos.map((t) => <li key={t}>{t}</li>)}</ul></CartaoInsc>
                <CartaoInsc n={2} titulo="Documentos"><ul className="ds2">{dados.documentos.map((t) => <li key={t}>{t}</li>)}</ul></CartaoInsc>
                <CartaoInsc n={3} titulo="Prazos">{dados.prazos.map(([a, b]) => <div className="ln" key={a}><span>{a}</span><b>{b}</b></div>)}</CartaoInsc>
                <CartaoInsc n={4} titulo="Vagas e custos"><div className="ln"><span>Vagas</span><b>{dados.vagas}</b></div><p>{dados.emolumentos}</p></CartaoInsc>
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

// Comparador: dois cursos lado a lado (plano por classe e saídas). A negrito: só existe num dos cursos.
function Comparador({ cursos, planos, saidas, abrirPlano }) {
    const [a, setA] = useState(0);
    const [b, setB] = useState(Math.min(1, cursos.length - 1));
    const [ano, setAno] = useState(0);
    const seletor = (rotulo, valor, mudar) => (
        <label key={rotulo}>{rotulo}
            <select value={valor} onChange={(e) => mudar(Number(e.target.value))}>
                {cursos.map((c, k) => <option key={c[0]} value={k}>{c[0]}</option>)}
            </select>
        </label>
    );
    const igual = a === b;
    const lado = (i, outro, letra) => {
        const c = cursos[i];
        const plano = planos[i]?.[ano] || [];
        const doOutro = planos[outro]?.[ano] || [];
        return (
            <article className="cc cmp" key={"l" + i}>
                <div className="cv"><span className="n">Curso {letra}</span></div>
                <div className="bd">
                    <h3>{c[0]}</h3>
                    <p>{c[1]}</p>
                    <div className="tg">{c[2].map((t) => <span key={t}>{t}</span>)}</div>
                    <h4>Disciplinas · {ano + 10}ª classe</h4>
                    {plano.length ? (
                        <ul className="ds2">{plano.map((d) => {
                            const so = !igual && !doOutro.includes(d);
                            return <li key={d} className={so ? "dif" : ""}>{d}{so && <em className="so">Só neste curso</em>}</li>;
                        })}</ul>
                    ) : <p>Plano ainda não disponível.</p>}
                    <h4>Saídas profissionais</h4>
                    {saidas[i] ? <div className="tg">{saidas[i].map((t) => <span key={t}>{t}</span>)}</div> : <p>A confirmar.</p>}
                    <button type="button" className="mais" onClick={() => abrirPlano(c, i)}>Ver plano completo →</button>
                </div>
            </article>
        );
    };
    const comuns = !igual ? (planos[a]?.[ano] || []).filter((d) => (planos[b]?.[ano] || []).includes(d)) : [];
    const total = Math.max((planos[a]?.[ano] || []).length, (planos[b]?.[ano] || []).length, 1);
    const pct = Math.round((comuns.length / total) * 100);
    return (
        <>
            <div className="cmp-sel">
                {seletor("Curso A", a, setA)}
                {seletor("Curso B", b, setB)}
            </div>
            <div className="fl" role="group" aria-label="Escolher a classe">
                {["10ª classe", "11ª classe", "12ª classe"].map((t, k) => <button type="button" className="pill" key={t} aria-pressed={ano === k} onClick={() => setAno(k)}>{t}</button>)}
            </div>
            {igual ? <p className="nada">Escolhe dois cursos diferentes para os comparar.</p> : (
                <div className="resumo">
                    <div className="ckp"><span><strong>{comuns.length}</strong> {comuns.length === 1 ? "disciplina em comum" : "disciplinas em comum"} nesta classe</span><b>{pct}%</b></div>
                    <div className="bar" role="progressbar" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100"><i style={{ width: pct + "%" }} /></div>
                    <p className="nada">{comuns.length ? comuns.join(" · ") : "Estes dois cursos não têm disciplinas em comum nesta classe."}</p>
                </div>
            )}
            <div className="duas cmpr">{lado(a, b, "A")}{lado(b, a, "B")}</div>
        </>
    );
}

// Simulador: 5 perguntas rápidas e uma sugestão de curso (é só uma orientação).
function Simulador({ cursos, abrirPlano, ir }) {
    const [resp, setResp] = useState([]);
    const fim = resp.length >= PERGUNTAS.length;
    const q = PERGUNTAS[resp.length];
    const pontos = cursos.map((_, k) => resp.reduce((s, o, qi) => s + (PERGUNTAS[qi][1][o][1][k] || 0), 0));
    const ordem = pontos.map((p, k) => [p, k]).sort((x, y) => y[0] - x[0] || x[1] - y[1]);
    const max = Math.max(1, ...pontos);
    if (!fim) {
        return (
            <div className="sim">
                <div className="ckp"><span>Pergunta {resp.length + 1} de {PERGUNTAS.length}</span></div>
                <div className="bar" role="progressbar" aria-valuenow={resp.length} aria-valuemin="0" aria-valuemax={PERGUNTAS.length}><i style={{ width: (resp.length / PERGUNTAS.length) * 100 + "%" }} /></div>
                <h3>{q[0]}</h3>
                <div className="ops">
                    {q[1].map(([t], k) => <button type="button" className="op" key={t} onClick={() => setResp([...resp, k])}>{t}</button>)}
                </div>
                {resp.length > 0 && <button type="button" className="mais sec" onClick={() => setResp(resp.slice(0, -1))}>← Pergunta anterior</button>}
            </div>
        );
    }
    const [, topo] = ordem[0];
    const c = cursos[topo];
    const segundo = ordem[1] && ordem[1][0] > 0 ? ordem[1][1] : null;
    return (
        <div className="sim">
            <div className="av"><strong>Sugestão para ti</strong><span>com base nas tuas {PERGUNTAS.length} respostas</span></div>
            <div className="ct" style={{ marginTop: 14 }}>
                <small>O curso que mais combina contigo</small>
                <h3>{c[0]}</h3>
                <p>{c[1]}</p>
                <div className="tg">{c[2].map((t) => <span key={t}>{t}</span>)}</div>
                {segundo !== null && <p>Também podes gostar de <b>{cursos[segundo][0]}</b>.</p>}
                <div className="irm">
                    <button type="button" className="bt" onClick={() => abrirPlano(c, topo)}>Ver plano do curso</button>
                    <a className="bt o" href="#inscricoes" onClick={(e) => ir(e, "inscricoes")}>Como me inscrevo</a>
                </div>
            </div>
            <h3 className="sub">Afinidade com cada curso</h3>
            <div className="ps2">
                {ordem.map(([p, k]) => (
                    <div className="afin" key={cursos[k][0]}>
                        <span>{cursos[k][0]}</span>
                        <div className="bar"><i style={{ width: (p / max) * 100 + "%" }} /></div>
                    </div>
                ))}
            </div>
            <p className="nada">É só uma sugestão para te orientar. Fala com a secretaria antes de decidires.</p>
            <button type="button" className="bt o" onClick={() => setResp([])}>Refazer o questionário</button>
        </div>
    );
}

// Foto ampliada em carrossel: setas ← → (teclado, botões e deslizar no telemóvel), Esc fecha, legenda, contador e miniaturas.
function Lightbox({ lista, i, mudar, fechar }) {
    const ref = useRef(null);
    const toque = useRef(null);
    const n = lista.length;
    useEffect(() => {
        const d = ref.current;
        if (!d.open) d.showModal();
    }, []);
    useEffect(() => {
        const tecla = (e) => {
            if (n < 2) return;
            if (e.key === "ArrowRight") { e.preventDefault(); mudar((i + 1) % n); }
            if (e.key === "ArrowLeft") { e.preventDefault(); mudar((i - 1 + n) % n); }
        };
        window.addEventListener("keydown", tecla);
        return () => window.removeEventListener("keydown", tecla);
    }, [i, n, mudar]);
    const g = lista[i];
    if (!g) return null;
    return (
        <dialog ref={ref} className="jn lb" aria-label={g[0]} onClose={fechar} onClick={(e) => e.target === ref.current && ref.current.close()}>
            <div className="jc">
                <button type="button" className="ar x" aria-label="Fechar" onClick={() => ref.current.close()}>✕</button>
                <h2>{g[0]}</h2>
                <div className="lbf" onTouchStart={(e) => { toque.current = e.touches[0].clientX; }} onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - (toque.current ?? 0); toque.current = null; if (n > 1 && Math.abs(d) > 50) mudar(d < 0 ? (i + 1) % n : (i - 1 + n) % n); }}>
                    <Mosaico src={g[2]} nome={g[0]} />
                    {n > 1 && <button type="button" className="ar p" aria-label="Foto anterior" onClick={() => mudar((i - 1 + n) % n)}><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg></button>}
                    {n > 1 && <button type="button" className="ar s" aria-label="Foto seguinte" onClick={() => mudar((i + 1) % n)}><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg></button>}
                </div>
                <div className="lbi"><span>{g[1]}</span><b aria-live="polite">{i + 1} / {n}</b></div>
                {n > 1 && (
                    <div className="lbt">
                        {lista.map((t, k) => (
                            <button type="button" key={t[0]} className={k === i ? "on" : ""} aria-label={"Ver foto " + (k + 1)} aria-current={k === i} onClick={() => mudar(k)}>
                                <Mosaico src={t[2]} nome={t[0]} />
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </dialog>
    );
}

function Galeria({ itens, abrir }) {
    const cats = ["Todas", ...new Set(itens.map((g) => g[1]))];
    const [f, setF] = useState("Todas");
    const lista = itens.filter((g) => f === "Todas" || g[1] === f);
    return (
        <>
            <div className="fl" role="group" aria-label="Filtrar fotos">
                {cats.map((t) => <button type="button" className="pill" key={t} aria-pressed={f === t} onClick={() => setF(t)}>{t}</button>)}
            </div>
            <div className="gl">
                {lista.map((g, k) => (
                    <button type="button" key={g[0]} onClick={() => abrir(lista, k)}>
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

// Banner da página do Instituto: foto do diretor como fundo e o "Sobre" por cima.
function BannerInstituto({ diretor, sobre, ir }) {
    const [erro, setErro] = useState(false);
    return (
        <header className="pgh dh">
            {diretor[3] && !erro && <img className="dh-img" src={diretor[3]} alt="" onError={() => setErro(true)} />}
            <div className="dh-ov" aria-hidden="true" />
            <div className="w">
                <div className="dh-tx">
                    <small>Sobre o ITCL</small>
                    <h1>{sobre.texto}</h1>
                    <p className="as"><a className="bt" href="#cursos" onClick={(e) => ir(e, "cursos")}>Conhecer os cursos</a></p>
                </div>
            </div>
        </header>
    );
}

// Cartão com a mensagem do diretor (fica na secção da Direção).
function MensagemDiretor({ diretor, mensagem }) {
    return (
        <article className="md">
            <figure>
                <div className="pic"><Foto src={diretor[3]} nome={diretor[0]} /></div>
            </figure>
            <div className="tx2">
                <h2>Mensagem do diretor</h2>
                <p className="sd">{mensagem.saudacao}</p>
                {mensagem.paragrafos.map((t) => <p key={t}>{t}</p>)}
                <ul>{mensagem.prioridades.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}</ul>
                <p className="as">{mensagem.despedida}<br /><strong>{diretor[0]}</strong></p>
            </div>
        </article>
    );
}


const num = (k) => String(k + 1).padStart(2, "0");

// A — Editorial: frase em destaque, lista numerada e três cartões.
// Lista que revela um item de cada vez, conforme a página é rolada.
function UmAUm({ Tag, itens, render, titulo }) {
    const ref = useRef(null);
    const [n, setN] = useState(0);
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(itens.length); return; }
        const PASSO = 60; // píxeis de scroll entre um item e o seguinte
        const ver = () => {
            if (!ref.current) return;
            const vh = window.innerHeight;
            const andado = vh * 0.88 - ref.current.getBoundingClientRect().top;
            const noFim = window.scrollY + vh >= document.documentElement.scrollHeight - 4;
            const novo = noFim ? itens.length : Math.max(0, Math.min(itens.length, Math.floor(andado / PASSO) + 1));
            setN((antes) => Math.max(antes, novo)); // o que já apareceu fica visível
        };
        const espera = setTimeout(ver, 950); // depois da animação de entrada da página
        window.addEventListener("scroll", ver, { passive: true });
        window.addEventListener("resize", ver);
        return () => {
            clearTimeout(espera);
            window.removeEventListener("scroll", ver);
            window.removeEventListener("resize", ver);
        };
    }, [itens.length]);
    return <>{titulo}<Tag className="uu" ref={ref}>{itens.map((t, k) => <li className={k < n ? "visto" : ""} key={t}>{render(t, k)}</li>)}</Tag></>;
}

function Sobre({ dados, identidade }) {
    return (
        <div className="sa">
            <p className="frase">{dados.texto}</p>
            <UmAUm Tag="ol" itens={dados.pontos} titulo={<h3 className="sub">O que oferecemos</h3>} render={(t, k) => <><em>{num(k)}</em>{t}</>} />
            <h3 className="sub">O que nos orienta</h3>
            <div className="id">{identidade.map(([t, d]) => <div className="ct" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
        </div>
    );
}

// Onda do topo das páginas: formas por onde passa (a primeira repete no fim, para não haver saltos).
const ONDA_FRENTE = [
    "M0,0H1440V70C1240,10 1040,40 820,120C560,215 260,300 0,190Z",
    "M0,0H1440V120C1240,70 1060,10 820,70C560,140 280,230 0,240Z",
    "M0,0H1440V50C1260,90 1030,110 820,170C540,250 240,210 0,150Z",
];
const ONDA = [
    "M0,0H1440V110C1220,60 1000,90 780,170C520,260 240,250 0,230Z",
    "M0,0H1440V60C1250,100 1040,150 800,190C520,230 250,320 0,180Z",
    "M0,0H1440V140C1200,40 980,40 760,120C500,210 260,260 0,270Z",
];

// Passa suavemente de uma forma para a seguinte. Quem pediu "reduzir movimento" vê a onda parada.
function Onda({ d, dur, opacity }) {
    const ref = useRef(null);
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const NUM = /-?\d+(\.\d+)?/g;
        const formas = d.map((f) => f.match(NUM).map(Number));
        let pedido;
        const desenhar = (t) => {
            const p = ((t / 1000 / dur) % 1) * formas.length;
            const a = Math.floor(p), b = (a + 1) % formas.length;
            const m = (1 - Math.cos(Math.PI * (p - a))) / 2; // início e fim suaves
            let k = 0;
            ref.current?.setAttribute("d", d[0].replace(NUM, () => {
                const v = formas[a][k] + (formas[b][k] - formas[a][k]) * m;
                k += 1;
                return v.toFixed(1);
            }));
            pedido = requestAnimationFrame(desenhar);
        };
        pedido = requestAnimationFrame(desenhar);
        return () => cancelAnimationFrame(pedido);
    }, [d, dur]);
    return <path ref={ref} d={d[0]} fill="url(#onda)" opacity={opacity} />;
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;500;600;800&display=swap');
html{scroll-behavior:smooth;scroll-padding-top:calc(env(safe-area-inset-top,0px) + 70px)}
.itcl,.itcl *{box-sizing:border-box}
.itcl{--y:#FFDE00;--r:#D9232E;--k:#141414;--bg:#f0f0ee;--fg:#141414;--mut:#6a6a66;--card:#ffffff;--ln:#dcdcd7;--rad:20px;--hf:Manrope,system-ui,sans-serif;--hw:800;--hl:-.05em;
background:var(--bg);color:var(--fg);font:16px/1.6 Manrope,system-ui,sans-serif;min-height:100vh;padding-top:env(safe-area-inset-top,0px)}
.itcl .w{max-width:1520px;margin:0 auto;padding:0 clamp(18px,3.5vw,56px)}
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
.itcl .st i.si{display:grid;place-items:center;width:34px;height:34px;margin-bottom:10px;color:var(--r);border:1px solid var(--ln);font-style:normal}
.itcl .st i.si svg{width:18px;height:18px}
.itcl section{padding:80px 0;border-top:1px solid var(--ln)}
.itcl .pgh+section{border-top:0;padding-top:52px}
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
/* rodapé: cinza quase branco, igual em todas as páginas (incluindo Contactos) */
.itcl footer{margin-top:auto;background:#f7f7f5;border-top:1px solid var(--ln);padding:18px 0;color:var(--mut);font-size:14px}
.itcl footer .g{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:20px}
/* título da secção Contactos */
.itcl #contactos h2{color:var(--fg);font-size:clamp(2rem,6vw,4rem);margin-bottom:28px}
.itcl #contactos h2 span{background:linear-gradient(90deg,#e3a800,#ee6a1f,#D9232E);-webkit-background-clip:text;background-clip:text;color:transparent}
.itcl .sb{display:grid;grid-template-columns:1.2fr 1fr;gap:28px;align-items:start}
.itcl .sb .tx{color:var(--fg);font-size:1.15rem;max-width:560px;margin:0 0 22px}
.itcl .sb ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.itcl .sb li{display:flex;gap:12px;color:var(--fg)}
.itcl .sb li::before{content:"";flex:none;width:7px;height:7px;margin-top:10px;border-radius:50%;background:var(--r)}
.itcl .ct{background:#fff;border:1px solid var(--ln);border-radius:var(--rad);padding:28px;display:grid;gap:18px}
.itcl .ct h3{font-size:1.6rem}
.itcl .ct div{color:var(--fg)}
.itcl .ct small{color:var(--mut);letter-spacing:.08em}
@media(max-width:780px){.itcl .sb{grid-template-columns:1fr}.itcl .st div{padding:14px}.itcl .st i.si{width:28px;height:28px;margin-bottom:6px}.itcl .st i.si svg{width:15px;height:15px}}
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
.itcl .c.ca{padding:24px}
.itcl .ca h3{margin:10px 0}
.itcl .inst p{margin:0}
.itcl .inst{display:flex;flex-wrap:wrap;gap:12px 28px;align-items:center;justify-content:center;color:var(--mut);font-size:13px}
.itcl .med{max-width:100%}
.itcl .med-t{display:block;padding:4px 6px;font-weight:600;font-size:13px;color:var(--fg)}
.itcl .med img{display:block;height:44px;width:auto;max-width:100%}
.itcl .escola{display:flex;align-items:center;gap:12px;text-align:left}
.itcl .escola img{display:block;flex:none;height:44px;width:auto;object-fit:contain}
@media(max-width:780px){.itcl .inst{flex-direction:column;text-align:center}}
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
.itcl .lk{font-size:13px;font-weight:600}
.itcl .c .lk{display:inline-block;margin-top:16px}
@media(max-width:780px){.itcl .cm li{grid-template-columns:64px 1fr}.itcl .rt{grid-column:2;display:flex;gap:12px;align-items:center;justify-items:start}}
.itcl .pgh{position:relative;overflow:hidden;padding:190px 0 96px;border-bottom:1px solid var(--ln)}
.itcl .pgh::before{content:"";position:absolute;inset:auto -10% -40% 30%;height:90%;background:radial-gradient(40% 50% at 50% 50%,rgba(255,222,0,.30),transparent),radial-gradient(40% 50% at 80% 60%,rgba(217,35,46,.16),transparent);filter:blur(30px);pointer-events:none}
.itcl .wv{position:absolute;left:0;top:0;width:100%;height:220px;pointer-events:none}
.itcl .pgh .w{position:relative;display:grid;grid-template-columns:1.15fr .85fr;gap:40px;align-items:center}
.itcl .pgh h1{max-width:640px;font-size:clamp(2.4rem,6vw,5rem);font-weight:300;letter-spacing:-.06em}
.itcl .pgh h1 em{font-style:normal;font-weight:800;background:linear-gradient(90deg,#e3a800,#ee6a1f,var(--r));-webkit-background-clip:text;background-clip:text;color:transparent}
.itcl .pgh p{max-width:480px;color:var(--mut);font-size:1.1rem;margin:18px 0 22px}
.itcl .pgh .bt{margin:0 10px 8px 0}
.itcl .bl{position:relative;justify-self:center;width:min(100%,260px);aspect-ratio:1/1;display:grid;place-items:center;align-content:center;text-align:center;background:var(--k);color:#f0f0ee;border-radius:58% 42% 55% 45%/50% 56% 44% 50%;overflow:hidden}
.itcl .bl::before{content:"";position:absolute;inset:-20%;background:radial-gradient(35% 35% at 25% 25%,rgba(255,222,0,.45),transparent),radial-gradient(35% 35% at 80% 80%,rgba(217,35,46,.5),transparent)}
.itcl .bl b,.itcl .bl span{position:relative}
.itcl .bl b{display:block;font:var(--hw) clamp(4.5rem,11vw,8rem)/1 var(--hf);letter-spacing:var(--hl);background:linear-gradient(90deg,#FFDE00,#ee6a1f,#ff4b57);-webkit-background-clip:text;background-clip:text;color:transparent}
.itcl .bl span{font-size:12px;color:#cfcfca;letter-spacing:.08em}
@media(max-width:780px){.itcl .pgh+section{padding-top:38px}.itcl .pgh{padding:130px 0 60px}.itcl .pgh .w{grid-template-columns:1fr}.itcl .bl{width:min(52%,190px);justify-self:start}.itcl .wv{height:140px}}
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
.itcl .hero{overflow:hidden;padding:76px 0 92px;touch-action:none;overscroll-behavior:none}
.itcl .hero .eb{margin-bottom:min(22px,2vh)}
.itcl .hero h1{font-size:clamp(1.8rem,min(8vw,10.5vh),6.6rem)}
.itcl .hero p{font-size:clamp(.9rem,2.2vh,1.1rem);margin:min(24px,2.2vh) auto min(30px,2.8vh)}
.itcl .hero .st{margin-top:min(60px,4.5vh)}
.itcl .hero .st div{padding:min(20px,1.8vh) 24px}
.itcl .hero .st b{font-size:clamp(1.2rem,min(3.5vw,4.5vh),2.4rem)}
@media(max-width:560px){.itcl .hero .st div{padding:min(14px,1.6vh) 10px}.itcl .hero .st span{display:block;line-height:1.3}}
@media(max-height:600px){.itcl .hero .st{display:none}.itcl .hero{padding:70px 0 74px}.itcl .go b{width:28px;height:28px;margin-top:4px}}
@media(max-height:430px){.itcl .hero p,.itcl .hero .eb{display:none}.itcl .hero h1{margin-bottom:18px}}
.itcl .mais{position:relative;overflow:hidden;display:inline-block;margin-top:16px;padding:8px 20px;border:0;border-radius:99px;background:linear-gradient(90deg,#FFDE00 0%,#ee6a1f 55%,#D9232E 100%);color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.28);font:600 13px Manrope,system-ui,sans-serif;cursor:pointer;transition:translate .25s,box-shadow .25s}
.itcl .mais:hover{translate:0 -2px;box-shadow:0 8px 18px rgba(217,35,46,.35)}
.itcl .mais::after{content:"";position:absolute;top:0;left:-70%;width:45%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent);transform:skewX(-20deg);pointer-events:none}
.itcl .mais:hover::after{animation:ccBrilho 1s ease .15s both}
.itcl .mais.sec{background:none;color:var(--fg);text-shadow:none;border:1px solid #bdbdb7}
.itcl .mais.sec:hover{background:linear-gradient(90deg,#FFDE00 0%,#ee6a1f 55%,#D9232E 100%);color:#fff;border-color:transparent}
.itcl .cp .mais{align-self:flex-start}
.itcl .jn{position:fixed;inset:0;margin:auto;height:fit-content;overflow-y:auto;width:min(620px,calc(100% - 28px));max-height:86vh;padding:0;border:0;border-radius:var(--rad);background:var(--card);color:var(--fg)}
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
/* Banner do diretor: foto de fundo, mensagem legível por cima */
.itcl .pgh.dh{display:flex;align-items:flex-end;min-height:min(92vh,760px);padding:150px 0 70px;background:var(--k);color:#fff;border-bottom:0}
.itcl .pgh.dh::before{display:none}
.itcl .dh-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 20%}
.itcl .dh-ov{position:absolute;inset:0;background:linear-gradient(0deg,rgba(20,20,20,.45),rgba(20,20,20,.1) 55%,rgba(20,20,20,.25))}
.itcl .pgh.dh .w{display:block;width:100%}
.itcl .dh-tx{max-width:700px;padding:30px 34px;background:rgba(20,20,20,.62);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.14)}
.itcl .dh-tx small{display:inline-block;margin-bottom:14px;padding:6px 14px;border-radius:99px;background:var(--grad,linear-gradient(90deg,#FFDE00,#ee6a1f,#D9232E));color:#fff;font-weight:600;font-size:12px;letter-spacing:.1em;text-transform:uppercase;text-shadow:0 1px 2px rgba(0,0,0,.3)}
.itcl .pgh.dh h1{max-width:none;margin:0 0 16px;color:#fff;font-size:clamp(1.3rem,2.6vw,2rem);font-weight:600;letter-spacing:-.03em;line-height:1.3}
.itcl .pgh.dh p{max-width:58ch;margin:0 0 12px;color:rgba(255,255,255,.88);font-size:1.02rem}
.itcl .dh-tx ul{list-style:none;margin:20px 0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.itcl .dh-tx li{border-top:3px solid var(--y);padding-top:10px}
.itcl .dh-tx li strong,.itcl .dh-tx li span{display:block}
.itcl .dh-tx li span{font-size:.88rem;color:rgba(255,255,255,.75);line-height:1.45}
.itcl .pgh.dh p.as{margin:22px 0 0}
@media(max-width:860px){.itcl .pgh.dh{min-height:0;padding:120px 0 48px}.itcl .dh-tx{padding:22px 20px}.itcl .dh-tx ul{grid-template-columns:1fr}}
.itcl .md{display:grid;grid-template-columns:300px 1fr;gap:44px;align-items:start;margin-bottom:72px;padding:36px;background:var(--card);border:1px solid var(--ln);border-radius:var(--rad)}
.itcl .md figure{margin:0}
.itcl .md .pic{margin:0 0 14px;background:var(--y);color:var(--k)}
.itcl .md h2{font-size:clamp(1.8rem,4vw,2.8rem);margin-bottom:20px}
.itcl .md p{margin:0 0 14px;max-width:62ch}
.itcl .md .sd{font-weight:800}
.itcl .md ul{list-style:none;margin:24px 0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.itcl .md li{border-top:3px solid var(--y);padding-top:10px}
.itcl .md li strong,.itcl .md li span{display:block}.itcl .md li span{font-size:.9rem;color:var(--mut);line-height:1.45}
.itcl .md .as{margin:0}
@media(max-width:860px){.itcl .md{grid-template-columns:1fr;gap:26px;padding:22px}.itcl .md figure{max-width:240px}.itcl .md ul{grid-template-columns:1fr}}
.itcl .irm{display:flex;flex-wrap:wrap;gap:10px}
.itcl .pgh .irm .bt{margin:0}
.itcl .id .ct{align-content:start}
.itcl .sa .frase{margin:0;font:300 clamp(1.5rem,3.4vw,2.5rem)/1.3 Manrope,system-ui,sans-serif;letter-spacing:-.03em;padding-left:24px;border-left:6px solid var(--y)}
.itcl .sa ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,1fr);column-gap:40px}
.itcl .sa li{display:flex;gap:18px;align-items:center;padding:18px 0;border-top:1px solid var(--ln);font-weight:600}
.itcl .sa li em{font:800 2rem/1 Manrope,system-ui,sans-serif;font-style:normal;color:var(--r)}
@media(max-width:860px){.itcl .sa ol{grid-template-columns:1fr}}
.itcl .sa .frase,.itcl .sa .ct p{text-align:justify;hyphens:auto}
.itcl .uu li{opacity:0;transform:translateY(28px);transition:opacity .55s ease,transform .55s ease}
.itcl .uu li.visto{opacity:1;transform:none}
.itcl .id{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
@media(max-width:860px){.itcl .duas,.itcl .duas.tres,.itcl .id{grid-template-columns:1fr}.itcl .gl{grid-template-columns:repeat(2,1fr)}}
@media(max-width:480px){.itcl .gl{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.itcl *{transition:none!important;animation:none!important}html{scroll-behavior:auto}}

/* ===== EXPERIÊNCIA: apagar este bloco volta ao visual anterior (excepto os cartões dos cursos) ===== */
.itcl{--rad:0px;--borda:#c4c4be}
.itcl .hero .st{border-radius:20px}.itcl .go b{border-radius:50%}
/* letras mais pequenas */
.itcl{font-size:15px}
.itcl .hero h1{font-size:clamp(1.7rem,min(6.4vw,9vh),5rem)}
.itcl .hero p{font-size:clamp(.88rem,2vh,1rem)}
.itcl .pgh h1{font-size:clamp(1.9rem,4.4vw,3.6rem)}
.itcl .pgh p{font-size:1rem}
.itcl .bl b{font-size:clamp(2.2rem,5vw,3.6rem)}
.itcl .sh h2{font-size:clamp(1.6rem,3.4vw,2.4rem)}
.itcl #contactos h2{font-size:clamp(1.6rem,4vw,2.6rem)}
.itcl .md h2{font-size:clamp(1.5rem,2.8vw,2rem)}
.itcl .sa .frase{font-size:clamp(1.2rem,2.2vw,1.7rem)}
.itcl .sub{font-size:1.3rem}
.itcl .c h3,.itcl .nc h3,.itcl .ct h3{font-size:1.1rem}
.itcl .cm h3{font-size:1.05rem}
.itcl .jc h2{font-size:1.5rem}
.itcl .m .y,.itcl .cm .d,.itcl .ps li::before{font-size:1.8rem}
.itcl .sa li em{font-size:1.5rem}
.itcl .pic{font-size:2rem}.itcl .dc i{font-size:2.2rem}
.itcl .c p,.itcl .nc p,.itcl .cm p,.itcl .hn p{font-size:.9rem}
.itcl .tx{font-size:1.02rem!important}
/* uma só borda suave em todos os cartões, no lugar das barras de cor */
.itcl .c,.itcl .dc,.itcl .nc,.itcl .ct,.itcl .cm li,.itcl .md,.itcl .fq details,.itcl .gl button{border:1px solid var(--borda)}
.itcl .c:hover,.itcl .dc:hover,.itcl .cm li:hover{border-color:var(--borda)}
.itcl .dc span{border-top:1px solid var(--borda)}
.itcl .m,.itcl .m.now,.itcl .ps li{border:1px solid var(--borda);background:var(--card);padding:14px}
.itcl .md li{border:1px solid var(--borda);padding:12px 14px}
.itcl .ev{border-left:1px solid var(--borda)}
.itcl .sa .frase{border-left:1px solid var(--borda)}
/* animação da capa: repete sempre que se volta a ela */
.itcl .hero::before,.itcl .hero::after{will-change:transform;animation:luz 11s ease-in-out infinite}
.itcl .hero::after{content:"";position:absolute;inset:25% -15% -15%;z-index:0;pointer-events:none;filter:blur(40px);background:radial-gradient(30% 40% at 22% 65%,rgba(217,35,46,.16),transparent),radial-gradient(32% 42% at 78% 55%,rgba(255,222,0,.30),transparent);animation:luz2 14s ease-in-out infinite}
.itcl .hero .w,.itcl .hero .go{z-index:1}
.itcl .hero:not(.off) .w>*{animation:entra .8s cubic-bezier(.2,.8,.2,1) both}
.itcl .hero:not(.off) .w>:nth-child(2){animation-delay:.12s}
.itcl .hero:not(.off) .w>:nth-child(3){animation-delay:.24s}
.itcl .hero:not(.off) .w>.bt{animation-delay:.36s}
.itcl .hero:not(.off) .w>.st{animation-delay:.5s}
.itcl .hero h1 em{background-image:linear-gradient(90deg,#e3a800,#ee6a1f,#D9232E,#ee6a1f,#e3a800);background-size:200% 100%;animation:brilho 6s linear infinite}
@keyframes entra{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:none}}
@keyframes luz{0%,100%{transform:translate(-8%,-3%) scale(1)}33%{transform:translate(9%,5%) scale(1.18)}66%{transform:translate(2%,14%) scale(1.06)}}
@keyframes luz2{0%,100%{transform:translate(10%,4%) scale(1.1)}33%{transform:translate(-4%,-14%) scale(1)}66%{transform:translate(-12%,2%) scale(1.2)}}
@keyframes brilho{to{background-position:-200% 0}}
@media(prefers-reduced-motion:reduce){.itcl *,.itcl *::before,.itcl *::after{animation:none!important;transition:none!important}}

/* ===== Comparar cursos e Que curso é para mim? ===== */
.itcl .nada{color:var(--mut);margin:0 0 16px}
.itcl button.bt{border:0;cursor:pointer;font:600 14px Manrope,system-ui,sans-serif}
.itcl .irm .bt{margin:0}
/* comparador */
.itcl .cmp-sel{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;margin-bottom:20px}
.itcl .cmp-sel label{display:grid;gap:5px;font-size:13px;font-weight:600}
.itcl .cmp-sel select{width:100%;font:16px Manrope,system-ui,sans-serif;padding:10px 12px;border:1px solid #bdbdb7;background:#fff;color:var(--fg)}
.itcl .duas.cmpr{margin-top:22px}
.itcl .ct h4{margin:6px 0 0}
.itcl .ds2 .dif{font-weight:800}
.itcl .ds2 .so{display:inline-block;margin-left:8px;padding:1px 9px;border-radius:99px;background:var(--y);color:var(--k);font:600 11px Manrope,system-ui,sans-serif;font-style:normal;vertical-align:middle}
.itcl .cc.cmp .cv{aspect-ratio:16/5}
.itcl .cc.cmp .bd h4{margin:10px 0 0;font-size:.95rem}
.itcl .cc.cmp .tg{margin:0}
.itcl .cc .mais{align-self:flex-start;margin-top:auto}
.itcl .cc.cmp .mais{margin-top:14px}
.itcl .resumo{margin-bottom:6px}
.itcl .resumo .ckp{font-size:14px;color:var(--fg)}
.itcl .resumo .bar{margin-bottom:10px}
@media(max-width:560px){.itcl .cmp-sel{grid-template-columns:1fr}}
/* simulador */
.itcl .sim{max-width:760px}
.itcl .sim>h3{font-size:1.4rem;margin:20px 0 0;line-height:1.15}
.itcl .ops{display:grid;gap:10px;margin:22px 0}
.itcl .op{display:block;width:100%;text-align:left;font:600 15px Manrope,system-ui,sans-serif;padding:14px 18px;border:1px solid var(--borda);background:var(--card);color:var(--fg);cursor:pointer;transition:background .25s,border-color .25s}
.itcl .op:hover,.itcl .op:focus-visible{background:var(--y);border-color:var(--y);color:var(--k)}
.itcl .bar{height:6px;background:#e6e6e2}
.itcl .bar i{display:block;height:100%;background:var(--y);transition:width .4s}
.itcl .ckp{display:flex;justify-content:space-between;font-size:13px;color:var(--mut);margin-bottom:6px}
.itcl .ps2{display:grid;gap:12px;margin-bottom:22px}
.itcl .afin{display:grid;grid-template-columns:minmax(120px,1fr) 2fr;gap:12px;align-items:center;font-size:14px}
.itcl .sim .irm{margin-top:4px}

/* ===== Galeria: carrossel ===== */
/* lightbox da galeria */
.itcl .lb{width:min(980px,calc(100% - 28px));background:#141414;color:#f0f0ee}
.itcl .lb .jc h2,.itcl .lb h2{color:#fff;font-size:1.2rem}
.itcl .lbf{position:relative;display:grid;place-items:center;background:#000}
.itcl .lbf img{max-height:58vh;width:100%;object-fit:contain;margin:0;aspect-ratio:auto}
.itcl .lbf .vz{padding:90px 0;color:#bbb}
.itcl .lbf .ar{position:absolute;top:50%;translate:0 -50%;margin:0}
.itcl .lbf .ar.p{left:12px}.itcl .lbf .ar.s{right:12px}
.itcl .lbi{display:flex;justify-content:space-between;gap:12px;margin-top:14px;font-size:14px}
.itcl .lbi span{color:#bbb}
.itcl .lbt{display:flex;gap:8px;margin-top:14px;overflow-x:auto;padding-bottom:4px}
.itcl .lbt button{flex:none;width:72px;height:52px;padding:0;border:2px solid transparent;background:#333;cursor:pointer;opacity:.55;transition:opacity .25s,border-color .25s}
.itcl .lbt button:hover,.itcl .lbt button.on{opacity:1}
.itcl .lbt button.on{border-color:var(--y)}
.itcl .lbt img{width:100%;height:100%;object-fit:cover;margin:0;display:block;aspect-ratio:auto}
.itcl .lbt .vz{font-size:0}
.itcl .lbf{touch-action:pan-y}

/* ===== Animação dinâmica: blocos em cascata com zoom e botões que levantam ===== */
.itcl .rv{opacity:0}
.itcl .rv-in{animation:ra-zoom .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i,0) * 90ms)}
@keyframes ra-zoom{from{opacity:0;scale:.9;translate:0 22px}to{opacity:1;scale:1;translate:none}}
.itcl .bt{transition:translate .25s,box-shadow .25s,background .25s}
.itcl .bt:hover{translate:0 -3px;box-shadow:0 10px 22px rgba(0,0,0,.18)}
@media(prefers-reduced-motion:reduce){.itcl .rv{opacity:1}}

/* ===== Botões: cantos redondos; cor só ao passar o rato ===== */
.itcl .bt,.itcl .pill,.itcl .op{border-radius:99px!important}

.itcl .bt{background:#fff;color:var(--fg);border:1px solid #bdbdb7;box-shadow:none}
.itcl .bt:hover{background:linear-gradient(90deg,#FFDE00 0%,#ee6a1f 55%,#D9232E 100%);color:#fff;border-color:transparent;box-shadow:0 10px 22px rgba(217,35,46,.35)}

/* ===== Cartões com capa escura (cursos e inscrições) ===== */
.itcl .cc{display:flex;flex-direction:column;overflow:hidden;background:#fff;border:1px solid var(--borda);border-radius:12px 38px 12px 12px;transition:transform .4s,box-shadow .4s}
.itcl .cc:hover{transform:translateY(-4px);box-shadow:0 14px 40px rgba(0,0,0,.1)}
.itcl .cc .cv{position:relative;aspect-ratio:16/9;background:var(--k);overflow:hidden}
.itcl .cc.ci .cv{aspect-ratio:16/6}
.itcl .cc .cv::before{content:"";position:absolute;inset:-30%;background:radial-gradient(38% 42% at 24% 30%,rgba(255,222,0,.5),transparent),radial-gradient(38% 42% at 88% 92%,rgba(217,35,46,.55),transparent);will-change:transform;animation:ccResp 7s ease-in-out infinite;animation-play-state:paused}
.itcl .cc:hover .cv::before{animation-play-state:running}
@keyframes ccResp{0%,100%{transform:translate(-6%,-4%) scale(1)}33%{transform:translate(10%,6%) scale(1.22)}66%{transform:translate(2%,14%) scale(1.08)}}
.itcl .cc .cv .n{transition:letter-spacing .4s}
.itcl .cc:hover .cv .n{letter-spacing:.2em}
.itcl .cc .cv .n{position:absolute;left:20px;top:16px;z-index:1;color:#f0f0ee;font-weight:600;font-size:13px;letter-spacing:.08em;text-shadow:0 1px 8px rgba(0,0,0,.5)}
.itcl .cc .bd{display:flex;flex-direction:column;flex:1;gap:10px;padding:20px 22px 22px}
.itcl .cc h3{margin:0;font-size:1.15rem}
.itcl .cc p{margin:0;color:var(--mut);font-size:.92rem}
.itcl .cc .vp{position:relative;overflow:hidden;align-self:flex-start;margin-top:auto;padding:7px 18px;border:0;border-radius:99px;background:linear-gradient(90deg,#FFDE00 0%,#ee6a1f 55%,#D9232E 100%);color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.28);font:600 13px Manrope,system-ui,sans-serif;cursor:pointer;transition:translate .25s,box-shadow .25s}
.itcl .cc .vp:hover{translate:0 -2px;box-shadow:0 8px 18px rgba(217,35,46,.35)}
.itcl .cc .vp::after{content:"";position:absolute;top:0;left:-70%;width:45%;height:100%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent);transform:skewX(-20deg);pointer-events:none}
.itcl .cc:hover .vp::after{animation:ccBrilho 1s ease .15s both}
@keyframes ccBrilho{to{left:130%}}

/* ===== Cartões: borda de luz que percorre o contorno ao passar o rato ===== */
@property --a{syntax:"<angle>";initial-value:0deg;inherits:false}
.itcl .ct:not(.fm),.itcl .ps li.pc,.itcl .cd,.itcl .fd,.itcl .nc,.itcl .c{position:relative}
.itcl .ct:not(.fm)::after,.itcl .ps li.pc::after,.itcl .cd::after,.itcl .fd::after,.itcl .nc::after,.itcl .c::after{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;border-radius:inherit!important;padding:2px;background:conic-gradient(from var(--a),transparent 0 52%,#FFDE00 72%,#ee6a1f 86%,#D9232E 100%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);opacity:0;transition:opacity .4s}
.itcl .ct:not(.fm):hover::after,.itcl .ps li.pc:hover::after,.itcl .cd:hover::after,.itcl .fd:hover::after,.itcl .nc:hover::after,.itcl .c:hover::after{opacity:1;animation:ccGiro 2.4s linear infinite}
@keyframes ccGiro{to{--a:360deg}}
.itcl .ct:not(.fm):hover,.itcl .ps li.pc:hover,.itcl .cm .cd:hover,.itcl .fq .fd:hover,.itcl .nc:hover,.itcl .c:hover{border-color:transparent}
.itcl .ps li::before{width:fit-content;transform-origin:left center;transition:transform .45s cubic-bezier(.2,.8,.2,1)}
.itcl .ps li.pc:hover::before{background:linear-gradient(90deg,#FFDE00,#ee6a1f,#D9232E);-webkit-background-clip:text;background-clip:text;color:transparent;transform:scale(1.14)}
.itcl .cm .cd:hover .d{color:var(--r)}
.itcl .nc img{transition:transform .8s cubic-bezier(.2,.8,.2,1)}
.itcl .nc:hover img{transform:scale(1.1) translate(-1.5%,-1.5%)}
/* passos "Como funciona": mesmo formato dos cartões, sem a capa */
.itcl .ps li.pc{border-radius:12px 38px 12px 12px;padding:18px 20px 20px;transition:transform .4s,box-shadow .4s}
.itcl .ps li.pc:hover{transform:translateY(-4px);box-shadow:0 14px 40px rgba(0,0,0,.1)}
/* mesmo formato em todos os cartões sem imagem (os de fotos ficam como estão) */
.itcl .ct,.itcl .c,.itcl .av,.itcl .nc{border-radius:12px 38px 12px 12px}
.itcl .cm .cd,.itcl .fq .fd{border-radius:12px 28px 12px 12px}
.itcl .ct:not(.fm),.itcl .c,.itcl .cd{transition:transform .4s,box-shadow .4s}
.itcl .ct:not(.fm):hover,.itcl .cd:hover{transform:translateY(-4px);box-shadow:0 14px 40px rgba(0,0,0,.1)}

.itcl .pill{background:#fff;color:var(--fg);border:1px solid #bdbdb7}
.itcl .pill:hover{background:linear-gradient(90deg,#FFDE00 0%,#ee6a1f 55%,#D9232E 100%);color:#fff;border-color:transparent}
.itcl .pill[aria-pressed="true"],.itcl .pill[aria-pressed="true"]:hover{background:var(--y);color:var(--k);border-color:var(--y)}

.itcl .op{background:#fff;color:var(--fg);border:1px solid #bdbdb7}
.itcl .op:hover,.itcl .op:focus-visible{background:linear-gradient(90deg,#FFDE00 0%,#ee6a1f 55%,#D9232E 100%);color:#fff;border-color:transparent}

/* ===== Acabamento: apagar este bloco desfaz estes ajustes ===== */
.itcl{--rad:14px;--grad:linear-gradient(90deg,#b8500a,#D9232E)}

/* cantos coerentes */
.itcl input,.itcl select,.itcl textarea,.itcl .lbt button{border-radius:10px}
.itcl .m,.itcl .ps li,.itcl .md li,.itcl .sm,.itcl .lbf{border-radius:14px}
.itcl .nv nav .sm a{border-radius:8px}
.itcl .bar,.itcl .bar i{border-radius:99px}
.itcl .sa .frase{border-left:5px solid var(--y)}

/* texto branco legível sobre o gradiente */
.itcl .mais,.itcl .cc .vp{background:var(--grad);text-shadow:none}
.itcl .bt:hover,.itcl .pill:hover,.itcl .op:hover,.itcl .op:focus-visible,.itcl .mais.sec:hover{background:var(--grad);color:#fff;border-color:transparent}

/* foco visível para quem usa o teclado */
.itcl :is(a,button,input,select,textarea,summary,[tabindex]):focus-visible{outline:3px solid var(--k);outline-offset:2px}
.itcl .lb :focus-visible{outline-color:var(--y)}

/* menos espaço vazio no telemóvel */
@media(max-width:780px){.itcl section{padding:52px 0}}

/* ===== Comparar cursos ===== */
/* retira a linha amarela */
.itcl .resumo .bar{display:none}

/* cantos redondos nos filtros */
.itcl .cmp-sel select:not(#_){border-radius:99px!important;padding:10px 18px;cursor:pointer}


/* ===== Inscrições: cartões brancos com risca no topo ===== */
.itcl #inscricoes .duas{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;align-items:stretch}
.itcl #inscricoes .cc.ci{border-radius:14px;border-top:4px solid #141414}
.itcl #inscricoes .cc.ci:nth-child(3){border-top-color:#D9232E}
.itcl #inscricoes .cc.ci .cv{display:none}
.itcl #inscricoes .cc.ci .ln{flex-wrap:wrap;gap:4px 12px}
@media(max-width:900px){.itcl #inscricoes .duas{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:600px){.itcl #inscricoes .duas{grid-template-columns:1fr}}
.itcl #inscricoes .av{background:#141414;color:#fff;border-color:#141414}
.itcl #inscricoes .av strong{color:#FFDE00}

/* ===== Comparação: select sem borda ===== */
.itcl .cmp-sel select:not(#_){appearance:none;-webkit-appearance:none;border:0!important;border-radius:99px!important;padding:14px 46px 14px 20px;cursor:pointer;color:var(--fg);box-shadow:0 4px 16px rgba(0,0,0,.07);background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%23141414' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M1 1.5l5 5 5-5'/%3E%3C/svg%3E") no-repeat right 20px center}
.itcl .cmp-sel select:not(#_):hover{box-shadow:0 6px 22px rgba(0,0,0,.12)}
.itcl .cmp-sel select:not(#_):focus-visible{outline:2px solid var(--mut)}
.itcl #comparar .pill:not(#_){border:0!important;box-shadow:0 2px 10px rgba(0,0,0,.07)}

/* ===== Galeria simples ===== */
.itcl .gl button:not(#_){border:0;background:none;border-radius:0!important;overflow:visible;transform:none;box-shadow:none}
.itcl .gl button img,.itcl .gl button .vz{border-radius:12px!important}
.itcl .gl button b{padding:8px 2px 0;font-weight:600;color:var(--mut)}

/* janela da foto: clara, sem miniaturas */
.itcl dialog.lb{box-sizing:border-box;width:min(820px,calc(100vw - 28px));max-width:none;background:#fff;color:var(--fg);border:0;overflow-x:hidden}
.itcl .lb h2{color:var(--fg)!important;font-size:1rem!important;padding-right:52px;margin-top:0}
.itcl .lb .lbf{background:#f0f0ee}
.itcl .lb .lbf .vz{color:var(--mut)}
.itcl .lb .lbi span{color:var(--mut)}
.itcl .lb .lbt{display:none}
.itcl .lb :focus-visible{outline-color:var(--k)}

/* janela da foto: 50% da largura e mais alta */
.itcl dialog.lb{width:50vw}
.itcl .lb .lbf{height:60vh}
.itcl .lb .lbf img{height:100%;max-height:none;min-height:0}
.itcl .lb .lbf > *:first-child{min-height:0;max-height:100%}
@media(max-width:860px){.itcl dialog.lb{width:calc(100vw - 28px)}.itcl .lb .lbf{height:50vh}}

/* ilustração de cada curso */
.itcl .cc .cv .ilu{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}

/* ===== Janela da foto: imagem a 100%, setas em ícone ===== */
.itcl .lb .jc{padding:0}
.itcl .lb .lbf{height:70vh;border-radius:0!important;background:#141414}
.itcl .lb .lbf img{position:absolute;inset:0;width:100%;height:100%;max-height:none;object-fit:cover;border-radius:0!important;margin:0}
.itcl .lb .lbf .vz{color:#bbb}
.itcl .lb h2{position:absolute;z-index:1;top:0;left:0;right:0;margin:0!important;padding:20px 70px 36px 20px;color:#fff!important;background:linear-gradient(rgba(0,0,0,.7),transparent);pointer-events:none}
.itcl .lb .lbi{position:absolute;left:0;right:0;bottom:0;margin:0;padding:36px 20px 16px;color:#fff;background:linear-gradient(transparent,rgba(0,0,0,.7));pointer-events:none}
.itcl .lb .lbi span{color:#fff}
.itcl .lb .x{z-index:2;top:12px;right:12px;margin:0}
.itcl .lb .lbf .ar{z-index:1;display:grid;place-items:center;padding:0;border:0;background:rgba(255,255,255,.9);color:#141414}
.itcl .lb .lbf .ar:hover{background:#FFDE00}
.itcl .lb :focus-visible{outline-color:#FFDE00}
`;
// ===== ESTATÍSTICAS DA CAPA (EXEMPLO: troca pelos números reais) =====
// [rótulo, número]. Também podes passar a prop `estatisticas` ao componente.
const ESTATISTICAS = [["alunos", 1200], ["formados", 3500], ["professores", 60]];

// Ícones das contagens da capa.
const IC_ST = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };
const ICONES_ST = {
    alunos: (<svg viewBox="0 0 24 24" {...IC_ST}><circle cx="9" cy="8" r="3.2" /><path d="M3 20c0-3.4 2.7-6 6-6s6 2.6 6 6" /><circle cx="17.5" cy="9" r="2.4" /><path d="M16.5 14.2c2.6.2 4.5 2.2 4.5 5" /></svg>),
    formados: (<svg viewBox="0 0 24 24" {...IC_ST}><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5" /><path d="M22 9v6" /></svg>),
    professores: (<svg viewBox="0 0 24 24" {...IC_ST}><rect x="3" y="4" width="18" height="12" rx="1.5" /><path d="M8 20h8M12 16v4" /><path d="M7 9h6M7 12h4" /></svg>),
};

// Número que sobe de 0 até ao valor quando a capa aparece.
function Contador({ fim, ativo }) {
    const [v, setV] = useState(fim);
    useEffect(() => {
        if (!ativo) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(fim); return; }
        let pedido;
        setV(0);
        const inicio = setTimeout(() => {
            const t0 = performance.now();
            const passo = (t) => {
                const p = Math.min(1, (t - t0) / 1800);
                setV(Math.round(fim * (1 - Math.pow(1 - p, 3))));
                if (p < 1) pedido = requestAnimationFrame(passo);
            };
            pedido = requestAnimationFrame(passo);
        }, 500);
        return () => { clearTimeout(inicio); cancelAnimationFrame(pedido); };
    }, [fim, ativo]);
    return <>{v.toLocaleString("pt-PT")}</>;
}

// Animação dinâmica: cada bloco aparece com zoom e em cascata quando entra no ecrã.
function useAnimacao(pag) {
    useEffect(() => {
        const raiz = document.getElementById("top");
        if (!raiz || !("IntersectionObserver" in window)) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const SEL = ".pgh .w > div > *, .sh, .st > div, .c, .cc, .dc, .ct, .nc, .md, .cm > li, .tl > .m, .gl > button, .fq details, .cp, .ca, .duas > *, .av, .bl";
        const todos = [...raiz.querySelectorAll("main " + SEL)].filter((el) => !el.closest(".uu"));
        const lista = todos.filter((el) => !todos.some((p) => p !== el && p.contains(el)));
        const contagem = new Map();
        lista.forEach((el) => {
            const k = contagem.get(el.parentElement) || 0;
            contagem.set(el.parentElement, k + 1);
            el.style.setProperty("--i", Math.min(k, 5));
            el.classList.add("rv");
        });
        const obs = new IntersectionObserver((es) => es.forEach((e) => {
            if (e.isIntersecting) { e.target.classList.add("rv-in"); obs.unobserve(e.target); }
        }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
        lista.forEach((el) => obs.observe(el));
        return () => {
            obs.disconnect();
            lista.forEach((el) => { el.classList.remove("rv", "rv-in"); el.style.removeProperty("--i"); });
        };
    }, [pag]);
}

export default function ITCL({
    cursos = CURSOS, direcao = DIRECAO, docentes = DOCENTES, honra = HONRA, noticias = NOTICIAS, comunicados = COMUNICADOS, outorgas = OUTORGAS, contactos = CONTACTOS, sobre = SOBRE,
    planos = PLANOS, saidas = SAIDAS, inscricao = INSCRICAO, faq = FAQ, calendario = CALENDARIO, galeria = GALERIA, identidade = IDENTIDADE,
    mensagemDiretor = MENSAGEM_DIRETOR, whatsapp = WHATSAPP, estatisticas = ESTATISTICAS,
}) {
    const [janela, setJanela] = useState(null); // { tipo, dados }
    const [menu, setMenu] = useState(false);
    const [pag, setPag] = useState(null); // null = capa
    const aberto = pag !== null;

    // Lê a página do endereço (#cursos…), também no botão "voltar" do browser.
    useEffect(() => {
        const ler = () => {
            const h = window.location.hash.slice(1);
            const antigas = { direcao: "sobre", outorgas: "sobre" }; // endereços antigos
            const dest = antigas[h] || h;
            setPag(PAGINAS.includes(dest) ? dest : null);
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

    // Na capa a página não rola.
    useEffect(() => {
        if (aberto) return;
        const el = document.documentElement;
        const antes = el.style.overflow;
        el.style.overflow = "hidden";
        return () => { el.style.overflow = antes; };
    }, [aberto]);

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
    const atual = direcao.find((d) => d[2]);
    const email = contactos.find((c) => c[0] === "E-MAIL")?.[1];

    // Cabeçalho de cada página: [etiqueta, título, destaque, texto, número, legenda, [botão, página]]
    const abrirCurso = (c, i) => setJanela({ tipo: "curso", dados: c, i });
    const CAB = {
        cursos: ["Ensino técnico-profissional", cursos.length + " áreas para", "fazer carreira.", "Conhece as áreas de formação do instituto e escolhe o teu caminho.", cursos.length, "cursos técnicos", ["Como me inscrevo", "inscricoes"]],
        docentes: ["Corpo docente", "Quem ensina no", "ITCL.", "Professores de cada área, dedicados ao ensino técnico.", docentes.length, "docentes", ["Ver os cursos", "cursos"]],
        honra: ["Quadro de honra", "Os alunos que", "se destacam.", "Os destaques de cada ano lectivo, pelo mérito e pelo exemplo.", honra.length, "alunos em destaque", ["Ver o calendário", "calendario"]],
        noticias: ["Notícias", "O que se passa no", "instituto.", "Avisos, eventos e conquistas da comunidade escolar.", noticias.length, "notícias recentes", ["Ver os comunicados", "comunicados"]],
        comunicados: ["Comunicados", "Avisos oficiais da", "direção.", "Informação importante para alunos e encarregados de educação.", comunicados.length, "comunicados", ["Ver as notícias", "noticias"]],
        contactos: ["Fala connosco", "Vem conhecer o", "ITCL.", "Visita-nos, liga ou envia uma mensagem.", "Olá", "estamos para ajudar", ["Como me inscrevo", "inscricoes"]],
        sobre: ["O instituto", "Conhece o", "ITCL.", "Quem somos, quem nos lidera e os documentos que nos autorizam.", "ITCL", "Luanda · Angola", ["Conhecer os cursos", "cursos"]],
        comparar: ["Comparar cursos", "Dois cursos,", "lado a lado.", "Vê as disciplinas e as saídas profissionais de cada um e decide com calma.", 2, "cursos em comparação", ["Ver todos os cursos", "cursos"]],
        simulador: ["Orientação", "Que curso é", "para mim?", "Responde a " + PERGUNTAS.length + " perguntas rápidas e recebe uma sugestão.", PERGUNTAS.length, "perguntas rápidas", ["Ver todos os cursos", "cursos"]],
        inscricoes: ["Inscrições", "O teu lugar no", "ITCL.", "Requisitos, documentos, prazos e passos para a candidatura.", inscricao.passos.length, "passos para entrar", ["Ver os cursos", "cursos"]],
        calendario: ["Ano lectivo", "O ano escolar,", "num só lugar.", "Aulas, provas, reuniões, férias e matrículas.", calendario.length, "trimestres", ["Ver o quadro de honra", "honra"]],
        galeria: ["Galeria", "A vida no", "instituto.", "Instalações, laboratórios e actividades.", galeria.length, "fotografias", ["Sobre o ITCL", "sobre"]],
    };
    const cab = CAB[pag];
    useAnimacao(pag);

    return (
        <div className="itcl" id="top" lang="pt">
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

            <header className={"hero" + (aberto ? " off" : "")} onClick={(e) => (menu ? setMenu(false) : ir(e))}>
                <div className="go">Clica para entrar<b>↓</b></div>
                <div className="w">
                    <h1>Formação técnica para quem vai <em>fazer carreira.</em></h1>
                    <p>O Instituto Técnico Comercial de Luanda prepara técnicos em várias áreas, da contabilidade à informática de gestão.</p>
                    <a className="bt" href="#cursos" onClick={(e) => ir(e, "cursos")}>Conhecer os cursos</a>
                    <a className="bt o" href="#inscricoes" onClick={(e) => ir(e, "inscricoes")}>Como me inscrevo</a>
                    <div className="st">
                        {estatisticas.map(([nome, n]) => (
                            <div key={nome}>{ICONES_ST[nome] && <i className="si">{ICONES_ST[nome]}</i>}<b><Contador fim={n} ativo={!aberto} /></b><span>{nome}</span></div>
                        ))}
                    </div>
                </div>
            </header>

            <main key={pag} className={aberto ? "rev" : ""} style={{ display: aberto ? "flex" : "none", flexDirection: "column", minHeight: "calc(100vh - 64px)" }}>

            {pag === "sobre" && atual && <BannerInstituto diretor={atual} sobre={sobre} ir={ir} />}

            {cab && !(pag === "sobre" && atual) && (
                <header className="pgh">
                    <svg className="wv" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true">
                        <defs>
                            <linearGradient id="onda" x1="0" x2="1" y1="0" y2="0">
                                <stop offset="0" stopColor="#FFDE00" />
                                <stop offset=".55" stopColor="#ee6a1f" />
                                <stop offset="1" stopColor="#D9232E" />
                            </linearGradient>
                        </defs>
                        <Onda d={ONDA} dur={9} opacity=".35" />
                        <Onda d={ONDA_FRENTE} dur={12} opacity=".9" />
                    </svg>
                    <div className="w">
                        <div>
                            <h1>{cab[1]} <em>{cab[2]}</em></h1>
                            <p>{cab[3]}</p>
                            {cab[6] && <a className="bt" href={"#" + cab[6][1]} onClick={(e) => ir(e, cab[6][1])}>{cab[6][0]}</a>}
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


            {pag === "comparar" && (
                <section id="comparar"><div className="w">
                    <div className="sh"><h2>Comparar cursos</h2><p>Escolhe dois cursos e vê o plano e as saídas lado a lado.</p></div>
                    <Comparador cursos={cursos} planos={planos} saidas={saidas} abrirPlano={abrirCurso} />
                </div></section>
            )}

            {pag === "simulador" && (
                <section id="simulador"><div className="w">
                    <div className="sh"><h2>Que curso é para mim?</h2><p>Cinco perguntas rápidas, sem respostas certas ou erradas.</p></div>
                    <Simulador cursos={cursos} abrirPlano={abrirCurso} ir={ir} />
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
                    <Galeria itens={galeria} abrir={(lista, i) => setJanela({ tipo: "foto", lista, i })} />
                </div></section>
            )}

            {pag === "sobre" && (
                <section id="sobre"><div className="w">
                    <div className="sh"><h2>Sobre o ITCL</h2></div>
                    <Sobre dados={sobre} identidade={identidade} />
                </div></section>
            )}

            {pag === "sobre" && (
                <section id="direcao"><div className="w">
                    {atual && <MensagemDiretor diretor={atual} mensagem={mensagemDiretor} />}
                    <div className="sh"><h2>Direção</h2><p>Quem lidera o instituto hoje e quem o liderou antes.</p></div>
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

            {pag === "sobre" && (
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

            {pag === "contactos" && (
                <section id="contactos"><div className="w">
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
                </div></section>
            )}

            {/* Rodapé único: igual em todas as páginas, incluindo Contactos */}
            <footer><div className="w"><Institucional /></div></footer>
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
                <Lightbox lista={janela.lista} i={janela.i} mudar={(i) => setJanela((j) => (j ? { ...j, i } : j))} fechar={() => setJanela(null)} />
            )}
        </div>
    );
}