import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Moon, Sun, Menu, X, Play, Code2, Palette, Clapperboard, Globe, Smartphone, Sparkles, Github, ExternalLink, Mail, MessageCircle, Instagram } from 'lucide-react';
import './styles.css';

const roles = ['Digital Creator', 'Creative Developer', 'Video Editor', 'Visual Designer', 'Web Experience Builder'];
const skillGroups = [
  { icon: Palette, title: 'Design & Visuals', color: '#a78bfa', skills: ['Graphic Design', 'Brand Identity', 'Logo Design', 'Poster Design', 'Social Media Creatives', 'Typography', 'Layout & Composition', 'Visual Storytelling', 'Canva'] },
  { icon: Clapperboard, title: 'Video & Motion', color: '#fb923c', skills: ['Video Editing', 'Cinematic Colour Grading', 'Reels & Shorts', 'Transitions & Motion', 'Sound Design', 'CapCut', 'Adobe Premiere Pro', 'Promotional Videos'] },
  { icon: Code2, title: 'Web & Development', color: '#38bdf8', skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Responsive Web Design', 'UI Implementation', 'Vite', 'Node.js', 'Progressive Web Apps'] },
  { icon: Globe, title: 'Digital & Growth', color: '#34d399', skills: ['Digital Marketing', 'Social Media Management', 'Content Strategy', 'Content Creation', 'Campaign Creatives', 'YouTube Content', 'Basic SEO', 'Brand Communication'] },
  { icon: Smartphone, title: 'Tools & Workflow', color: '#f472b6', skills: ['Figma', 'Photoshop', 'Illustrator', 'GitHub', 'Vercel', 'VS Code', 'AI-assisted Workflows', 'Presentation Design'] }
];
const doors = [
  { name: 'Visual Design', c: '#8068e8', pts: ['Brand identity & logos', 'Posters and campaign creatives', 'Social media design', 'Typography and layouts'], t: 'Visuals with a clear identity, strong hierarchy and a memorable finish.' },
  { name: 'Video & Motion', c: '#e58b48', pts: ['Reels and short-form edits', 'Cinematic colour grading', 'Promotional videos', 'Sound, rhythm and transitions'], t: 'Stories shaped through pacing, colour, sound and movement.' },
  { name: 'Web Experiences', c: '#299e91', pts: ['Portfolio and business websites', 'Responsive React interfaces', 'Landing pages and PWAs', 'UI concepts and prototypes'], t: 'Useful, responsive digital experiences built around people and purpose.' },
  { name: 'Digital Growth', c: '#477edb', pts: ['Social media content', 'Campaign planning', 'Content strategy', 'Digital brand presence'], t: 'A consistent digital presence that helps brands connect with people.' }
];
const projects = [
  { name:'ATaa', type:'Brand identity · Web concept', desc:'A bold identity direction for a modern software and web development brand, paired with a digital-first landing page.', label:'Brand / Web', color:'#8b5cf6', mark:'A', detail:'Identity system • Landing page • Visual direction' },
  { name:'Heritage Farm', type:'Website · Business platform', desc:'A premium farm showcase experience with clear service information, enquiry journey and WhatsApp contact flow.', label:'Website', color:'#7b9b62', mark:'HF', detail:'Responsive website • Enquiry flow • UI design' },
  { name:'Finseva KYC', type:'Web app · Dashboard concept', desc:'A streamlined customer KYC journey with a shareable onboarding flow and an admin-focused dashboard concept.', label:'Web App', color:'#3987a8', mark:'F', detail:'Form UX • Dashboard • Workflow design' },
  { name:'Cafe Project', type:'Brand identity · Digital presence', desc:'A modern cafe concept with a distinctive visual identity, menu design, promotional creatives and a social media presence.', label:'Branding', color:'#c27a42', mark:'C', detail:'Cafe branding • Menu design • Social creatives' },
  { name:'Optical Project', type:'Retail branding · Website concept', desc:'A clean and contemporary optical store concept with product highlights, eyewear categories, store information and customer enquiry flow.', label:'Retail / Web', color:'#4e8b70', mark:'OP', detail:'Optical branding • Product showcase • Website UI' },
  { name:'Connect', type:'Digital product · App concept', desc:'A simple, people-first communication platform concept with conversations, updates and a clean mobile experience.', label:'App Concept', color:'#5268aa', mark:'C', detail:'Product concept • Communication UX • Mobile UI' },
  { name:'Chennai Auto 2.0', type:'Game · Unity concept', desc:'An open-world Chennai-inspired driving game concept exploring city environments, vehicles and local atmosphere.', label:'Game Concept', color:'#bb684c', mark:'C2', detail:'Game concept • World building • Unity' },
  { name:'Creator Collaboration', type:'Creator network · Campaign concept', desc:'A collaboration concept connecting creators for content shoots, brand campaigns and creative partnerships through a simple digital discovery experience.', label:'Collaboration', color:'#986d9c', mark:'CC', detail:'Creator discovery • Collaboration flow • Campaign concept' },
  { name:'Creator Portfolio', type:'Web design · Personal brand', desc:'A personal portfolio experience combining editorial portraiture, selected work, motion-led storytelling and contact.', label:'Web Design', color:'#986d9c', mark:'S', detail:'Portfolio UI • Responsive layout • Interaction' }
];
const photos = ['shameer-mirror-portrait.png','shameer-burgundy-editorial.png','shameer-blue-editorial.png','shameer-charcoal-suit.jpg','shameer-burgundy-suit.jpg','shameer-formal-illustration.png'];

function Reveal({children,className=''}) {
 const ref=useRef(null); const [on,setOn]=useState(false);
 useEffect(()=>{const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){setOn(true);io.disconnect();}},{threshold:.12}); if(ref.current)io.observe(ref.current); return()=>io.disconnect();},[]);
 return <div ref={ref} className={`rv ${on?'on':''} ${className}`}>{children}</div>;
}
function App(){
 const [dark,setDark]=useState(true),[ri,setRi]=useState(0),[door,setDoor]=useState(0),[active,setActive]=useState(0),[menu,setMenu]=useState(false),[caseOpen,setCaseOpen]=useState(false);
 useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';},[dark]);
 useEffect(()=>{const t=setInterval(()=>setRi(i=>(i+1)%roles.length),2300);return()=>clearInterval(t);},[]);
 useEffect(()=>{if(!caseOpen)return;const onKey=e=>{if(e.key==='Escape')setCaseOpen(false)};document.addEventListener('keydown',onKey);document.body.style.overflow='hidden';return()=>{document.removeEventListener('keydown',onKey);document.body.style.overflow=''}},[caseOpen]);
 const go=id=>{document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setMenu(false);};
 const d=doors[door], p=projects[active];
 return <main>
  <header className="nav">
   <button className="brand" onClick={()=>go('home')}>SHAMEER<span>®</span></button>
   <nav>{[['skills','Expertise'],['work','Projects'],['about','About'],['contact','Contact']].map(([id,t])=><button key={id} onClick={()=>go(id)}>{t}</button>)}</nav>
   <div className="nav-actions"><button className="theme" onClick={()=>setDark(!dark)} aria-label="Toggle theme">{dark?<Sun size={17}/>:<Moon size={17}/>}</button><button className="menu-btn" onClick={()=>setMenu(!menu)} aria-label="Menu">{menu?<X/>:<Menu/>}</button></div>
   {menu&&<div className="mobile-menu">{[['skills','Expertise'],['work','Projects'],['about','About'],['contact','Contact']].map(([id,t])=><button key={id} onClick={()=>go(id)}>{t}</button>)}</div>}
  </header>
  <section className="hero" id="home">
   <div className="hero-copy"><div className="eyebrow"><i/> INDEPENDENT DIGITAL CREATOR <span>· TAMIL NADU, INDIA</span></div>
    <h1>Ideas into<br/><span className="outline">digital</span> experiences<span className="accent">.</span></h1>
    <div className="role-line">I am a <span key={ri}>{roles[ri]}</span></div>
    <p className="intro">I create visuals, videos and digital experiences that bring ideas to life. Exploring the space where creativity meets technology.</p>
    <div className="hero-actions"><button className="btn" onClick={()=>go('work')}>Explore my work <ArrowUpRight size={17}/></button><button className="text-link" onClick={()=>go('contact')}>Let's talk <span>↗</span></button></div>
    <div className="hero-meta"><span>DESIGN</span><b>✳</b><span>VIDEO</span><b>✳</b><span>DEVELOPMENT</span><b>✳</b><span>DIGITAL</span></div>
   </div>
   <div className="hero-visual"><div className="portrait-frame"><img src="/shameer-burgundy-suit.jpg" alt="Shameer portrait"/><span className="portrait-index">01 / CREATOR</span></div><div className="float-note"><Sparkles size={16}/><span>Curiosity-led.<br/>Detail-focused.</span></div><div className="orbit orbit-one"/><div className="orbit orbit-two"/></div>
   <div className="scroll-cue"><span/> SCROLL TO EXPLORE</div>
  </section>
  <section className="ticker"><div>DESIGN <b>✳</b> CREATE <b>✳</b> EDIT <b>✳</b> BUILD <b>✳</b> REPEAT <b>✳</b> DESIGN <b>✳</b> CREATE <b>✳</b> EDIT <b>✳</b> BUILD <b>✳</b> REPEAT <b>✳</b></div></section>
  <section className="sec expertise" id="skills"><Reveal><div className="section-top"><span>01 — WHAT I DO</span><span>CREATIVE TOOLKIT</span></div><h2>Different skills.<br/><em>One creative mindset.</em></h2></Reveal>
   <div className="doors">{doors.map((x,i)=><button key={x.name} className={`door ${i===door?'open':''}`} style={{'--c':x.c}} onClick={()=>setDoor(i)}><span className="door-num">0{i+1}</span><span className="leaf"><small>{x.name}</small><i>↗</i></span></button>)}</div>
   <div className="door-panel" key={door} style={{'--c':d.c}}><div><span className="mini-label">SELECTED EXPERTISE</span><h3>{d.name}</h3><p>{d.t}</p></div><ul>{d.pts.map(x=><li key={x}>{x}</li>)}</ul></div>
   <Reveal><div className="skill-heading"><span>THE TOOLKIT</span><p>A growing set of creative and technical skills.</p></div></Reveal>
   <div className="skill-grid">{skillGroups.map((g,i)=>{const Icon=g.icon;return <Reveal className="skill-card" key={g.title}><div className="skill-card-head"><span className="skill-icon" style={{'--c':g.color}}><Icon size={20}/></span><small>0{i+1}</small></div><h3>{g.title}</h3><div className="chips">{g.skills.map(s=><span key={s}>{s}</span>)}</div></Reveal>})}</div>
  </section>
  <section className="sec work" id="work"><Reveal><div className="section-top"><span>02 — SELECTED WORK</span><span>CONCEPTS & BUILDS</span></div><h2>Things I've made<br/><em>and imagined.</em></h2><p className="section-desc">A mix of digital projects, creative explorations and product concepts.</p></Reveal>
   <div className="project-layout"><div className="project-list">{projects.map((x,i)=><button key={x.name} className={`project-tab ${active===i?'selected':''}`} onClick={()=>setActive(i)}><span className="project-no">0{i+1}</span><span className="project-name">{x.name}</span><span className="project-type">{x.label}</span><ArrowUpRight size={17}/></button>)}</div>
    <div className="project-preview" key={active} style={{'--pc':p.color}}><div className="preview-top"><span>{p.type}</span><span>PROJECT 0{active+1} / 09</span></div><div className="mock-window"><div className="mock-bar"><i/><i/><i/><span>SHAMEER / SELECTED WORK</span></div><div className="mock-art"><div className="mock-orb"/><span className="mock-mark">{p.mark}</span><div className="mock-caption"><small>CREATIVE PROJECT</small><b>{p.name}</b></div><span className="mock-arrow">↗</span></div></div><div className="preview-info"><div><span className="mini-label">{p.label}</span><h3>{p.name}</h3><p>{p.desc}</p></div><span className="project-detail">{p.detail}</span></div><button className="case-button" onClick={()=>setCaseOpen(true)}>Explore project <ArrowUpRight size={16}/></button></div></div>
   </div>
  </section>
  {caseOpen&&<div className="case-overlay" role="dialog" aria-modal="true" aria-label={`${p.name} project details`} onMouseDown={e=>{if(e.target===e.currentTarget)setCaseOpen(false)}}><article className="case-modal" style={{'--pc':p.color}}><div className="case-top"><span>SELECTED PROJECT / 0{active+1} OF 09</span><button onClick={()=>setCaseOpen(false)} aria-label="Close project details"><X size={22}/></button></div><div className="case-hero"><span className="case-kicker">{p.label} · {p.type}</span><h2>{p.name}<i>.</i></h2><p>{p.desc}</p><div className="case-stamp">{p.mark}</div></div><div className="case-columns"><section><span className="mini-label">THE IDEA</span><h3>Concept & direction</h3><p>{p.desc} This project is presented as a creative concept and portfolio exploration.</p></section><section><span className="mini-label">THE FOCUS</span><h3>What the project explores</h3><ul>{p.detail.split(' • ').map(item=><li key={item}>{item}</li>)}</ul></section><section><span className="mini-label">MY APPROACH</span><h3>Clarity first</h3><p>Start with the audience and purpose, shape a clear visual language, then organise the experience into simple, responsive steps.</p></section><section><span className="mini-label">PROJECT STATUS</span><h3>Concept showcase</h3><p>This page describes the intended direction. Live client results, published links or production status are not claimed unless added with verified project material.</p></section></div><div className="case-bottom"><span>HAVE A SIMILAR IDEA?</span><button className="btn" onClick={()=>{setCaseOpen(false);go('contact')}}>Let's talk <ArrowUpRight size={16}/></button></div></article></div>}
  <section className="sec gallery" id="about"><Reveal><div className="section-top"><span>03 — A LITTLE ABOUT ME</span><span>BEHIND THE WORK</span></div><h2>Curious by nature.<br/><em>Creative by choice.</em></h2><p className="about-copy">I'm Shameer — an independent digital creator interested in design, video, web and emerging technology. I enjoy learning by building, experimenting with ideas and turning a rough thought into something people can see, use and experience.</p></Reveal>
   <div className="photo-grid">{photos.map((ph,i)=><div className={`photo-tile tile-${i+1}`} key={ph}><img src={'/'+ph} alt="Shameer portrait" loading="lazy"/><span>SHAMEER — 0{i+1}</span></div>)}</div>
  </section>
  <section className="sec journey"><Reveal><div className="section-top"><span>04 — THE APPROACH</span><span>ALWAYS IN PROGRESS</span></div><h2>Learn. Experiment.<br/><em>Make it matter.</em></h2></Reveal><div className="principles">{[['01','Stay curious','Explore new tools, techniques and ideas.'],['02','Build with purpose','Make every visual and interaction serve a reason.'],['03','Keep evolving','Learn through practice, feedback and experimentation.']].map(([n,t,d])=><div className="principle" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><b>↗</b></div>)}</div></section>
  <section className="sec contact" id="contact"><Reveal><div className="section-top"><span>05 — YOUR TURN</span><span>OPEN TO CREATIVE PROJECTS</span></div><h2>Have an idea?<br/><em>Let's make it real.</em></h2><p>For collaborations, creative projects and digital experiments — let's connect.</p><div className="contact-actions"><a className="btn" href="https://wa.me/916383458200" target="_blank" rel="noreferrer"><MessageCircle size={17}/> WhatsApp <ArrowUpRight size={16}/></a><a className="btn secondary" href="mailto:shameer2001smr@gmail.com"><Mail size={17}/> Email <ArrowUpRight size={16}/></a></div></Reveal></section>
  <footer><span>SHAMEER<span className="accent">®</span></span><small>© 2026 B. Muhammad Shameer — MADE WITH CURIOSITY</small><button onClick={()=>go('home')}>BACK TO TOP ↑</button></footer>
 </main>;
}
createRoot(document.getElementById('root')).render(<App/>);
