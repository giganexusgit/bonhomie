import {useState} from 'react'
import {AnimatePresence,motion} from 'motion/react'
import Banner from '../components/Banner'
import Form from '../components/Form'
import {emails,phones,venue} from '../data'
import helpBanner from '../assets/14_help_support_banner.jpg'
const faqs=[['How to register for events?','Open the Register page and create an account using your AIKTC college email (e.g. rollnumber@aiktc.ac.in).'],['Where is Bonhomie 2K26 held?','At Anjuman-I-Islam Kalsekar Technical Campus (AIKTC).'],['How can I contact the organizers?','Use the emails or phone numbers listed in the Contact Us card, or send us a message below.']]
export default function Help(){
  const [open,setOpen]=useState(null),[form,setForm]=useState(false)
  return <><Banner title="Help & Support" tag="We’re here to help!" img={helpBanner}/><div className="wrap page two">
    <div><h2>FAQs</h2>{faqs.map(([q,a],i)=><div className="faq" key={q}><button aria-expanded={open===i} onClick={()=>setOpen(open===i?null:i)}>{q}<span>{open===i?'−':'+'}</span></button>
      <AnimatePresence initial={false}>{open===i&&<motion.div initial={{height:0}} animate={{height:'auto'}} exit={{height:0}}><p>{a}</p></motion.div>}</AnimatePresence></div>)}</div>
    <div className="card contact-card"><h2>Contact Us</h2>
      <ul className="contact-list">
        <li><span aria-hidden="true">✉</span><div>{emails.map(e=><a key={e} href={`mailto:${e}`}>{e}</a>)}</div></li>
        <li><span aria-hidden="true">📞</span><div>{phones.map(p=><a key={p} href={`tel:${p.replace(/\s+/g,'')}`}>{p}</a>)}</div></li>
        <li><span aria-hidden="true">📍</span><div>{venue}</div></li>
      </ul>
      <button className="btn ghost" aria-expanded={form} onClick={()=>setForm(!form)}>Send Us Message</button>
      {form&&<Form path="/contact" action="Send Message" done="Message sent." fields={[['name','Name','text'],['email','Email Address','email'],['message','Message','area']]}/>}</div></div></>
}
