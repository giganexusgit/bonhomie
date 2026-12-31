import {useState} from 'react'
import {Link} from 'react-router-dom'
import Banner from '../components/Banner'
import Modal from '../components/Modal'
import img from '../assets/06_cricket_bat_ball_field.jpg'
import ball from '../assets/04_cricket_ball_grass_banner.jpg'
const info={Schedule:'Official match schedule and fixtures are not published yet. Contact the Sports In-Charge or check back soon.',['Rules & Regulations']:'Official tournament rules and regulations are not published yet. Contact the Sports In-Charge for participation details.'}
export default function Cricket(){
  const [open,setOpen]=useState(null)
  return <><Banner title="Underarm Cricket Tournament" tag="Compete. Sweat. Win." img={ball}><p className="crumb"><Link to="/">Home</Link> › Underarm Cricket Tournament</p></Banner>
  <div className="wrap page"><div className="info dark">{[['🏆','Tournament'],['👥','Team Event'],['📅','6 Days'],['📍','AIKTC']].map(([i,t])=><div key={t}><span>{i}</span>{t}</div>)}</div>
    <div className="row center"><button className="btn orange" onClick={()=>setOpen('Schedule')}>View Schedule</button><button className="btn ghost" onClick={()=>setOpen('Rules & Regulations')}>Rules & Regulations</button></div>
    <img className="big" src={img} alt="Cricket ball and bat on grass at sunset"/></div>
  {open&&<Modal label={open} onClose={()=>setOpen(null)}><h2>{open}</h2><p>{info[open]}</p></Modal>}</>
}
