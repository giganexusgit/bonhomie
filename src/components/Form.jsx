import {useState} from 'react'
import {send} from '../api'
// fields: [name, label, type, opts?]
export default function Form({fields,path,action,done,grid,btn='btn orange',onField}){
  const [v,setV]=useState({}),[err,setErr]=useState({}),[status,setStatus]=useState(null),[busy,setBusy]=useState(false),[show,setShow]=useState(false)
  const set=(n,val)=>{setV(prev=>{const next={...prev,[n]:val};return onField?onField(n,val,next):next})}
  const check=()=>Object.fromEntries(fields.flatMap(([n,l,t,o])=>{
    const x=String(v[n]||'').trim()
    const m=!x?(t==='select'||t==='radio'?`Select ${l.toLowerCase()}.`:`Enter your ${l.toLowerCase()}.`)
      :t==='email'&&!/^\S+@\S+\.\S+$/.test(x)?'Enter a valid email address.'
      :n==='password'&&path!=='/login'&&!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(v[n])?'Use 8 or more characters with a letter and a number.'
      :n==='confirm'&&v[n]!==v.password?'Passwords do not match.'
      :n==='phone'&&!/^\d{10,}$/.test(x.replace(/\D/g,''))?'Enter a valid 10-digit phone number.'
      :(n==='admission_year'||n==='expected_passout_year')&&!/^\d{4}$/.test(x)?'Enter a 4-digit year.'
      :o?.validate?o.validate(x,v):''
    return m?[[n,m]]:[]}))
  const submit=async e=>{
    e.preventDefault();setStatus(null);const found=check();setErr(found)
    if(Object.keys(found).length) return
    setBusy(true)
    try{await send(path,v);setStatus(['ok',done]);setV({})}catch(x){setStatus(['bad',x.message])}
    setBusy(false)
  }
  return <form className={grid?'form grid2':'form'} noValidate onSubmit={submit}>
    {fields.map(([n,l,t,o={}])=>{
      const p={id:n,value:v[n]||'',onChange:e=>set(n,e.target.value),'aria-invalid':!!err[n]}
      const cls=o.full?'full':''
      if(t==='radio') return <fieldset key={n} className={`radios ${cls}`}><legend>{l}</legend>
        <div>{o.options.map(opt=><label key={opt}><input type="radio" name={n} value={opt} checked={v[n]===opt} onChange={e=>set(n,e.target.value)}/>{opt}</label>)}</div>
        {err[n]&&<small role="alert">{err[n]}</small>}</fieldset>
      return <label key={n} htmlFor={n} className={cls}>{l}
        {t==='area'?<textarea rows="4" {...p}/>
          :t==='select'?<select {...p} disabled={o.disabled}><option value="">{o.placeholder||`Select ${l}`}</option>{(o.options||[]).map(([val,txt])=><option key={val} value={val}>{txt}</option>)}</select>
          :t==='password'?<span className="pw"><input type={show?'text':'password'} {...p}/><button type="button" onClick={()=>setShow(!show)}>{show?'Hide':'Show'}</button></span>
          :<input type={t} readOnly={o.readOnly} placeholder={o.placeholder} {...p}/>}
        {err[n]&&<small role="alert">{err[n]}</small>}</label>})}
    <button className={`${btn} full`} disabled={busy}>{busy?'Please wait…':action}</button>
    {status&&<p role="status" className={`${status[0]} full`}>{status[1]}</p>}
  </form>
}
