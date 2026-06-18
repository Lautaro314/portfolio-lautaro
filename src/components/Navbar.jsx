import {Seccion1} from "./Seccion1";

export function Navbar () {

    return (
        <>
            <header className="header">
                <h1 className="text-gradient">
                    <a href="#" onClick={(e) => {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}>LAUTARO FRIONI</a>
                </h1>
                <nav>
                    <ul>
                        <li><a href="#aboutMe">About me</a></li>
                        <li><a href="#experience">Experience</a></li>
                        <li><a href="#skills">Skills</a></li>
                        <li><a href="#projects">Projects</a></li>
                        <li><a href="#certificates">Certificates</a></li>
                        <li><a href="#contact">Contact me</a></li>
                    </ul>
                </nav>
            </header>
            <Seccion1/>
        </>
    )

}

export default Navbar