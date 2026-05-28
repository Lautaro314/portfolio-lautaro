import {NavLink } from "react-router-dom";
import {Seccion1} from "./Seccion1";

export function Navbar () {

    return (
        <>
            <header className="header">
                <h1 className="text-gradient">LAUTARO FRIONI</h1>
                <nav>
                    <ul>
                        <li><NavLink to="/aboutMe">About me</NavLink></li>
                        <li><NavLink to="/experience">Experience</NavLink></li>
                        <li><NavLink to="/skills">Skills</NavLink></li>
                        <li><NavLink to="/projects">Projects</NavLink></li>
                        <li><NavLink to="/certificates">Certificates</NavLink></li>
                        <li><NavLink to="/contact">Contact me</NavLink></li>
                    </ul>
                </nav>
            </header>
            <Seccion1/>
        </>
    )

}

export default Navbar