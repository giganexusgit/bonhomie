import {useState} from 'react'
import {Link} from 'react-router-dom'
import Aurora from '../components/bits/Aurora'
import Form from '../components/Form'
import Logo from '../components/Logo'
import hero from '../assets/09_gallery_concert_crowd.jpg'
const schools={
  SOP:{program:'Pharmacy',departments:['Diploma Pharmacy','Degree Pharmacy'],years:['1','2','3','4']},
  SOET:{program:'Engineering',departments:['CO','AIML','DS','ECS','CE','ME','ECE','EE','BSC IT'],years:['1','2','3','4']},
  SOA:{program:'Architecture',departments:['Diploma Architecture','Degree Architecture'],years:['1','2','3','4','5']},
}
const email=['email','Email Address','email'],pw=['password','Password','password']
export default function Auth({register}){
  const [forgot,setForgot]=useState(false),[school,setSchool]=useState('')
  const cfg=schools[school]
  const regFields=[
    ['name','Full Name','text',{full:true}],
    ['email','Email','email',{full:true}],
    pw,
    ['confirm','Confirm Password','password'],
    ['school','School','select',{placeholder:'Select School',options:Object.keys(schools).map(k=>[k,k])}],
    ['program','Program','text',{readOnly:true,placeholder:'Select school first'}],
    ['department','Department','select',{placeholder:'Select Department',disabled:!cfg,options:(cfg?.departments||[]).map(d=>[d,d])}],
    ['year_of_study','Year of Study','select',{placeholder:'Select Year',disabled:!cfg,options:(cfg?.years||[]).map(y=>[y,`Year ${y}`])}],
    ['roll_number','Roll Number','text'],
    ['phone','Phone','tel'],
    ['admission_year','Admission Year','text',{placeholder:'e.g. 2023'}],
    ['expected_passout_year','Expected Passout','text',{placeholder:'e.g. 2027'}],
    ['gender','Gender','radio',{full:true,options:['Male','Female','Other']}],
  ]
  const onField=(n,val,next)=>{
    if(n!=='school') return next
    setSchool(val)
    return {...next,program:schools[val]?.program||'',department:'',year_of_study:''}
  }
  return <section className="auth dark" style={{backgroundImage:`linear-gradient(#07152fcc,#07152fee),url(${hero})`}}>
    <div className="aurora" aria-hidden="true"><Aurora colorStops={['#1769FF','#FF941F','#1769FF']} amplitude={.8} speed={.5}/></div>
    <div className={`card${register?' wide':''}`}><Logo/><h1>{register?'Create your account':'Sign In'}</h1><p>{register?'Join the Bonhomie family':'Welcome back! Please sign in to continue'}</p>
      <Form key={String(!!register)} path={register?'/register':'/login'} action={register?'Create Account':'Sign In'} done={register?'Account created. You can now sign in.':'Signed in.'}
        grid={register} btn={register?'btn blue':'btn orange'} onField={register?onField:undefined} fields={register?regFields:[email,pw]}/>
      {!register&&<button className="link" onClick={()=>setForgot(true)}>Forgot Password?</button>}
      {forgot&&!register&&<p role="status">Password reset isn’t available yet. Please contact us through the <Link className="link" to="/help">Help page</Link>.</p>}
      <p>{register?'Already have an account? ':'Don’t have an account? '}<Link className="link" to={register?'/login':'/register'}>{register?'Sign in':'Register'}</Link></p></div></section>
}
