import proyecto1 from '../assets/proyecto1.png';
import proyecto2 from '../assets/claseJavascript.png'
import proyecto3 from '../assets/horseTrust.png'
import proyecto4 from '../assets/gym.png'
import {Seccion6} from './Seccion6';

export function Seccion5 () {
    return (
        <>
        <div className="seccion5">
            <h2>PROJECTS</h2>
            <div className='cards'>
                <div className="card" style={{width: '18rem'}}>
                    <img src={proyecto1} className="card-img-top" alt="..."></img>
                    <div className="card-body">
                        <h5 className="card-title">English Platform</h5>
                        <p className="card-text">A Platform to study English developed with HTML , CSS and SASS.</p>
                        <a href="https://lautaro314.github.io/educacioningles/" style={{marginLeft:'14%'}}  className="btn btn-primary">Visit the project</a>
                        <a href="https://github.com/Lautaro314/educacioningles"><img style={{width:'15%' , marginLeft: '1%'}} className='github' src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" /></a>
                    </div>
                </div>
                <div className="card" style={{width: '18rem'}}>
                    <img src={proyecto2} className="card-img-top" alt="..."></img>
                    <div className="card-body">
                        <h5 className="card-title">Ecommerce of Products</h5>
                        <p className="card-text">A section of ecommerce developed with HTML , CSS and JAVASRIPT where you will be able to add and delete products of the cart.</p>
                        <a href="https://lautaro314.github.io/claseJavaScript/" style={{marginLeft:'14%'}} className="btn btn-primary">Visit the project</a>
                        <a href="https://github.com/Lautaro314/claseJavaScript"><img style={{width:'15%' , marginLeft: '1%'}} className='github' src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" /></a>
                    </div>
                </div>
                 <div className="card" style={{width: '18rem'}}>
                    <img src={proyecto3} className="card-img-top" alt="..."></img>
                    <div className="card-body">
                        <h5 className="card-title">HorseTrust</h5>
                        <p className="card-text">A ecommerce of Horses developed with HTML, CSS , REACT , TYPESCRIPT and BACKEND where the user can get in as a seller or buyer of horses.</p>
                        <a href="https://horsetrust.netlify.app/equino" style={{marginLeft:'14%'}}  className="btn btn-primary">Visit the project</a>
                        <img style={{width:'15%' , marginLeft: '1%'}} className='github' src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" />
                    </div>
                </div>
            </div>
            </div>
            <div className='card2'>
                <div className="card" style={{width: '18rem' , marginLeft:'9%' , marginTop:'5%'}}>
                    <img src={proyecto4} className="card-img-top" alt="..."></img>
                    <div className="card-body">
                        <h5 className="card-title">GYM</h5>
                        <p className="card-text">A Gym Webiste developed with HTML , CSS and SASS, where the user can discover what it's about, buy suplements and get in to take part in the community.</p>
                        <a href="https://lautaro314.github.io/Gym/" style={{marginLeft:'14%'}}  className="btn btn-primary">Visit the project</a>
                        <a href="https://github.com/Lautaro314/Gym"><img style={{width:'15%' , marginLeft: '1%'}} className='github' src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" /></a>
                    </div>
                </div>
            </div>
        <Seccion6/>
        </>
    )
}


export default Seccion5
