import {useEffect,useRef} from 'react'
export default function Modal({label,onClose,children}){
  const ref=useRef()
  useEffect(()=>{ref.current.showModal()},[])
  return <dialog ref={ref} aria-label={label} onClose={onClose} onClick={e=>e.target===ref.current&&ref.current.close()}>
    <div className="box-in"><button className="icon close" aria-label="Close" onClick={()=>ref.current.close()}>✕</button>{children}</div></dialog>
}
