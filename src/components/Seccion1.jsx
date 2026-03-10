import lautaro from '../assets/lautaro.jpeg'
import Seccion2 from "./Seccion2"

export function Seccion1 () {
    return (
        <>
        <div className="article">
            <article>
                <img className="lautaro" src={lautaro} alt="" />
            </article>
            <article className="article1">
                <h2>Hello!</h2> 
                <h2>I'm Lautaro Frioni</h2>
                <h3>FRONTEND DEVELOPER</h3>
                <button type="submit" className="btn btn-primary className">Dawnload CV</button>
            </article>
        </div>
        <Seccion2/>
        </>
    )
}

export default Seccion1