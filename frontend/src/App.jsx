import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X, Snowflake, Cpu, Trophy, Music2, Instagram, Youtube, Send, CheckCircle2, Users, Layers3, Sparkles } from 'lucide-react';

const API = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000/api';
const fallback = {
  name:'SNOWFLAKE',
  tagline:'Built on talent. Driven by creativity. Moving forward together.',
  description:'A multi-division company bringing technology, football and music together under one organisation.',
  departments:[
    {name:'Snowflake Tech',category:'Technology',description:'A technology division focused on digital products, software and practical innovation.'},
    {name:'Snowflake Football',category:'Football',description:'A football division dedicated to building opportunities, developing talent and growing the game.'},
    {name:'Snowflake Music',category:'Music & Entertainment',description:'The music division operating Snowflake Records and supporting its signed talent.'}
  ],
  leadership:[
    {name:'Kelvin Kiprono',role:'Chief Executive Officer'},
    {name:'Duane Omondi',role:'Chief Production Officer'},
    {name:'Valentine Mutugi',role:'Personal Assistant'},
    {name:'Chrispus Kamando',role:'Logistics'},
    {name:'Larry Enene',role:'Chief Financial Officer'},
    {name:'Luka Salu',role:'Chief Legal Officer'}
  ],
  label:'Snowflake Records',
  group:{name:'Water Benders',description:'A music group signed to Snowflake Records.',artists:['2K','Duan.3','9inety9ine','Kamando']}
};
const icons = [Cpu,Trophy,Music2];

