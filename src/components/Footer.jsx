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
            <footer>
                <form style={{background:'#6DBCE9'}} onSubmit={handleSubmit}>
                    <h2>CONTACT ME</h2>
                    <div className="mb-3">
                        <label htmlFor="exampleInputEmail1" className="form-label"></label>
                        <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)} className="form-control" id="name" aria-describedby="nameHelp" placeholder="Name" style={{width: '97%'}}></input>
                        <div style={{color:'white'}} id="emailHelp"  className="form-text">We keep in touch</div>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="exampleInputPassword1" className="form-label"></label>
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="form-control" id="email" placeholder="Email" style={{width:'97%'}}></input>
                    </div>
                    <div>
                        <label htmlFor="exampleInputText" className="form-laber"></label>
                        <textarea value={text} onChange={e => setText(e.target.value)} className="form-control" id="exampleInputText" aria-describedby="textHelp" placeholder="Write" style={{width:'97%', height:'120px' , resize: 'vertical' , overflow: 'auto'}}></textarea>
                    </div>
                    <button type="submit" style={{background:'white' , color:'black' , marginLeft:'40%' , marginTop:'5%'}} className="btn btn-primary">Send</button>
            </form>
        </footer>
        </>
    )

}

export default Footer