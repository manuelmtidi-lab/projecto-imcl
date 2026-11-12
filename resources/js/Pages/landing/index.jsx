import Cursos from "../../Components/sections/Cursos";
import Dirigentes from "../../Components/sections/Dirigentes";
import Hero from "../../Components/sections/Hero";
import Ortogas from "../../Components/sections/Ortogas";
import Professores from "../../Components/sections/Professores";
import Sobre from "../../Components/sections/Sobre";
import Footer from "../../Layouts/Footer";
import Nav from "../../Layouts/Nav";

export default function Landing() {
    return (
        <>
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