function App(){
  const [data,setData] = useState(fallback);
  const [menu,setMenu] = useState(false);
  const [form,setForm] = useState({name:'',email:'',department:'',message:''});
  const [status,setStatus] = useState('');
  const [sending,setSending] = useState(false);

  useEffect(()=>{ fetch(API+'/').then(r=>{if(!r.ok) throw new Error(); return r.json()}).then(setData).catch(()=>{}); },[]);
  const closeMenu=()=>setMenu(false);
  async function submit(e){
    e.preventDefault(); setSending(true); setStatus('');
    try{
      const res=await fetch(API+'/enquiries/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)});
      const body=await res.json();
      if(!res.ok) throw new Error(body.message?.[0] || body.email?.[0] || body.detail || 'Could not send your enquiry.');
      setStatus('Thanks â€” your enquiry has been received.'); setForm({name:'',email:'',department:'',message:''});
    }catch(err){setStatus(err.message==='Failed to fetch'?'The contact service is unavailable. Please try again later.':err.message);}
    finally{setSending(false);}
  }

  return <div>
    <header className="nav-wrap"><nav className="nav container">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark"><Snowflake size={21}/></span><span>SNOWFLAKE<span className="brand-dot">.</span></span></a>
      <button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button>
      <div className={`nav-links ${menu?'open':''}`}>
        <a href="#divisions" onClick={closeMenu}>Divisions</a><a href="#about" onClick={closeMenu}>About</a><a href="#leadership" onClick={closeMenu}>Leadership</a><a href="#records" onClick={closeMenu}>Records</a><a href="#grocery" onClick={closeMenu}>Grocery</a>
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Get in touch <ArrowUpRight size={16}/></a>
      </div>
    </nav></header>

    <main id="home">
      <section className="hero">
        <div className="hero-glow"></div><div className="container hero-inner">
          <div className="eyebrow"><span className="eyebrow-line"></span> INDEPENDENT. MULTIDISCIPLINARY. FORWARD-THINKING.</div>
          <h1>Different worlds.<br/><span>One vision.</span></h1>
          <p className="hero-copy">{data.tagline}</p>
          <div className="hero-actions"><a className="button button-light" href="#divisions">Explore Snowflake <ArrowUpRight size={17}/></a><a className="text-link" href="#about">Discover who we are <span>â†—</span></a></div>
          <div className="hero-bottom"><span>TECHNOLOGY</span><i></i><span>FOOTBALL</span><i></i><span>MUSIC & CULTURE</span></div>
        </div>
        <div className="hero-orbit orbit-one"></div><div className="hero-orbit orbit-two"></div>
      </section>

      <section className="intro section" id="about"><div className="container intro-grid">
        <div><div className="kicker">01 / WHO WE ARE</div><h2>A company built<br/>around <em>possibility.</em></h2></div>
        <div className="intro-text"><p>{data.description}</p><p>Across three distinct departments, Snowflake brings together people, ideas and creative energy to build meaningful work and lasting opportunities.</p><a className="under-link" href="#leadership">Meet the people behind it <ArrowUpRight size={16}/></a></div>
      </div></section>

      <section className="divisions section" id="divisions"><div className="container">
        <div className="section-head"><div><div className="kicker">02 / OUR DEPARTMENTS</div><h2>Three divisions.<br/><em>Shared ambition.</em></h2></div><p>Each department has its own focus, united by the Snowflake name and a common drive to move forward.</p></div>
        <div className="division-grid">{data.departments.map((d,i)=>{const Icon=icons[i]||Layers3;return <article className={`division-card card-${i}`} key={d.name}>
          <div className="card-top"><span>0{i+1}</span><Icon size={25}/></div><div><div className="card-category">{d.category}</div><h3>{d.name}</h3><p>{d.description}</p></div><a href={i===2?'#records':'#contact'} className="circle-arrow" aria-label={`Explore ${d.name}`}><ArrowUpRight/></a>
        </article>})}</div>
      </div></section>

      <section className="statement"><div className="container statement-inner"><Sparkles size={22}/><p>We don't fit into one lane.<br/><span>We create our own.</span></p><div className="statement-caption">THE SNOWFLAKE APPROACH</div></div></section>

      <section className="leadership section" id="leadership"><div className="container">
        <div className="section-head"><div><div className="kicker">03 / THE PEOPLE</div><h2>Leadership &<br/><em>operations.</em></h2></div><p>A team with different responsibilities, working together to guide the company and its departments.</p></div>
        <div className="people-grid">{data.leadership.map((p,i)=><div className="person" key={p.name}><div className="person-number">0{i+1}</div><div><h3>{p.name}</h3><p>{p.role}</p></div><span className="person-arrow">â†—</span></div>)}</div>
      </div></section>

      <section className="records section" id="records"><div className="container records-grid">
        <div className="records-copy"><div className="kicker">04 / SNOWFLAKE MUSIC</div><div className="label-pill"><Music2 size={14}/> THE RECORD LABEL</div><h2>Sound has<br/>a <em>home.</em></h2><h3>{data.label}</h3><p>Snowflake Music is the company's music division, with Snowflake Records as its record label â€” supporting artists and bringing creative work to audiences.</p><a href="#contact" className="button button-light">Work with the label <ArrowUpRight size={17}/></a></div>
        <div className="artist-panel"><div className="artist-panel-top"><span>ON THE ROSTER</span><span>SNOWFLAKE RECORDS / 001</span></div><div className="group-name">{data.group.name}<span>Â®</span></div><p className="group-desc">{data.group.description}</p><div className="artist-list">{data.group.artists.map((a,i)=><div className="artist" key={a}><span className="artist-index">0{i+1}</span><strong>{a}</strong><span className="artist-type">ARTIST</span></div>)}</div><div className="roster-foot"><span><Users size={15}/> FOUR ARTISTS</span><span>WATER BENDERS</span></div>
          <a className="water-benders-link" href="https://youtube.com/@waterbenders-v3x?si=He-iAn07GKz80QoS" target="_blank" rel="noreferrer">
            Watch Water Benders on YouTube <ArrowUpRight size={17}/>
          </a>
        </div>
      </div></section>

      <section className="grocery-section section" id="grocery">
        <div className="container grocery-grid">
          <div className="grocery-copy">
            <div className="kicker">05 / SNOFLAKE GROCERY</div>
            <h2>Everyday groceries.<br/><em>Delivered.</em></h2>
            <p>
              Snoflake Grocery makes everyday shopping easier. Browse groceries,
              place your order and get your items delivered to your doorstep.
            </p>
            <p className="grocery-location">Proudly serving Machakos.</p>
          </div>

          <div className="grocery-access">
            <div className="grocery-access-heading">
              <span>SHOP WITH SNOFLAKE</span>
              <span>GROCERY DELIVERY</span>
            </div>

            <a className="grocery-link" href="https://expo.dev/accounts/snowflake-2k/projects/mobile/builds/c38bba69-4872-4916-9da1-ccc05c58ed0e" target="_blank" rel="noreferrer">
              <span className="grocery-link-icon">01</span>
              <span className="grocery-link-text">
                <strong>Download Android App</strong>
                <small>Install the Snoflake app on your Android phone.</small>
              </span>
              <ArrowUpRight size={21}/>
            </a>

            <a className="grocery-link" href="https://snoflake-web.onrender.com" target="_blank" rel="noreferrer">
              <span className="grocery-link-icon">02</span>
              <span className="grocery-link-text">
                <strong>Open Grocery Web App</strong>
                <small>Shop directly from your browser.</small>
              </span>
              <ArrowUpRight size={21}/>
            </a>

            <div className="grocery-access-footer">
              SNOFLAKE GROCERY · SIMPLE SHOPPING, DELIVERED
            </div>
          </div>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="container contact-grid">
          <div className="contact-details">
            <div className="kicker">06 / START A CONVERSATION</div>
            <h2>Let's make<br/><em>something happen.</em></h2>
            <p className="contact-copy">
              For partnerships, enquiries, collaborations or general information,
              get in touch with the Snowflake team.
            </p>

            <div className="contact-info">
              <a className="contact-item" href="tel:+254797300631">
                <span className="contact-item-label">CALL US</span>
                <strong>0797 300 631</strong>
                <span className="contact-item-action">Tap to call</span>
              </a>

              <a className="contact-item" href="mailto:snowflake102k@gmail.com">
                <span className="contact-item-label">EMAIL US</span>
                <strong>snowflake102k@gmail.com</strong>
                <span className="contact-item-action">Send an email</span>
              </a>

              <a className="contact-item" href="https://wa.me/254797300631" target="_blank" rel="noreferrer">
                <span className="contact-item-label">WHATSAPP</span>
                <strong>Chat with Snowflake</strong>
                <span className="contact-item-action">Start a conversation</span>
              </a>

              <a className="contact-item" href="https://www.google.com/maps/search/?api=1&query=Athi+River%2C+Kenya" target="_blank" rel="noreferrer">
                <span className="contact-item-label">OUR LOCATION</span>
                <strong>Athi River, Kenya</strong>
                <span className="contact-item-action">View on Google Maps</span>
              </a>
            </div>

            <div className="contact-note">
              <span className="note-dot"></span>
              Your message goes to the Snowflake enquiry desk.
            </div>
          </div>

          <form className="contact-form" onSubmit={submit}>
            <label>
              Your name
              <input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Full name"/>
            </label>

            <label>
              Email address
              <input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/>
            </label>

            <label>
              Department
              <select value={form.department} onChange={e=>setForm({...form,department:e.target.value})}>
                <option value="">Select a department</option>
                <option>Snowflake Tech</option>
                <option>Snowflake Football</option>
                <option>Snowflake Music</option>
                <option>General</option>
              </select>
            </label>

            <label>
              Message
              <textarea required minLength="10" rows="4" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell us what you have in mind..."/>
            </label>

            <button className="button button-light submit" disabled={sending}>
              {sending?'Sending...':'Send enquiry'} <Send size={16}/>
            </button>

            {status&&<p className="form-status" role="status">{status}</p>}
          </form>
        </div>
      </section>
    </main>
    <footer><div className="container footer-main"><a className="brand" href="#home"><span className="brand-mark"><Snowflake size={20}/></span><span>SNOWFLAKE<span className="brand-dot">.</span></span></a><p>Built on talent. Driven by creativity.</p><a href="#home" className="back-top">BACK TO TOP â†‘</a></div><div className="container footer-bottom"><span>Â© {new Date().getFullYear()} Snowflake. All rights reserved.</span><span>TECH Â· FOOTBALL Â· MUSIC</span></div></footer>
  </div>
}
export default App;
