import {useRef,useState} from 'react'
import {Link} from 'react-router-dom'
import {motion,useScroll,useTransform} from 'motion/react'
import BlurText from '../components/bits/BlurText'
import CountUp from '../components/bits/CountUp'
import SpotlightCard from '../components/bits/SpotlightCard'
import {faculty,stats} from '../data'
import hero from '../assets/01_home_hero_concert.jpg'
import cultural from '../assets/03_cultural_dance_performance.jpg'
import cricket from '../assets/04_cricket_ball_grass_banner.jpg'
import g1 from '../assets/02_home_stage_performance.jpg'
import g2 from '../assets/03_cultural_dance_performance.jpg'
import g3 from '../assets/09_gallery_concert_crowd.jpg'
import g4 from '../assets/10_gallery_cricket_players.jpg'
import g5 from '../assets/11_gallery_live_band.jpg'
import g6 from '../assets/12_gallery_festival_dancers.jpg'
const Reveal=({children,d=0,...p})=><motion.div initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:'some'}} transition={{delay:d,duration:.55}} {...p}>{children}</motion.div>
const Masks=()=><svg className="ev-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 5c0 5 2 9 6 10 4-1 6-5 6-10-2 1-4 1-6 0-2 1-4 1-6 0Z"/><path d="M10 9c0 5 2 9 6 10 4-1 6-5 6-10-2 1-4 1-6 0-2 1-4 1-6 0Z"/><circle cx="6" cy="9" r=".7" fill="currentColor"/><circle cx="10" cy="9" r=".7" fill="currentColor"/><path d="M6.5 12c1 .8 2 .8 3 0"/><circle cx="14" cy="13" r=".7" fill="currentColor"/><circle cx="18" cy="13" r=".7" fill="currentColor"/><path d="M14.5 16.5c1-.8 2-.8 3 0"/></svg>
const StatIcon=({i})=>i===0?<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3Zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3Zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5Zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5Z"/></svg>
  :i===1?<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0 0 11 15.9V19H7v2h10v-2h-4v-3.1a5.01 5.01 0 0 0 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2ZM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8Zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1Z"/></svg>
  :<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0-5a1 1 0 0 0-1 1v2a1 1 0 0 0 2 0V3a1 1 0 0 0-1-1Zm0 17a1 1 0 0 0-1 1v2a1 1 0 0 0 2 0v-2a1 1 0 0 0-1-1ZM4.22 4.22a1 1 0 0 0 0 1.41l1.42 1.42a1 1 0 1 0 1.41-1.41L5.64 4.22a1 1 0 0 0-1.42 0Zm12.73 12.73a1 1 0 0 0 0 1.41l1.41 1.42a1 1 0 0 0 1.42-1.42l-1.42-1.41a1 1 0 0 0-1.41 0ZM2 12a1 1 0 0 0 1 1h2a1 1 0 0 0 0-2H3a1 1 0 0 0-1 1Zm17 0a1 1 0 0 0 1 1h2a1 1 0 0 0 0-2h-2a1 1 0 0 0-1 1ZM5.64 19.78l1.41-1.42a1 1 0 1 0-1.41-1.41l-1.42 1.41a1 1 0 0 0 1.42 1.42ZM18.36 7.05l1.42-1.42a1 1 0 1 0-1.42-1.41l-1.41 1.41a1 1 0 1 0 1.41 1.42Z"/></svg>
export default function Home(){
  const {scrollY}=useScroll(),y=useTransform(scrollY,[0,600],[0,100])
  const [more,setMore]=useState(false),strip=useRef()
  const slide=d=>strip.current.scrollBy({left:d*strip.current.clientWidth*.7,behavior:'smooth'})
  return <>
  <section className="hero dark">
    <motion.div className="photo" style={{y}}><motion.img src={hero} alt="Festival crowd under blue stage lights" initial={{scale:1.18}} animate={{scale:1.03}} transition={{duration:6,ease:'easeOut'}}/></motion.div>
    <div className="slash" aria-hidden="true"/>
    <div className="wrap">
      <div role="heading" aria-level="1" aria-label="Bonhomie 2K26" className="title"><BlurText text="BONHOMIE" animateBy="letters" delay={60} trigger="load"/><BlurText text="2K26" animateBy="letters" delay={120} trigger="load" className="alt"/></div>
      <p className="tag">Where talent meets celebration</p>
      <p className="meta"><span>📅 6 Days of Festivities</span><span>📍 AIKTC</span></p>
      <div className="row"><Link className="btn orange" to="/events/underarm-cricket">Explore Events →</Link><a className="btn line" href="#festival">Discover Bonhomie</a></div>
    </div>
  </section>
  <Reveal className="wrap feature events">
    <SpotlightCard className="event ev-card ev-cultural" spotlightColor="#FF941F">
      <img className="ev-bg" src={cultural} alt=""/>
      <div className="ev-body"><Masks/><h2>Cultural</h2><p>Express. Perform. Create.</p><Link className="btn line sm" to="/glimpse/photos">Explore →</Link></div>
    </SpotlightCard>
    <SpotlightCard className="event ev-card" spotlightColor="#1769FF">
      <img className="ev-bg" src={cricket} alt=""/>
      <div className="ev-body"><h2>Underarm<br/>Cricket Tournament</h2><p>Compete • Sweat • Win.</p><Link className="btn line sm" to="/events/underarm-cricket">View Events →</Link></div>
    </SpotlightCard>
  </Reveal>
  <section id="festival" className="wrap split">
    <Reveal><h2>The Festival</h2><p>Join us for 6 days of cultural, technical, and sports events. Showcase your talent and win exciting prizes!</p>
      {more&&<motion.p initial={{opacity:0}} animate={{opacity:1}}>Hosted at Anjuman-I-Islam Kalsekar Technical Campus (AIKTC), Bonhomie brings students together across 42+ cultural, sports, and technical events. Welcome to Bonhomie 2026 — registrations are open!</motion.p>}
      <button className="btn ghost" aria-expanded={more} onClick={()=>setMore(!more)}>{more?'Show Less':'Know More →'}</button></Reveal>
    <Reveal d={.15} className="stats">{stats.map(([n,s,l],i)=><div key={l}><span className="stat-ico"><StatIcon i={i}/></span><strong><CountUp to={n}/>{s}</strong>{l}</div>)}</Reveal>
  </section>
  <section className="wrap">
    <div className="head"><h2>Past Glimpses</h2><div className="row"><button className="icon box" aria-label="Previous photos" onClick={()=>slide(-1)}>‹</button><button className="icon box" aria-label="Next photos" onClick={()=>slide(1)}>›</button><Link className="btn ghost sm" to="/glimpse/photos">View All →</Link></div></div>
    <div className="strip" ref={strip}>{[g1,g2,g3,g4,g5,g6].map((s,i)=><Reveal key={i} d={i*.08} className="shot"><img src={s} alt={`Past festival moment ${i+1}`}/></Reveal>)}</div>
  </section>
  <section className="wrap last"><h2>Meet Our Faculty In-Charges</h2>
    <div className="people">{faculty.map(([n,r,img],i)=><Reveal key={n} d={i*.1} className="person"><img src={img} alt={n}/><div><b>{n}</b><p>{r}</p></div></Reveal>)}</div>
  </section></>
}
