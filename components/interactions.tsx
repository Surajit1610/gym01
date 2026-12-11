"use client";

import {useEffect,useRef,useState,type FormEvent,type KeyboardEvent} from "react";
import Image, {getImageProps} from "next/image";
import {AnimatePresence,motion,useReducedMotion} from "motion/react";
import {ArrowDown,ArrowRight,ArrowUpRight,Check,Menu,Pause,Play,Plus,X} from "lucide-react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {useGSAP} from "@gsap/react";
import {classNames,days,navigation,plans,programs,schedule,trainers,zones,faqs} from "../data/gym";
import {panelTransition,timing} from "../lib/motion";
import {Brand} from "./brand";
import {useTrialIntent} from "./trial-intent";

gsap.registerPlugin(useGSAP,ScrollTrigger);
const money=new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0});
const words="STRENGTH     ✦     DISCIPLINE     ✦     ENDURANCE     ✦     PROGRESS     ✦     CONSISTENCY     ✦     ";

export function Nav(){
 const dialog=useRef<HTMLDialogElement>(null);
 const {setIntent}=useTrialIntent();
 const [open,setOpen]=useState(false);
 const close=()=>dialog.current?.close();
 return <header className="nav">
  <div className="nav-inner container"><Brand/>
  <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(([label,href])=><a key={href} href={href}>{label}</a>)}</nav>
  <a className="button nav-cta" href="#trial" onClick={()=>setIntent(null)}>Book Free Trial <ArrowUpRight size={17}/></a>
  <button className="icon-button menu-button" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" onClick={()=>{dialog.current?.showModal();setOpen(true)}}><Menu/></button></div>
  <dialog id="mobile-menu" ref={dialog} onClose={()=>setOpen(false)} aria-label="Main menu">
   <AnimatePresence>{open&&<motion.div className="menu-panel" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={panelTransition}>
   <button className="icon-button" autoFocus aria-label="Close menu" onClick={close}><X/></button>
   <nav aria-label="Mobile navigation">{navigation.map(([label,href])=><a key={href} href={href} onClick={close}>{label}</a>)}</nav>
   <a className="button" href="#trial" onClick={()=>{setIntent(null);close();}}>Book Free Trial <ArrowUpRight size={18}/></a></motion.div>}</AnimatePresence>
  </dialog>
 </header>;
}

export function Hero(){
 const scope=useRef<HTMLElement>(null);
 const {setIntent}=useTrialIntent();
 const alt="Demonstration photograph of a man deadlifting a barbell";
 const {props:desktop}=getImageProps({src:"/images/hero.webp",alt,fill:true,sizes:"100vw",quality:88,loading:"eager",fetchPriority:"high"});
 const {props:mobile}=getImageProps({src:"/images/hero-mobile.webp",alt,fill:true,sizes:"100vw",quality:88});
 useGSAP(()=>{
  const media=gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)",()=>{
   const intro=gsap.timeline({defaults:{ease:"power3.out"}})
    .from(".hero-photo",{scale:1.065,duration:1.3,clearProps:"transform"})
    .from(".hero-line",{yPercent:105,skewY:4,duration:timing.reveal,stagger:timing.stagger,clearProps:"transform"},.04)
    .from(".hero-enter",{y:14,opacity:0,duration:.52,stagger:timing.stagger,clearProps:"all"},.33);
   const finish=window.setTimeout(()=>intro.progress(1),1400);
   return ()=>window.clearTimeout(finish);
  });
  return ()=>media.revert();
 },{scope});
 return <section id="home" className="hero" ref={scope} aria-labelledby="hero-heading">
  <picture>
   <source media="(max-width: 520px)" srcSet={mobile.srcSet} sizes={mobile.sizes}/>
   <img {...desktop} className="hero-photo"/>
  </picture>
  <div className="hero-shade"/>
  <div className="container hero-content">
    <p className="eyebrow hero-enter"><span className="dash"/> Strength &amp; conditioning club</p>
    <h1 id="hero-heading"><span><b className="hero-line">BUILD</b></span>{" "}<span><b className="hero-line">STRENGTH<span className="accent">.</span></b></span></h1>
    <p className="hero-copy hero-enter">Learn your first lift or build on years of training. Get stronger at your own pace.</p>
    <div className="actions hero-enter"><a className="button" href="#trial" onClick={()=>setIntent(null)}>Book a Free Trial <ArrowUpRight size={20}/></a><a className="hero-secondary" href="#membership">Explore memberships <ArrowRight size={16}/></a></div>
  </div>
  <div className="hero-end container"><a href="#about" aria-label="Scroll to About"><ArrowDown size={16}/> Scroll to explore</a><span>AI demonstration imagery</span></div>
 </section>;
}

