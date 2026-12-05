import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDownRight, ArrowUpRight, Menu, X, Play, Sparkles,
  Instagram, Linkedin, Mail, Phone, MoveUpRight
} from 'lucide-react';
import './styles.css';

const photos = [
  { src: '/shameer-mirror-portrait.png', title: 'A moment in the mirror', type: 'PORTRAIT', shape: 'tall' },
  { src: '/shameer-formal-illustration.png', title: 'The formal frame', type: 'ILLUSTRATION', shape: 'wide' },
  { src: '/shameer-burgundy-editorial.png', title: 'Burgundy mood', type: 'EDITORIAL', shape: 'tall' },
  { src: '/shameer-blue-editorial.png', title: 'A study in blue', type: 'PORTRAIT', shape: 'tall' },
  { src: '/shameer-charcoal-suit.jpg', title: 'The classic suit', type: 'LIFESTYLE', shape: 'tall' },
  { src: '/shameer-burgundy-suit.jpg', title: 'After hours', type: 'EDITORIAL', shape: 'tall' },
];

const services = [
  ['01', 'Creative direction', 'Building a clear visual point of view from the first idea to the final frame.'],
  ['02', 'Video editing', 'Cinematic edits, short-form stories, colour and rhythm made to hold attention.'],
  ['03', 'Digital creativity', 'Campaign visuals, social content and digital experiences with a distinct identity.'],
  ['04', 'Visual storytelling', 'Turning moments, people and ideas into visuals that feel memorable.'],
];

