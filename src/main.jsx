import {createRoot} from 'react-dom/client'
import {BrowserRouter,Routes,Route,useLocation} from 'react-router-dom'
import {motion,MotionConfig} from 'motion/react'
import {useLayoutEffect} from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Cricket from './pages/Cricket'
import Glimpse from './pages/Glimpse'
import Auth from './pages/Auth'
import Help from './pages/Help'
import './styles/global.css'
function App(){
  const {pathname}=useLocation()
  useLayoutEffect(()=>{window.scrollTo({top:0,left:0,behavior:'instant'})},[pathname])
  return <><Navbar/><motion.main key={pathname} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.35}}>
    <Routes><Route path="/" element={<Home/>}/>
    <Route path="/events/underarm-cricket" element={<Cricket/>}/>
    <Route path="/glimpse/photos" element={<Glimpse key="p" type="photos"/>}/>
    <Route path="/glimpse/videos" element={<Glimpse key="v" type="videos"/>}/>
    <Route path="/login" element={<Auth key="l"/>}/>
    <Route path="/register" element={<Auth key="r" register/>}/>
    <Route path="/help" element={<Help/>}/>
    <Route path="*" element={<Home/>}/>
    </Routes></motion.main><Footer/></>
}
createRoot(document.getElementById('root')).render(<MotionConfig reducedMotion="user"><BrowserRouter><App/></BrowserRouter></MotionConfig>)