export function Marquee(){
 const [paused,setPaused]=useState(false);
 return <div className="marquee"><span className="sr-only">Strength, discipline, endurance, progress, consistency</span><div className="marquee-window" aria-hidden="true"><div className="marquee-track" style={{animationPlayState:paused?"paused":undefined}}>{[0,1].map(i=><span key={i}>{words}{words}</span>)}</div></div><button className="marquee-toggle" aria-label={paused?"Play marquee":"Pause marquee"} onClick={()=>setPaused(!paused)}>{paused?<Play size={16}/>:<Pause size={16}/>}</button></div>;
}

export function Programs(){
 const [active,setActive]=useState(0);
 const reduced=useReducedMotion();
 const {setIntent}=useTrialIntent();
 return <div className="program-list" aria-label="Training programs">
 {programs.map((program,index)=>{
  const selected=active===index;
  const panelId="program-detail-"+index;
  return <div key={program.name} className="program-entry">
   <h3><button type="button" id={"program-button-"+index} aria-expanded={selected} aria-controls={panelId} onClick={()=>setActive(index)}>
    <span className="index">{String(index+1).padStart(2,"0")}</span><span>{program.name}</span>{selected?<Check aria-hidden="true" size={20}/>:<Plus aria-hidden="true" size={20}/>}
   </button></h3>
   <div id={panelId} hidden={!selected} role="region" aria-labelledby={"program-button-"+index} className="program-feature">
    {selected&&<motion.div initial={index===0||reduced?false:{opacity:.5}} animate={{opacity:1}} transition={panelTransition} className="program-detail">
     <div className="program-image"><Image src={"/images/"+program.image+".webp"} alt="" fill quality={88} sizes="(max-width: 820px) 94vw, 55vw"/></div>
     <div className="program-caption"><p className="eyebrow">{program.level}</p><p>{program.description}</p><a href="#trial" onClick={()=>setIntent({kind:"program",name:program.name})} className="text-link">Try {program.name.toLowerCase()} <ArrowUpRight size={17}/></a></div>
    </motion.div>}
   </div>
  </div>;
 })}
 </div>;
}

export function Tour(){
 const scope=useRef<HTMLDivElement>(null);
 const [active,setActive]=useState(0);
 useGSAP(()=>{
  const media=gsap.matchMedia();
  media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)",()=>{
   const wrapper=scope.current;
   if(!wrapper)return;
   wrapper.classList.add("tour-pinned");
   const slides=gsap.utils.toArray<HTMLElement>(".tour-slide",wrapper);
   gsap.set(slides.slice(1),{autoAlpha:0});
   const timeline=gsap.timeline({scrollTrigger:{
    trigger:wrapper,start:"top 76px",end:"+=100%",pin:true,scrub:true,invalidateOnRefresh:true,
    onUpdate:({progress})=>setActive(progress<.32?0:progress<.70?1:2),
   }});
   slides.slice(1).forEach((slide,i)=>{
    const start=i+.7;
    timeline.to(slide,{autoAlpha:1,duration:.28,ease:"none"},start)
     .set(slides[i],{autoAlpha:0},start+.28);
   });
   timeline.to({}, {duration:.65});
   return ()=>wrapper.classList.remove("tour-pinned");
  });
  return ()=>media.revert();
 },{scope});
 return <div ref={scope} className="tour-stage">
  {zones.map((zone,i)=><article className={"tour-slide tour-slide-"+i} key={zone.name}>
   <div className="tour-photo"><Image src={"/images/"+zone.image+".webp"} alt="" fill quality={88} sizes="100vw"/></div>
   <div className="tour-shade"/>
   <div className="container tour-caption"><div><p className="eyebrow">Zone 0{i+1} / 0{zones.length}</p><h3>{zone.name}</h3><p>{zone.description}</p></div></div>
  </article>)}
  <ol className="tour-progress" aria-label="Gym tour progress">{zones.map((zone,index)=><li key={zone.name} aria-current={active===index?"step":undefined}><span>0{index+1}</span> {zone.name}</li>)}</ol>
 </div>;
}

function ScheduleDays({active,onChange}:{active:number;onChange:(index:number)=>void}){
 const options=days;
 const tabId="day";
 const onKey=(event:KeyboardEvent<HTMLButtonElement>,i:number)=>{
  const offsets:Record<string,number>={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:options.length-1};
  if(!(event.key in offsets))return;
  event.preventDefault();
  const next=(offsets[event.key]+options.length)%options.length;
  onChange(next);
  document.getElementById(tabId+"-"+next)?.focus();
 };
 return <div className="selector" role="tablist" aria-label="Class day">{options.map((option,i)=><button key={option} id={tabId+"-"+i} type="button" role="tab" aria-selected={active===i} aria-controls={tabId+"-panel"} tabIndex={active===i?0:-1} onClick={()=>onChange(i)} onKeyDown={event=>onKey(event,i)}>{option}</button>)}</div>;
}