const projects = [
  { no: '01', title: 'Visual identity', category: 'BRANDING / DESIGN', copy: 'A consistent visual language across digital touchpoints.', tone: 'violet' },
  { no: '02', title: 'Motion stories', category: 'VIDEO / EDITING', copy: 'A considered edit, where pacing, colour and sound work together.', tone: 'wine' },
  { no: '03', title: 'Digital presence', category: 'CREATIVE / SOCIAL', copy: 'Content designed to make people pause, look closer and remember.', tone: 'gold' },
];

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`} style={{ '--delay': `${delay}ms` }}>{children}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePhoto, setActivePhoto] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!activePhoto) return;
    const onKey = (event) => {
      if (event.key === 'Escape') setActivePhoto(null);
      if (event.key === 'ArrowRight') setActivePhoto((i) => (i + 1) % photos.length);
      if (event.key === 'ArrowLeft') setActivePhoto((i) => (i - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [activePhoto]);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <main>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grain" />

      <header className={`site-header ${scrolled ? 'header-scrolled' : ''}`}>
        <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); goTo('home'); }}>
          SHAMEER<span>®</span>
        </a>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>
          {[['about', 'About'], ['services', 'Services'], ['work', 'Selected work'], ['gallery', 'Gallery']].map(([id, label]) =>
            <button key={id} onClick={() => goTo(id)}>{label}</button>
          )}
          <button className="mobile-contact" onClick={() => goTo('contact')}>Let’s talk <ArrowUpRight size={15} /></button>
        </nav>
        <button className="header-cta" onClick={() => goTo('contact')}>Let’s talk <ArrowUpRight size={15} /></button>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> INDEPENDENT CREATIVE PORTFOLIO · 2026</div>
          <h1>Making ideas<br /><em>feel something.</em></h1>
          <p className="hero-description">I’m <strong>B. Muhammad Shameer</strong> — a creative mind exploring visual storytelling, digital experiences and the details that make a moment stay.</p>
          <div className="hero-actions">
            <button className="button-primary" onClick={() => goTo('work')}>Explore my work <ArrowUpRight size={17} /></button>
            <button className="text-link" onClick={() => goTo('about')}>A little about me <ArrowDownRight size={17} /></button>
          </div>
          <div className="hero-index"><span>01</span><i /> SCROLL TO EXPLORE</div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-backdrop" />
          <div className="hero-image-wrap">
            <img src="/shameer-burgundy-suit.jpg" alt="Shameer in a burgundy formal blazer" fetchPriority="high" />
          </div>
          <div className="hero-photo-label"><span>PORTRAIT STUDY</span><b>01 / 06</b></div>
          <div className="hero-stamp"><span>SMR</span><small>CREATIVE<br />PORTFOLIO</small></div>
          <div className="vertical-note">VISUALS · IDEAS · STORIES</div>
        </div>
        <div className="hero-bottom"><span>BASED IN INDIA</span><span>CREATIVE DIRECTION / VISUAL STORYTELLING</span><span>© 2026</span></div>
      </section>

      <div className="marquee" aria-label="Creative direction, visual storytelling, digital experiences">
        <div className="marquee-track">
          {Array.from({ length: 4 }).map((_, i) => <span key={i}>CREATIVE DIRECTION <b>✳</b> VISUAL STORYTELLING <b>✳</b> DIGITAL EXPERIENCES <b>✳</b></span>)}
        </div>
      </div>

      <section className="section about-section" id="about">
        <Reveal><p className="section-kicker">01 / THE PERSON BEHIND THE WORK</p></Reveal>
        <div className="about-layout">
          <Reveal className="about-heading"><h2>Not just what<br />you see. <em>How it feels.</em></h2></Reveal>
          <Reveal className="about-text" delay={100}>
            <p>I’m Shameer. I enjoy the space where creativity meets technology — shaping a thought into a visual, and a visual into an experience.</p>
            <p>From a carefully framed photograph to a complete digital presence, I believe good work is built with intention, curiosity and an eye for detail.</p>
            <button className="underlined-link" onClick={() => goTo('gallery')}>Get to know my visual world <ArrowUpRight size={16} /></button>
          </Reveal>
        </div>
        <div className="about-bottom">
          <div className="about-note"><span className="big-asterisk">✳</span><span>CURIOUS BY NATURE.<br />CREATIVE BY CHOICE.</span></div>
          <div className="about-values">
            <div><b>01</b><span>Observe</span></div><div><b>02</b><span>Imagine</span></div><div><b>03</b><span>Create</span></div><div><b>04</b><span>Refine</span></div>
          </div>
        </div>
      </section>

      <section className="section services-section" id="services">
        <Reveal><p className="section-kicker">02 / WHAT I BRING</p></Reveal>
        <Reveal><h2 className="section-title">A few ways I<br /><em>make things happen.</em></h2></Reveal>
        <div className="service-list">
          {services.map(([num, title, copy], i) => <Reveal key={num} delay={i * 70} className="service-row">
            <span className="service-number">{num}</span><div><h3>{title}</h3><p>{copy}</p></div><ArrowUpRight className="service-arrow" />
          </Reveal>)}
        </div>
      </section>

      <section className="section work-section" id="work">
        <Reveal><p className="section-kicker">03 / SELECTED DIRECTIONS</p></Reveal>
        <div className="work-heading"><Reveal><h2 className="section-title">Ideas in<br /><em>their own frame.</em></h2></Reveal><Reveal><p>Some creative directions I love exploring — from identity and motion to the way a story meets its audience.</p></Reveal></div>
        <div className="project-grid">
          {projects.map((project, i) => <Reveal key={project.no} delay={i * 80} className={`project-card project-${project.tone}`}>
            <div className="project-top"><span>{project.no} / 03</span><ArrowUpRight size={18} /></div>
            <div className="project-art"><div className="art-orbit orbit-a" /><div className="art-orbit orbit-b" /><div className="art-shape" /><span>{project.no}</span></div>
            <div className="project-info"><span>{project.category}</span><h3>{project.title}</h3><p>{project.copy}</p></div>
          </Reveal>)}
        </div>
      </section>

      <section className="gallery-section" id="gallery">
        <div className="section gallery-head">
          <Reveal><p className="section-kicker">04 / THE VISUAL ARCHIVE</p></Reveal>
          <div className="gallery-heading"><Reveal><h2 className="section-title">Different moods.<br /><em>One identity.</em></h2></Reveal><Reveal><p>A collection of portraits, personal style and creative interpretations. Every frame has its own mood.</p></Reveal></div>
        </div>
        <div className="photo-grid">
          {photos.map((photo, i) => <Reveal key={photo.src} delay={(i % 3) * 80} className={`photo-item photo-${i + 1} ${photo.shape}`}>
            <button className="photo-button" onClick={() => setActivePhoto(i)} aria-label={`Open ${photo.title}`}>
              <img src={photo.src} alt={photo.title} loading={i === 0 ? 'eager' : 'lazy'} />
              <span className="photo-hover"><span>{photo.type}</span><b>{photo.title}</b><i><ArrowUpRight size={20} /></i></span>
            </button>
            <div className="photo-caption"><span>0{i + 1}</span><span>{photo.title}</span></div>
          </Reveal>)}
        </div>
      </section>

      <section className="statement-section">
        <Reveal><p className="section-kicker">A THOUGHT TO KEEP</p></Reveal>
        <Reveal><h2>“The smallest details<br />can tell the <em>biggest stories.</em>”</h2></Reveal>
        <Reveal><span className="statement-sign">— B. MUHAMMAD SHAMEER</span></Reveal>
      </section>

      <section className="contact-section" id="contact">
        <div className="section contact-inner">
          <Reveal><p className="section-kicker">05 / HAVE SOMETHING IN MIND?</p></Reveal>
          <Reveal><h2>Let’s make<br /><em>it meaningful.</em></h2></Reveal>
          <Reveal><p className="contact-copy">Have an idea, a collaboration or just want to say hello? I’d love to hear from you.</p></Reveal>
          <Reveal className="contact-actions">
            <a className="button-primary" href="mailto:shameer2001smr@gmail.com">Start a conversation <ArrowUpRight size={17} /></a>
            <a href="tel:+916383458200" className="contact-phone"><Phone size={16} /> +91 63834 58200</a>
          </Reveal>
          <div className="contact-footer">
            <a href="mailto:shameer2001smr@gmail.com"><Mail size={15} /> EMAIL</a>
            <span>OPEN TO CREATIVE COLLABORATIONS</span>
            <a href="#home" onClick={(e) => { e.preventDefault(); goTo('home'); }}>BACK TO TOP <MoveUpRight size={14} /></a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand" href="#home">SHAMEER<span>®</span></a>
        <span>INDEPENDENT CREATIVE PORTFOLIO</span>
        <span>© 2026 B. MUHAMMAD SHAMEER</span>
      </footer>

      {activePhoto !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setActivePhoto(null)}>
        <button className="lightbox-close" aria-label="Close image" onClick={() => setActivePhoto(null)}><X /></button>
        <button className="lightbox-prev" aria-label="Previous image" onClick={(e) => { e.stopPropagation(); setActivePhoto((activePhoto - 1 + photos.length) % photos.length); }}>←</button>
        <img src={photos[activePhoto].src} alt={photos[activePhoto].title} onClick={(e) => e.stopPropagation()} />
        <div className="lightbox-label"><span>0{activePhoto + 1} / 0{photos.length}</span>{photos[activePhoto].title}</div>
        <button className="lightbox-next" aria-label="Next image" onClick={(e) => { e.stopPropagation(); setActivePhoto((activePhoto + 1) % photos.length); }}>→</button>
      </div>}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
