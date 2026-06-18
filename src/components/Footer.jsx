import { useState } from "react"
import toast , {Toaster} from "react-hot-toast"
import Swal from 'sweetalert2'

export function Footer () {

    const [firstName , setFirstName] = useState('');
    const [email , setEmail] = useState('');
    const [text , setText] = useState('');

    const handleSubmit = (e) => {

        e.preventDefault()

        if(!firstName || !email || !text) {
            toast.error("Faltan campos que completar");
            return;
            
        }
        

        if(!email.includes("@")) {
            toast.error("Email inválido");
            return;
        }

        Swal.fire({
        title: "Sended Message!",
        icon: "success",
        draggable: true
        });
    }

    return (
        <>
        <Toaster/>
            <footer className="section-container" id="contact">
                <form className="glass-panel footer-form" onSubmit={handleSubmit}>
                    <h2 className="text-gradient section-title" style={{marginBottom: "2rem"}}>CONTACT ME</h2>
                    <div className="mb-4">
                        <label htmlFor="name" className="form-label" style={{color: "var(--text-muted)"}}>Name</label>
                        <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)} className="form-control" id="name" placeholder="Your name"></input>
                        <div id="emailHelp" className="form-text" style={{color: "var(--text-muted)"}}>We'll keep in touch.</div>
                    </div>
                    <div className="mb-4">
                        <label htmlFor="email" className="form-label" style={{color: "var(--text-muted)"}}>Email address</label>
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="form-control" id="email" placeholder="name@example.com"></input>
                    </div>
                    <div className="mb-4">
                        <label htmlFor="exampleInputText" className="form-label" style={{color: "var(--text-muted)"}}>Message</label>
                        <textarea value={text} onChange={e => setText(e.target.value)} className="form-control" id="exampleInputText" placeholder="Write your message here..." style={{height:'120px' , resize: 'vertical'}}></textarea>
                    </div>
                    <div style={{textAlign: "center", marginTop: "2rem"}}>
                        <button type="submit" className="btn btn-primary">Send Message</button>
                    </div>
                </form>
            </footer>
        </>
    )

}

export default Footer