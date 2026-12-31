import {Link} from 'react-router-dom'
import Logo from './Logo'
import {emails,phones,socials} from '../data'
export default ()=><footer className="dark"><div className="wrap cols">
  <div><Logo/><p>Designed and Developed by the Technical Team, SoET</p></div>
  <div><h4>Quick Links</h4>{[['Home','/'],['Glimpse','/glimpse/photos'],['Help','/help'],['Login','/login'],['Register','/register']].map(([n,to])=><Link key={to} to={to}>{n}</Link>)}</div>
  <div><h4>Connect With Us</h4><div className="f-list">{socials.map(([n,url])=><a key={n} href={url} target="_blank" rel="noopener noreferrer">{n}</a>)}</div></div>
  <div><h4>Contact Us</h4><div className="f-list f-contact">
    {emails.map(e=><a key={e} href={`mailto:${e}`}><span aria-hidden="true">✉</span>{e}</a>)}
    {phones.map(p=><a key={p} href={`tel:${p.replace(/\s+/g,'')}`}><span aria-hidden="true">📞</span>{p}</a>)}
    <p><span aria-hidden="true">📍</span>AIKTC, Navi Mumbai</p>
  </div></div>
</div>
<div className="wrap f-map"><iframe title="Anjuman-I-Islam's Kalsekar Technical Campus Location" src="https://www.google.com/maps?q=Anjuman-I-Islam%20Kalsekar%20Technical%20Campus&ll=19.0002258,73.1046218&z=15&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></div>
<div className="wrap legal"><span>© 2026 Copyright: AIKTC</span><span>Anjuman-I-Islam Kalsekar Technical Campus</span></div></footer>
