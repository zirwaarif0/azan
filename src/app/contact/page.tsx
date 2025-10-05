'use client'
import { FormEvent } from 'react'


export default function ContactPage(){
const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
e.preventDefault();
alert('Form submitted! (demo only)');
}


return (
<main>
<h1>Contact on 0309 1955665</h1>
<div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:20}}>
<form onSubmit={handleSubmit}>
<input type="text" name="name" placeholder="Zirwa Arif" required />
<input type="email" name="email" placeholder="zirwakhan756@gmail.com" required />
<textarea name="message" placeholder="Message" rows={5} required />
<button type="submit">Send Message</button>
</form>


<div className="card">
<h3>Office Info</h3>
<p>123 Main Street<br/>Lalian, Pakistan</p>
<img src="/bussiness9.jpeg" alt="office" style={{width:'100%',borderRadius:8,marginTop:8}} />
</div>
</div>
</main>
)
}