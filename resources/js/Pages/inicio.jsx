import { Head } from '@inertiajs/react';
import PublicLayout from '../Layouts/PublicLayout';
import Hero from '../Components/Hero';
import Estatisticas from '../Components/Estatisticas';
import Sobre from '../Components/Sobre';
import Cursos from '../Components/Cursos';
import Directores from '../Components/Directores';
import Professores from '../Components/Professores';
import Alunos from '../Components/Alunos';
import Outorgas from '../Components/Outorgas';
import Noticias from '../Components/Noticias';
import Contactos from '../Components/Contactos';

export default function Inicio({ cursos, directores, professores, alunos, outorgas, noticias }) {
    return (
        <>
            <Head title="Início" />
            <Hero />
            <Estatisticas />
            <Sobre />
            <Cursos cursos={cursos} />
            <Directores directores={directores} />
            <Professores professores={professores} />
            <Alunos alunos={alunos} />
            <Outorgas outorgas={outorgas} />
            <Noticias noticias={noticias} />
            <Contactos />
        </>
    );
}

Inicio.layout = (page) => <PublicLayout>{page}</PublicLayout>;