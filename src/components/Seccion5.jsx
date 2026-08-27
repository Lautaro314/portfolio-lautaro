import proyecto1 from '../assets/proyecto1.png';
import proyecto2 from '../assets/claseJavascript.png'
import proyecto3 from '../assets/horseTrust.png'
import proyecto4 from '../assets/gym.png'
import proyecto5 from '../assets/cmsHOME.png'
import proyecto6 from '../assets/coffeShop.png'
import proyecto7 from '../assets/PhysalFlow.png'
import { Seccion6 } from './Seccion6';

export function Seccion5() {
    return (
        <>
            <div className="section-container" id="projects">
                <h2 className="section-title text-gradient">PROJECTS</h2>
                <div className="projects-grid">
                    
                    {/* Project 1 */}
                    <div className="project-card">
                        <img src={proyecto1} className="card-img-top" alt="English Platform" />
                        <div className="project-card-body">
                            <h5 className="project-card-title">English Platform</h5>
                            <p className="project-card-text">A Platform to study English developed with HTML, CSS and SASS.</p>
                            <div className="project-actions">
                                <a href="https://lautaro314.github.io/educacioningles/" className="btn btn-primary" target="_blank" rel="noopener noreferrer">Visit</a>
                                <a href="https://github.com/Lautaro314/educacioningles" target="_blank" rel="noopener noreferrer">
                                    <img className="github-icon" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" alt="GitHub" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Project 2 */}
                    <div className="project-card">
                        <img src={proyecto2} className="card-img-top" alt="Ecommerce" />
                        <div className="project-card-body">
                            <h5 className="project-card-title">Ecommerce of Products</h5>
                            <p className="project-card-text">A section of ecommerce developed with HTML, CSS and JAVASCRIPT where you will be able to add and delete products of the cart.</p>
                            <div className="project-actions">
                                <a href="https://lautaro314.github.io/claseJavaScript/" className="btn btn-primary" target="_blank" rel="noopener noreferrer">Visit</a>
                                <a href="https://github.com/Lautaro314/claseJavaScript" target="_blank" rel="noopener noreferrer">
                                    <img className="github-icon" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" alt="GitHub" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Project 3 */}
                    <div className="project-card">
                        <img src={proyecto3} className="card-img-top" alt="HorseTrust" />
                        <div className="project-card-body">
                            <h5 className="project-card-title">HorseTrust</h5>
                            <p className="project-card-text">An ecommerce of Horses developed with HTML, CSS, REACT, TYPESCRIPT and BACKEND where the user can get in as a seller or buyer.</p>
                            <div className="project-actions">
                                <a href="https://horsetrust.netlify.app/equino" className="btn btn-primary" target="_blank" rel="noopener noreferrer">Visit</a>
                                <a href="#" target="_blank" rel="noopener noreferrer">
                                    <img className="github-icon" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" alt="GitHub" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Project 4 */}
                    <div className="project-card">
                        <img src={proyecto4} className="card-img-top" alt="GYM" />
                        <div className="project-card-body">
                            <h5 className="project-card-title">GYM</h5>
                            <p className="project-card-text">A Gym Website developed with HTML, CSS and SASS, where the user can discover what it's about, buy supplements and take part in the community.</p>
                            <div className="project-actions">
                                <a href="https://lautaro314.github.io/Gym/" className="btn btn-primary" target="_blank" rel="noopener noreferrer">Visit</a>
                                <a href="https://github.com/Lautaro314/Gym" target="_blank" rel="noopener noreferrer">
                                    <img className="github-icon" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" alt="GitHub" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Project 5 */}
                    <div className="project-card">
                        <img src={proyecto5} className="card-img-top" alt="CMS Testimonial" />
                        <div className="project-card-body">
                            <h5 className="project-card-title">CMS Testimonial</h5>
                            <p className="project-card-text">A CMS Testimonial website developed with React, JavaScript, CSS, and Backend, where a user can get in as an Editor, Administrator or viewer.</p>
                            <div className="project-actions">
                                <a href="https://s03-26-equipo08-web-app-cms.vercel.app/home" className="btn btn-primary" target="_blank" rel="noopener noreferrer">Visit</a>
                                <a href="https://github.com/Lautaro314/testimonial-cms-project" target="_blank" rel="noopener noreferrer">
                                    <img className="github-icon" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" alt="GitHub" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Project 6 */}
                    <div className="project-card">
                        <img src={proyecto6} className="card-img-top" alt="Coffe Shop" />
                        <div className="project-card-body">
                            <h5 className="project-card-title">Coffe Shop</h5>
                            <p className="project-card-text">A Coffe Shop website developed with React, JavaScript, and CSS, where a user can browse the menu, view details, and place orders.</p>
                            <div className="project-actions">
                                <a href="https://shopcoffeplace.netlify.app/" className="btn btn-primary" target="_blank" rel="noopener noreferrer">Visit</a>
                                <a href="https://github.com/Lautaro314/coffeShop" target="_blank" rel="noopener noreferrer">
                                    <img className="github-icon" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" alt="GitHub" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Project 7 */}
                    <div className="project-card">
                        <img src={proyecto7} className="card-img-top" alt="PhysaFlow Report" />
                        <div className="project-card-body">
                            <h5 className="project-card-title">PhysaFlow Report</h5>
                            <p className="project-card-text">A report application for visualizing and analyzing stranded capacity data.</p>
                            <div className="project-actions">
                                <a href="https://physaflow-report.vercel.app/reports/stranded-capacity-index" className="btn btn-primary" target="_blank" rel="noopener noreferrer">Visit</a>
                                <a href="https://github.com/No-Country-simulation/S07-26-Team-30" target="_blank" rel="noopener noreferrer">
                                    <img className="github-icon" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" alt="GitHub" />
                                </a>
                            </div>
                        </div>
                    </div>
                
                </div>
            </div>
            <Seccion6 />
        </>
    )
}


export default Seccion5
