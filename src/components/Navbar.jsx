import {useState,useEffect} from 'react'
import {Link,NavLink,useLocation,useNavigate} from 'react-router-dom'
import {motion} from 'motion/react'
import Logo from './Logo'
const links=[['Home','/'],['Glimpse','/glimpse/photos'],['Help','/help']]
const pages=[...links,['Underarm Cricket','/events/underarm-cricket'],['Sign In','/login'],['Register','/register']]
export default function Navbar(){
  const [open,setOpen]=useState(false),[search,setSearch]=useState(false),[q,setQ]=useState('')
  const {pathname}=useLocation(),go=useNavigate()
  useEffect(()=>{setOpen(false);setSearch(false);setQ('')},[pathname])
  const hits=pages.filter(p=>p[0].toLowerCase().includes(q.toLowerCase()))
  return <header className="nav"><div className="wrap bar">
    <Link to="/"><Logo/></Link>
    <nav className={open?'menu open':'menu'}>
      {links.map(([n,to])=><NavLink key={to} to={to}>{({isActive})=><>{n}{isActive&&<motion.i layoutId="line"/>}</>}</NavLink>)}
      <Link className="btn line sm" to="/login">Sign In</Link><Link className="btn blue sm" to="/register">Register</Link>
    </nav>
    <button className="icon" aria-label="Search pages" aria-expanded={search} onClick={()=>setSearch(!search)}>⌕</button>
    <button className="icon burger" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'✕':'☰'}</button>
  </div>
  {search&&<form className="search wrap" onSubmit={e=>{e.preventDefault();if(hits[0])go(hits[0][1])}}>
    <input autoFocus value={q} onChange={e=>setQ(e.target.value)} placeholder="Search pages" aria-label="Search pages"/>
    {hits.length?hits.map(([n,to])=><Link key={to} to={to}>{n}</Link>):<p>No page matches “{q}”.</p>}
  </form>}</header>
}
