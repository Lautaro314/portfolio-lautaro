import {Seccion4} from "./Seccion4"
import tailwindIcon from '../assets/tailwindcss.svg'
import chatgptIcon from '../assets/chatgpt.svg'
import antigravityIcon from '../assets/antigravity.svg'

export function Seccion3 () {
    return (
        <>
        <div className="section-container skills-section" id="skills">
            <h2 className="section-title">SKILLS</h2>
            <div className="skills-grid">
                <div className="skill-item glass-panel">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" alt="HTML5" />
                    <span>HTML5</span>
                </div>
                <div className="skill-item glass-panel">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original-wordmark.svg" alt="CSS3" />
                    <span>CSS3</span>
                </div>
                <div className="skill-item glass-panel">
                    <img src={tailwindIcon} alt="Tailwind CSS" />
                    <span>Tailwind CSS</span>
                </div>
                <div className="skill-item glass-panel">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sass/sass-original.svg" alt="SASS" />
                    <span>SASS</span>
                </div>
                <div className="skill-item glass-panel">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original-wordmark.svg" alt="Bootstrap" />
                    <span>Bootstrap</span>
                </div>
                <div className="skill-item glass-panel">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" alt="GitHub" />
                    <span>GitHub</span>
                </div>
                <div className="skill-item glass-panel">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" alt="JavaScript" />
                    <span>JavaScript</span>
                </div>
                <div className="skill-item glass-panel">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original-wordmark.svg" alt="React" />
                    <span>React</span>
                </div>
                <div className="skill-item glass-panel">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/reactrouter/reactrouter-original.svg" alt="React Router" />
                    <span>React Router</span>
                </div>
                <div className="skill-item glass-panel">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original-wordmark.svg" alt="Firebase" />
                    <span>Firebase</span>
                </div>
                <div className="skill-item glass-panel">
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/netlify/netlify-original.svg" alt="Netlify" />
                    <span>Netlify</span>
                </div>
                <div className="skill-item glass-panel">
                    <img src={chatgptIcon} alt="ChatGPT" />
                    <span>ChatGPT</span>
                </div>
                <div className="skill-item glass-panel">
                    <img src={antigravityIcon} alt="Antigravity" />
                    <span>Antigravity</span>
                </div>
            </div>
        </div>
        <Seccion4/>
        </>
    )
}

export default Seccion3