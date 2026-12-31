import BlurText from './bits/BlurText'
import hero from '../assets/01_home_hero_concert.jpg'
export default ({title,tag,img=hero,children})=><section className="banner dark"><img src={img} alt=""/><div className="wrap">{children}
  <div role="heading" aria-level="1" aria-label={title} className="title"><BlurText text={title} delay={100} trigger="load"/></div><p className="tag">{tag}</p></div></section>
