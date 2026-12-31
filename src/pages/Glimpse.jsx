import {useState} from 'react'
import {NavLink} from 'react-router-dom'
import {motion} from 'motion/react'
import Banner from '../components/Banner'
import Modal from '../components/Modal'
import photosBanner from '../assets/07_glimpse_crowd_hero.jpg'
import videosBanner from '../assets/08_glimpse_live_singer.jpg'
import g1 from '../assets/02_home_stage_performance.jpg'
import g2 from '../assets/03_cultural_dance_performance.jpg'
import g3 from '../assets/05_cricket_match_action.jpg'
import g4 from '../assets/06_cricket_bat_ball_field.jpg'
import g5 from '../assets/09_gallery_concert_crowd.jpg'
import g6 from '../assets/10_gallery_cricket_players.jpg'
import g7 from '../assets/11_gallery_live_band.jpg'
import g8 from '../assets/12_gallery_festival_dancers.jpg'
import g9 from '../assets/18_campus_festival_night.jpg'
const photos=[g1,g2,g3,g4,g5,g6,g7,g8,g9]
const videos=[
  {year:'Bonhomie 2022',desc:'A grand comeback filled with energy, roaring crowds, and unforgettable performances that reignited the spirit of Bonhomie.',embed:'https://www.youtube.com/embed/55GX9ODHhYM',thumb:videosBanner},
  {year:'Bonhomie 2020',desc:'A celebration of passion and creativity where cultural brilliance and technical excellence came together in harmony.',embed:'https://www.youtube.com/embed/BchAr1ZcIJE',thumb:g5},
  {year:'Bonhomie 2019',desc:'An explosion of talent, unity, and memories that defined what Bonhomie truly stands for.',embed:'https://www.youtube.com/embed/t0bm5cGCHM4',thumb:g1},
  {year:'Bonhomie 2018',desc:'Where it all felt magical — raw energy, first cheers, and memories that still live in our hearts.',embed:'https://www.youtube.com/embed/EcGkj8w4J1M',thumb:g7},
]
export default function Glimpse({type}){
  const isVideo=type==='videos',items=isVideo?videos:photos
  const [i,setI]=useState(null),step=d=>setI((i+d+items.length)%items.length)
  return <><Banner title="Glimpses of the Past" tag="Relive the moments, emotions, and memories that shaped Bonhomie." img={isVideo?videosBanner:photosBanner}/><div className="wrap page">
    <div className="row">{['photos','videos'].map(t=><NavLink key={t} to={`/glimpse/${t}`} className={({isActive})=>'btn '+(isActive?'blue on':'ghost')}>{t[0].toUpperCase()+t.slice(1)}</NavLink>)}</div>
    <div className="grid">{items.map((x,n)=><motion.button key={n} className="tile" aria-label={`Open ${isVideo?x.year:`photo ${n+1}`}`} onClick={()=>setI(n)} initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:(n%3)*.08}}>
      <img src={isVideo?x.thumb:x} alt={isVideo?x.year:`Festival photo ${n+1}`}/>{isVideo&&<><span className="play">▶</span><span className="vcap">{x.year}</span></>}</motion.button>)}</div></div>
    {i!==null&&<Modal label="Viewer" onClose={()=>setI(null)}><div tabIndex="-1" onKeyDown={e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)}}>
      {isVideo?<><div className="vframe"><iframe src={items[i].embed} title={items[i].year} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen/></div><h3>{items[i].year}</h3><p className="vdesc">{items[i].desc}</p></>:<motion.img key={i} initial={{opacity:0}} animate={{opacity:1}} src={items[i]} alt={`Festival photo ${i+1}`}/>}
      <div className="row center"><button className="btn line" onClick={()=>step(-1)}>Previous</button><span>{i+1} / {items.length}</span><button className="btn line" onClick={()=>step(1)}>Next</button></div></div></Modal>}</>
}
