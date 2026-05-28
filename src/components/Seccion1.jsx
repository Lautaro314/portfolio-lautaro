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
                <button type="button" className="btn btn-primary">Download CV</button>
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