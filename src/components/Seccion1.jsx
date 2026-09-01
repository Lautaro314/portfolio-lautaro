import lautaro from '../assets/lautaro.jpeg'
import Seccion2 from "./Seccion2"

export function Seccion1 () {
    return (
        <>
        <div className="section-container hero-section">
            <article className="hero-content">
                <h2>Hello!</h2> 
                <h2>I'm <span className="text-gradient">Lautaro Frioni</span></h2>
                <h3>FRONTEND DEVELOPER</h3>
                <a href="/curriculum-lautaro-frioni.pdf" target="_blank" rel="noopener noreferrer" download="Curriculum_Lautaro_Frioni.pdf" className="btn btn-primary">Download CV</a>
            </article>
            <article className="hero-image-container">
                <img className="hero-image" src={lautaro} alt="Lautaro Frioni" />
            </article>
        </div>
        <Seccion2/>
        </>
    )
}

export default Seccion1

