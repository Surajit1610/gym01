import Image from "next/image";
import {ArrowUpRight,Clock3,MapPin,Phone,MessageCircle} from "lucide-react";
import {Brand} from "../components/brand";
import {FAQ,Hero,Marquee,Membership,Nav,Programs,Schedule,Tour,TrialForm} from "../components/interactions";
import {TrialIntentProvider,TrialLink} from "../components/trial-intent";
import {contact,navigation,programs,trainers} from "../data/gym";

function Label({children}:{children:React.ReactNode}){
 return <p className="eyebrow section-label"><span className="dash"/>{children}</p>;
}

export default function Home(){
 return <TrialIntentProvider>
 <a className="skip-link" href="#main-content">Skip to content</a>
 <Nav/>
 <main id="main-content">
  <Hero/>
  <Marquee/>
  <section id="about" className="section container grid12 about">
   <div className="about-copy"><Label>The club</Label><h2>Room to train.</h2><p>Get familiar with the gym floor, find the right equipment for your session and work at your own pace.</p><a href="#tour" className="text-link">See the training floor <ArrowUpRight size={18}/></a></div>
   <figure className="about-photo photo"><Image src="/images/interior.webp" alt="Illustrative gym floor with racks and free weights" fill quality={88} sizes="(max-width: 820px) 94vw, 60vw"/><figcaption>Illustrative facility</figcaption></figure>
  </section>
  <section id="programs" className="section surface"><div className="container">
   <div className="section-head"><div><Label>Program preview · Demo</Label><h2>Training programs</h2></div><p>Compare six ways to train and find a session that fits your experience.</p></div>
   <Programs/>
  </div></section>
  <section id="tour" className="tour">
   <div className="section container section-head"><div><Label>Facility preview · Demo</Label><h2>Inside Ironform</h2></div><p>Take a look around the three training zones before planning a visit.</p></div>
   <Tour/>
   <div className="container tour-end"><TrialLink className="button">Plan a visit <ArrowUpRight size={18}/></TrialLink><a className="text-link" href="#contact">Club location &amp; hours <ArrowUpRight size={17}/></a></div>
  </section>
  <section id="trainers" className="section container">
   <div className="section-head"><div><Label>Coaching · Demo profiles</Label><h2>Learn the lift.</h2></div><p>See how a coach can help with setup, technique and choosing a starting point. Trainer identities and credentials are pending.</p></div>
   <div className="coach-grid">
    <figure className="coach-scene photo"><Image src="/images/coach-session.webp" alt="Demonstration image of a trainer guiding a member through a kettlebell setup" fill quality={88} sizes="(max-width: 820px) 94vw, 55vw"/><figcaption className="photo-label">Demonstration coaching session</figcaption></figure>
    <div className="coach-roster">{trainers.map(trainer=><article key={trainer.specialty}><div className="coach-photo photo"><Image src={"/images/"+trainer.image+".webp"} alt="" fill quality={88} sizes="112px"/></div><div><h3>{trainer.specialty}</h3><p>{trainer.bio}</p></div></article>)}</div>
   </div>
  </section>
  <section className="community photo" aria-labelledby="community-title">
   <Image src="/images/group.webp" alt="Illustrative group fitness session" fill quality={88} sizes="100vw"/>
   <div className="community-shade"/>
   <div className="container community-content"><Label>Group training</Label><h2 id="community-title">Set your own pace.</h2><p>Train alongside others with room to adapt the session to your experience.</p></div>
  </section>
  <section id="membership" className="section membership"><div className="container"><div className="section-head"><div><Label>Sample prices in INR</Label><h2>Memberships</h2></div><p>Compare the total for each term, then enquire about the plan that suits you.</p></div><Membership/></div></section>
  <section id="schedule" className="section container"><div className="section-head"><div><Label>Demo timetable · IST</Label><h2>Class schedule</h2></div><p>Choose a day to see example studio classes, times and durations.</p></div><Schedule/></section>
  <section id="trial" className="section surface trial"><div className="container grid12">
   <div className="trial-copy"><Label>Demo booking form</Label><h2>Plan your free trial</h2><p>Choose a preferred visit date and time. Your details stay on this page and the demo does not reserve a slot.</p></div>
   <TrialForm/>
  </div></section>
  <section className="section container grid12 faq"><div className="faq-copy"><h2>First-visit FAQs</h2></div><FAQ/></section>
  <section id="contact" className="section surface"><div className="container grid12 contact">
   <div className="contact-copy"><h2>Location &amp; hours</h2></div>
   <address className="contact-list">
    <p><MapPin size={20}/><span><strong>Address</strong>{contact.address??"Address pending confirmation"}</span>{contact.directions&&<a href={contact.directions}>Directions</a>}</p>
    <p><Clock3 size={20}/><span><strong>Opening hours</strong>{contact.hours??"Hours pending confirmation"}</span></p>
    <p><Phone size={20}/><span><strong>Call the club</strong>{contact.phone?<a href={"tel:"+contact.phone}>{contact.phone}</a>:"Phone number pending"}</span></p>
    <p><MessageCircle size={20}/><span><strong>WhatsApp</strong>{contact.whatsapp?<a href={contact.whatsapp}>Message the club</a>:"WhatsApp number pending"}</span></p>
   </address>
  </div></section>
  <section className="closing"><div className="container"><h2>START WITH ONE SESSION.</h2><TrialLink className="button button-dark">Book a Free Trial <ArrowUpRight size={19}/></TrialLink></div></section>
 </main>
 <footer className="footer"><div className="container"><Brand footer/>
  <div className="footer-grid"><div><h2>Explore</h2>{navigation.map(([text,href])=><a key={href} href={href}>{text}</a>)}<a href="#schedule">Class schedule</a></div><div><h2>Training programs</h2>{programs.map(item=><a key={item.name} href="#programs">{item.name}</a>)}</div><div><h2>Visit the club</h2><p>{contact.address??"Location pending"}</p><p>{contact.hours??"Hours pending"}</p><p>{contact.instagram?<a href={contact.instagram}>Instagram</a>:"Social profiles pending"}</p><a href="#contact">Contact details</a></div><div><details><summary>Privacy</summary><p>This homepage is a demonstration. Trial details are used for validation in your browser. They are never transmitted or stored by the form.</p></details><p>AI-generated demonstration imagery appears throughout this site.</p></div></div>
  <div className="footer-end"><span>© {new Date().getFullYear()} IRONFORM FITNESS</span><a href="#home">Back to top ↑</a></div>
 </div></footer>
 </TrialIntentProvider>;
}
