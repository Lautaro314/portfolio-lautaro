import certificado1 from '../assets/certificadoDeDesarrolloWebCoderHouse.png';
import certificado2 from '../assets/certificadoDeJavaScriptCoderHouse.png';
import certificado3 from '../assets/certificadoDeReact.png'
import certificado4 from '../assets/backend1CoderHouse.png'
import certificado5 from '../assets/backend2.png'
import {Footer} from './Footer'

export function Seccion6 () {
    return (
        <>
        <div className="section-container certificates-section" id="certificates">
            <h2 className="section-title">CERTIFICATES</h2>
            <div className="certificates-grid">
                <img src={certificado1} alt="Certificado Desarrollo Web CoderHouse" />
                <img src={certificado2} alt="Certificado JavaScript CoderHouse" />
                <img src={certificado3} alt="Certificado React" />
                <img src={certificado4} alt="Certificado Backend CoderHouse" />
                <img src={certificado5} alt="Certificado Backend2 CoderHouse" />
            </div>
        </div>
        <Footer/>
        </>
    )
}

export default Seccion6