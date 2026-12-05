import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, Moon, Sun, Phone, Mail, MessageCircle } from 'lucide-react';
import './styles.css';

const roles = ['Creative Director', 'Video Editor', 'Graphic Designer', 'Digital Marketer'];
const doors = [
  { name: 'Creative Direction', c: '#3b6cf6', pts: ['Brand look & feel', 'Campaign concepts', 'Visual storytelling'], t: 'From the first idea to the final frame, one clear point of view.' },
  { name: 'Video Editing', c: '#8b5cf6', pts: ['Reels & short-form', 'Cinematic colour', 'Rhythm & sound'], t: 'Edits with pacing and colour that hold attention.' },
  { name: 'Digital Marketing', c: '#22b07d', pts: ['Social media marketing', 'Content creation', 'Growth campaigns'], t: 'Content designed to make people pause, look and remember.' },
  { name: 'Graphic Design', c: '#f08a3c', pts: ['Logos & identity', 'Posters & social posts', 'Print-ready artwork'], t: 'Clean, bold visuals with an eye for detail.' },
];
const work = [
  { n: 'ATaa', tag: 'Brand · Web', d: 'Software & web development brand: purple "A" logo, animated intro and website.' },
  { n: 'Heritage Farm', tag: 'Website', d: 'Premium showcase site for a sheep & goat farm with WhatsApp enquiry and admin panel.' },
  { n: 'Finseva KYC', tag: 'Web App', d: 'Customer KYC portal with shareable link, admin dashboard and Google Sheets backend.' },
];
const photos = ['shameer-mirror-portrait.png', 'shameer-burgundy-editorial.png', 'shameer-blue-editorial.png', 'shameer-charcoal-suit.jpg', 'shameer-burgundy-suit.jpg', 'shameer-formal-illustration.png'];
const time = [
  ['Now', 'Quality Management', 'KH Exports India Pvt Ltd: buyer audits, process improvement, CTPAT compliance.'],
  ['Freelance', 'Digital Creator', 'Creative direction, video editing, graphic design and social media marketing.'],
  ['Foundation', 'Diploma', 'Technical background that shapes how I build and design.'],
];

function Reveal({ children, className = '' }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`rv ${on ? 'on' : ''} ${className}`}>{children}</div>;
}

function App() {
  const [dark, setDark] = useState(true);
  const [ri, setRi] = useState(0);
  const [door, setDoor] = useState(0);
  const [proj, setProj] = useState(0);
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; }, [dark]);
  useEffect(() => { const t = setInterval(() => setRi((i) => (i + 1) % roles.length), 2200); return () => clearInterval(t); }, []);
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const d = doors[door];
  return (
    <main>
      <header className="nav">
        <b className="brand" onClick={() => go('home')}>Shameer<span>.</span></b>
        <nav>{[['skills', 'Skills'], ['work', 'Work'], ['journey', 'Journey'], ['contact', 'Contact']].map(([i, l]) => <button key={i} onClick={() => go(i)}>{l}</button>)}</nav>
        <button className="theme" aria-label="Toggle theme" onClick={() => setDark(!dark)}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
      </header>

      <section className="hero" id="home">
        <div>
          <h1>Hi, I'm Shameer.<br /><span className="dim">I am a</span></h1>
          <div className="role"><span key={ri}>{roles[ri]}</span></div>
          <p>Freelance digital creator from Tamil Nadu. I turn ideas into visuals, videos and web experiences people remember.</p>
          <div className="row">
            <button className="btn" onClick={() => go('contact')}>Get in touch <ArrowUpRight size={16} /></button>
            <label className="switch"><input type="checkbox" checked={!dark} onChange={() => setDark(!dark)} /><i /><span>{dark ? 'Dark' : 'Light'}</span></label>
          </div>
        </div>
        <div className="photo"><img src="/shameer-burgundy-suit.jpg" alt="Shameer" /></div>
      </section>

      <section className="sec" id="skills">
        <Reveal><h2>Magic happens<br />behind the doors</h2></Reveal>
        <div className="doors">
          {doors.map((x, i) => <button key={x.name} className={`door ${i === door ? 'open' : ''}`} style={{ '--c': x.c }} onClick={() => setDoor(i)} aria-label={x.name}>
            <span className="leaf"><em /><small>{x.name}</small></span>
          </button>)}
        </div>
        <div className="panel" key={door} style={{ '--c': d.c }}>
          <h3>{d.name}</h3><p>{d.t}</p>
          <ul>{d.pts.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      </section>

      <section className="sec" id="work">
        <Reveal><h2>Selected work</h2></Reveal>
        <div className="tabs">{work.map((w, i) => <button key={w.n} className={i === proj ? 'act' : ''} onClick={() => setProj(i)}>{w.n}</button>)}</div>
        <div className="showcase" key={proj}>
          <div><span className="tag">{work[proj].tag}</span><h3>{work[proj].n}</h3><p>{work[proj].d}</p></div>
          <div className="phone"><div className="screen"><i /><i /><i /><b>{work[proj].n}</b></div></div>
        </div>
      </section>

      <section className="sec" id="gallery">
        <Reveal><h2>Different moods.<br /><span className="dim">One identity.</span></h2></Reveal>
        <div className="grid">{photos.map((p) => <img key={p} src={`/${p}`} alt="Shameer" loading="lazy" />)}</div>
      </section>

      <section className="sec" id="journey">
        <div className="tl">
          <Reveal><div className="year"><p>Let's go back in time.</p><b>2026</b></div></Reveal>
          <div>{time.map(([a, b, c]) => <Reveal key={a} className="tli"><small>{a}</small><h3>{b}</h3><p>{c}</p></Reveal>)}</div>
        </div>
      </section>

      <section className="sec cta" id="contact">
        <Reveal><h2>Got a project?<br /><span className="dim">Let's build it together.</span></h2></Reveal>
        <div className="row c">
          <a className="btn" href="https://wa.me/916383458200" target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp</a>
          <a className="btn ghost" href="mailto:shameer2001smr@gmail.com"><Mail size={16} /> Email</a>
          <a className="btn ghost" href="tel:+916383458200"><Phone size={16} /> +91 63834 58200</a>
        </div>
      </section>
      <footer>© 2026 B. Muhammad Shameer</footer>
    </main>
  );
}
createRoot(document.getElementById('root')).render(<App />);