export function Membership(){
 const {intent,setIntent}=useTrialIntent();
 return <>
  <ul className="plan-comparison" aria-label="Sample membership prices">
   {plans.map(plan=><li key={plan.name} className={intent?.kind==="plan"&&intent.name===plan.name?"plan-selected":undefined}>
    <div><h3>{plan.name}</h3><p>{plan.term} access</p></div>
    <p className="plan-total"><data value={plan.price}>{money.format(plan.price)}</data><span>Sample total</span></p>
    <a href="#trial" className="plan-link" onClick={()=>setIntent({kind:"plan",name:plan.name})}>Enquire <span className="sr-only">about {plan.name.toLowerCase()} membership</span><ArrowUpRight size={17}/></a>
   </li>)}
  </ul>
  <p className="membership-terms"><strong>Sample inclusions</strong><span>Gym floor and equipment access. Ask separately about personal training. Class access, taxes and fees are pending confirmation.</span></p>
 </>;
}

export function Schedule(){
 const [active,setActive]=useState(0);
 return <><ScheduleDays active={active} onChange={setActive}/>
 <div id="day-panel" role="tabpanel" aria-labelledby={"day-"+active} tabIndex={0}>
 <motion.ul key={active} initial={{opacity:.55}} animate={{opacity:1}} transition={panelTransition} className="schedule-list">{schedule[active].map(([p,time,duration,coach])=><li key={time}><time>{time} IST</time><div className="schedule-class"><strong>{classNames[p]}</strong><small>{programs[p].name}</small></div><span>{duration} min</span><span>{trainers[coach].specialty} coach</span></li>)}</motion.ul>
 </div></>;
}

export function TrialForm(){
 const {intent,setIntent}=useTrialIntent();
 const [interest,setInterest]=useState("");
 const [result,setResult]=useState("");
 const [phoneError,setPhoneError]=useState("");
 const [minDate,setMinDate]=useState("");
 useEffect(()=>{
  setMinDate(new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date()));
 },[]);
 useEffect(()=>{
  setInterest(intent?.kind==="program"?intent.name:"");
  setResult("");
 },[intent]);
 function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  const data=new FormData(event.currentTarget);
  const number=String(data.get("phone")).replace(/[\s()-]/g,"");
  if(!/^(?:(?:\+91|91|0))?[6-9][0-9]{9}$/.test(number)){
   setPhoneError("Enter a valid 10-digit Indian mobile number.");
   event.currentTarget.querySelector<HTMLInputElement>("#phone")?.focus();
   return;
  }
  setPhoneError("");
  setResult("Your details passed validation. This demonstration did not send a request or book a visit.");
 }
 return <form className="trial-form" onSubmit={submit} onChange={()=>setResult("")}>
 {intent&&<div className="trial-intent"><p><strong>{intent.kind==="plan"?"Membership inquiry":"Trial interest"}</strong><span>{intent.name}{intent.kind==="plan"?" membership":""}</span></p><button type="button" onClick={()=>setIntent(null)} aria-label="Clear selected interest">Clear <X size={15}/></button></div>}
 {intent?.kind==="plan"&&<input type="hidden" name="membership" value={intent.name}/>}
 <label>Full name<input name="name" autoComplete="name" required maxLength={100}/></label>
 <label>Indian mobile number<input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={20} placeholder="+91" aria-invalid={!!phoneError} aria-describedby={phoneError?"phone-error":undefined} onChange={()=>setPhoneError("")}/>{phoneError&&<span id="phone-error" className="field-error">{phoneError}</span>}</label>
 <label>Email <span>(optional)</span><input name="email" type="email" autoComplete="email"/></label>
 <label>Preferred visit date<input name="date" type="date" min={minDate||undefined} required/></label>
 <label>Preferred time <span>(IST)</span><select name="time" defaultValue="" required><option value="" disabled>Select a time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label>
 <label>Fitness interest <span>(optional)</span><select id="interest" name="interest" value={interest} onChange={event=>{
  const program=programs.find(({name})=>name===event.currentTarget.value);
  setInterest(event.currentTarget.value);
  if(intent?.kind==="program")setIntent(program?{kind:"program",name:program.name}:null);
 }}><option value="">Select an interest</option>{programs.map(({name})=><option key={name}>{name}</option>)}</select></label>
 <div className="form-end"><button className="button" type="submit" disabled={!minDate}>Preview trial request <ArrowUpRight size={18}/></button><p role="status">{result}</p></div>
 </form>;
}

export function FAQ(){
 const [active,setActive]=useState<number|null>(0);
 const reduced=useReducedMotion();
 return <div className="faq-list">{faqs.map(([question,answer],i)=><div key={question} className="faq-item">
 <h3><button type="button" aria-expanded={active===i} aria-controls={"answer-"+i} onClick={()=>setActive(active===i?null:i)}>{question}<Plus aria-hidden="true" size={21}/></button></h3>
 <motion.div className="faq-answer" id={"answer-"+i} aria-hidden={active!==i} initial={false} animate={{height:active===i?"auto":0,opacity:active===i?1:0}} transition={reduced?{duration:0}:panelTransition}><p>{answer}</p></motion.div>
 </div>)}</div>;
}
