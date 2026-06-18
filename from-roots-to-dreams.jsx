import { useState, useEffect, useRef } from "react";

/* ─────────────────────────── GLOBAL CSS ─────────────────────────── */
const GLOBAL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Dancing+Script:wght@400;600;700&family=Lato:ital,wght@0,300;0,400;0,700;1,300&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body { font-family: 'Lato', sans-serif; background: #FAF7F0; color: #2C1810; overflow-x: hidden; }

::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: #FAF7F0; }
::-webkit-scrollbar-thumb { background: #D4AF37; border-radius: 3px; }

/* ── Keyframes ── */
@keyframes fadeIn        { from{opacity:0}         to{opacity:1} }
@keyframes fadeInUp      { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
@keyframes slideInLeft   { from{opacity:0;transform:translateX(-60px)} to{opacity:1;transform:translateX(0)} }
@keyframes slideInRight  { from{opacity:0;transform:translateX(60px)}  to{opacity:1;transform:translateX(0)} }
@keyframes spin          { to{transform:rotate(360deg)} }
@keyframes pulse         { 0%,100%{opacity:1} 50%{opacity:.4} }
@keyframes floatY        { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-18px) rotate(4deg)} }
@keyframes twinkle       { 0%,100%{opacity:.25;transform:scale(.8)} 50%{opacity:1;transform:scale(1.3)} }
@keyframes heartRise     {
  0%   { transform:translateY(0) translateX(var(--dx,0px)) scale(1); opacity:.9; }
  100% { transform:translateY(-105vh) translateX(var(--dx,0px)) scale(.2); opacity:0; }
}
@keyframes shimmerBar    { 0%{transform:translateX(-100%)} 100%{transform:translateX(100%)} }

/* ── Scroll-reveal utility ── */
.reveal          { opacity:0; transform:translateY(36px);  transition:opacity .75s ease, transform .75s ease; }
.reveal-left     { opacity:0; transform:translateX(-56px); transition:opacity .75s ease, transform .75s ease; }
.reveal-right    { opacity:0; transform:translateX(56px);  transition:opacity .75s ease, transform .75s ease; }
.revealed        { opacity:1; transform:none !important; }

/* ── Nav link underline ── */
.nav-link { position:relative; text-decoration:none; }
.nav-link::after { content:''; position:absolute; bottom:-2px; left:0; right:0; height:1px; background:#D4AF37; transform:scaleX(0); transform-origin:left; transition:transform .3s ease; }
.nav-link:hover::after { transform:scaleX(1); }

/* ── Photo placeholder ── */
.photo-ph {
  background: linear-gradient(135deg,#F0EAE0 0%,#E0D4C4 100%);
  border: 2px dashed rgba(212,175,55,.5);
  display:flex; flex-direction:column; align-items:center; justify-content:center;
  cursor:pointer; transition:all .35s ease; width:100%;
}
.photo-ph:hover { background:linear-gradient(135deg,#E8DDD0 0%,#D4C8B8 100%); border-color:#D4AF37; }

/* ── Paper texture ── */
.paper {
  background-color:#FFFDF7;
  background-image:repeating-linear-gradient(transparent,transparent 27px,rgba(212,175,55,.18) 28px);
  background-size:100% 28px;
}

/* ── Masonry ── */
.masonry { columns:3; column-gap:14px; }
@media(max-width:700px){ .masonry{columns:2;} }
@media(max-width:440px){ .masonry{columns:1;} }
.masonry-item { break-inside:avoid; margin-bottom:14px; }

/* ── Timeline line ── */
.tl-line {
  position:absolute; left:50%; top:0; bottom:0;
  width:2px; transform:translateX(-50%);
  background:linear-gradient(to bottom,#D4AF37,#E8652A,#4A7C59);
}
@media(max-width:700px){ .tl-line{left:24px;} }

/* ── Timeline dot ── */
.tl-dot {
  position:absolute; left:50%; top:24px;
  width:52px; height:52px; transform:translateX(-50%);
  border-radius:50%; background:#3D2010; border:2px solid #D4AF37;
  display:flex; align-items:center; justify-content:center;
  font-size:1.35rem; z-index:2;
}
@media(max-width:700px){ .tl-dot{left:0;transform:none;} }

/* ── Timeline row layout ── */
.tl-row { display:flex; position:relative; margin-bottom:60px; }
.tl-row.tl-l { justify-content:flex-end; padding-right:calc(50% + 36px); }
.tl-row.tl-r { justify-content:flex-start; padding-left:calc(50% + 36px); }
@media(max-width:700px){
  .tl-row.tl-l,.tl-row.tl-r { justify-content:flex-start; padding-left:64px; padding-right:0; }
}

/* ── Btn ── */
.btn { display:inline-block; text-decoration:none; cursor:pointer; border:none; font-family:'Lato',sans-serif; font-weight:700; letter-spacing:.06em; border-radius:50px; transition:all .3s ease; }
.btn-gold   { background:#D4AF37; color:#3D2010; }
.btn-gold:hover   { background:#E8C84A; box-shadow:0 8px 28px rgba(212,175,55,.4); transform:translateY(-2px); }
.btn-ghost  { border:2px solid rgba(250,247,240,.8); color:#FAF7F0; background:transparent; }
.btn-ghost:hover  { background:rgba(250,247,240,.12); transform:translateY(-2px); }

/* ── Category filter btn ── */
.cat-btn { padding:8px 20px; border-radius:50px; border:none; cursor:pointer; font-family:'Lato',sans-serif; font-size:.82rem; text-transform:capitalize; letter-spacing:.04em; transition:all .3s ease; }
.cat-btn.active { background:#5C3317; color:#FAF7F0; }
.cat-btn.inactive { background:#F0EAE0; color:#6B4E3D; }
.cat-btn.inactive:hover { background:#E0D4C4; }

/* ── Loading spinner ── */
.spinner { width:52px;height:52px; border:3px solid rgba(212,175,55,.25); border-top-color:#D4AF37; border-radius:50%; animation:spin 1s linear infinite; }

/* ── Phase card hover ── */
.phase-card { transition:transform .3s ease, box-shadow .3s ease; }
.phase-card:hover { transform:translateX(6px); }

/* ── Memory card hover ── */
.mem-card { transition:transform .35s ease, box-shadow .35s ease; overflow:hidden; border-radius:14px; cursor:pointer; }
.mem-card:hover { transform:scale(1.02); box-shadow:0 12px 40px rgba(44,24,16,.25); }
`;

/* ─────────────────────────── HOOKS ─────────────────────────── */
function useReveal(threshold = 0.14) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, vis };
}

function useWindowW() {
  const [w, setW] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 900));
  useEffect(() => {
    const h = () => setW(window.innerWidth);
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);
  return w;
}

/* ─────────────────────────── ATOMS ─────────────────────────── */
function Photo({ height = 180, label = 'Add Photo', style: s = {} }) {
  return (
    <div className="photo-ph" style={{ height, borderRadius: 12, ...s }}>
      <div style={{ fontSize: '2rem', marginBottom: 8, opacity: .6 }}>📸</div>
      <div style={{ fontSize: '.8rem', color: '#8B5A3C', fontFamily: "'Lato',sans-serif" }}>{label}</div>
    </div>
  );
}

function GoldLine() {
  return <div style={{ width: 64, height: 3, background: 'linear-gradient(90deg,#D4AF37,#E8652A)', borderRadius: 2, margin: '0 auto' }} />;
}

function Eyebrow({ children, color = '#E8652A' }) {
  return (
    <div style={{ color, fontFamily: "'Lato',sans-serif", letterSpacing: '.3em', fontSize: '.78rem', fontWeight: 700, marginBottom: 12 }}>
      {children}
    </div>
  );
}

/* ── Stars ── */
function Stars({ count = 22 }) {
  const items = Array.from({ length: count }, (_, i) => ({
    id: i,
    top: Math.random() * 100,
    left: Math.random() * 100,
    size: 3 + Math.random() * 7,
    delay: Math.random() * 4,
    dur: 2 + Math.random() * 3,
  }));
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
      {items.map(s => (
        <div key={s.id} style={{
          position: 'absolute', top: `${s.top}%`, left: `${s.left}%`,
          width: s.size, height: s.size, borderRadius: '50%',
          background: `rgba(212,175,55,${.4 + Math.random() * .5})`,
          animation: `twinkle ${s.dur}s ${s.delay}s ease-in-out infinite`,
        }} />
      ))}
    </div>
  );
}

/* ── Leaf deco ── */
function Leaf({ style: s = {} }) {
  return <div style={{ fontSize: '3rem', opacity: .13, animation: 'floatY 5s ease-in-out infinite', ...s }}>🌴</div>;
}

/* ── Heart particles ── */
function Hearts() {
  const hearts = Array.from({ length: 14 }, (_, i) => ({
    id: i,
    left: 5 + Math.random() * 90,
    delay: Math.random() * 6,
    dur: 6 + Math.random() * 6,
    size: 12 + Math.random() * 18,
    dx: (Math.random() - .5) * 180,
  }));
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}>
      {hearts.map(h => (
        <div key={h.id} style={{
          position: 'absolute', bottom: -40, left: `${h.left}%`,
          fontSize: h.size, opacity: 0,
          '--dx': `${h.dx}px`,
          animation: `heartRise ${h.dur}s ${h.delay}s ease-in infinite`,
        }}>❤️</div>
      ))}
    </div>
  );
}

/* ─────────────────────────── LOADING ─────────────────────────── */
function LoadingScreen({ done }) {
  const [out, setOut] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => { setOut(true); setTimeout(done, 700); }, 2600);
    return () => clearTimeout(t);
  }, [done]);
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999, background: '#3D2010',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      opacity: out ? 0 : 1, transition: 'opacity .7s ease',
    }}>
      <div style={{ fontSize: '3.5rem', marginBottom: 18, animation: 'floatY 2s ease-in-out infinite' }}>🥥</div>
      <div style={{ fontFamily: "'Playfair Display',serif", color: '#D4AF37', fontSize: '1.9rem', marginBottom: 6, animation: 'fadeIn 1s ease .3s both' }}>
        M2P Cocos
      </div>
      <div style={{ fontFamily: "'Lato',sans-serif", color: '#FAF7F0', opacity: .65, fontSize: '.88rem', letterSpacing: '.2em', marginBottom: 36, animation: 'fadeIn 1s ease .6s both' }}>
        FROM ROOTS TO DREAMS
      </div>
      <div className="spinner" />
      <div style={{ color: 'rgba(250,247,240,.35)', fontFamily: "'Dancing Script',cursive", marginTop: 28, fontSize: '1.1rem', animation: 'pulse 2s ease-in-out infinite' }}>
        Loading a love story…
      </div>
    </div>
  );
}

/* ─────────────────────────── NAVIGATION ─────────────────────────── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const w = useWindowW();
  const mobile = w < 768;

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  const links = [
    ['Our Journey', '#journey'], ['Letter', '#letter'], ['Princess', '#princess'],
    ['Dreams', '#dreams'], ['Memories', '#memories'],
  ];

  const navBg = scrolled ? 'rgba(44,24,16,.97)' : 'transparent';
  const navPad = scrolled ? '10px 24px' : '18px 24px';

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: navPad, background: navBg,
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        transition: 'all .4s ease',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <a href="#hero" style={{ fontFamily: "'Playfair Display',serif", color: '#D4AF37', fontSize: '1.2rem', fontWeight: 700, textDecoration: 'none' }}>
          🥥 M2P Cocos
        </a>

        {!mobile && (
          <div style={{ display: 'flex', gap: 28 }}>
            {links.map(([lbl, href]) => (
              <a key={href} href={href} className="nav-link" style={{ color: '#FAF7F0', fontFamily: "'Lato',sans-serif", fontSize: '.88rem', letterSpacing: '.05em' }}>
                {lbl}
              </a>
            ))}
          </div>
        )}

        {mobile && (
          <button onClick={() => setOpen(p => !p)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#D4AF37', fontSize: '1.6rem', lineHeight: 1 }}>
            {open ? '✕' : '☰'}
          </button>
        )}
      </nav>

      {mobile && open && (
        <div style={{
          position: 'fixed', top: 52, left: 0, right: 0, zIndex: 999,
          background: 'rgba(44,24,16,.98)', padding: '20px 24px',
          display: 'flex', flexDirection: 'column', gap: 0,
          animation: 'fadeInUp .3s ease',
        }}>
          {links.map(([lbl, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} style={{
              color: '#FAF7F0', fontFamily: "'Lato',sans-serif", fontSize: '1rem',
              textDecoration: 'none', padding: '14px 0',
              borderBottom: '1px solid rgba(212,175,55,.15)',
            }}>
              {lbl}
            </a>
          ))}
        </div>
      )}
    </>
  );
}

/* ─────────────────────────── HERO ─────────────────────────── */
function Hero() {
  const [ready, setReady] = useState(false);
  useEffect(() => { const t = setTimeout(() => setReady(true), 100); return () => clearTimeout(t); }, []);

  return (
    <section id="hero" style={{
      minHeight: '100vh', position: 'relative',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
      background: 'linear-gradient(150deg,#1A0A04 0%,#5C3317 35%,#8B4513 62%,#C96820 82%,#E8652A 100%)',
    }}>
      {/* Atmospheric overlays */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 70% 60% at 75% 25%, rgba(232,101,42,.45) 0%, transparent 60%),
          radial-gradient(ellipse 50% 40% at 20% 75%, rgba(74,124,89,.25) 0%, transparent 55%),
          radial-gradient(ellipse 40% 40% at 50% 50%, rgba(212,175,55,.08) 0%, transparent 70%),
          linear-gradient(to bottom, rgba(26,10,4,.2) 0%, rgba(26,10,4,.65) 100%)
        `,
      }} />

      {/* Silhouette palm trees */}
      <div style={{ position: 'absolute', bottom: 0, left: '-2%', fontSize: '14rem', opacity: .1, lineHeight: 1, userSelect: 'none' }}>🌴</div>
      <div style={{ position: 'absolute', bottom: 0, right: '-1%', fontSize: '11rem', opacity: .1, lineHeight: 1, transform: 'scaleX(-1)', userSelect: 'none' }}>🌴</div>
      <div style={{ position: 'absolute', top: '8%', right: '8%', fontSize: '3rem', opacity: .12, animation: 'floatY 6s ease-in-out infinite' }}>🌿</div>

      <Hearts />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 24px', maxWidth: 780,
        opacity: ready ? 1 : 0, transform: ready ? 'none' : 'translateY(28px)',
        transition: 'opacity 1.2s ease .4s, transform 1.2s ease .4s',
      }}>
        <div style={{ color: '#D4AF37', fontFamily: "'Lato',sans-serif", letterSpacing: '.35em', fontSize: '.75rem', marginBottom: 18, animation: 'fadeIn 1s ease .8s both' }}>
          FROM ROOTS TO DREAMS
        </div>

        <h1 style={{
          fontFamily: "'Playfair Display',serif", fontWeight: 700,
          fontSize: 'clamp(2.8rem,8vw,5.5rem)', color: '#FAF7F0',
          lineHeight: 1.15, marginBottom: 4,
          animation: 'fadeInUp 1s ease .9s both',
        }}>
          Happy Birthday
        </h1>
        <h1 style={{
          fontFamily: "'Playfair Display',serif", fontWeight: 700, fontStyle: 'italic',
          fontSize: 'clamp(2.8rem,8vw,5.5rem)', color: '#D4AF37',
          lineHeight: 1.15, marginBottom: 28,
          animation: 'fadeInUp 1s ease 1.05s both',
        }}>
          Priyanka ❤️
        </h1>

        <p style={{
          fontFamily: "'Lato',sans-serif", fontStyle: 'italic', color: 'rgba(250,247,240,.88)',
          fontSize: 'clamp(1rem,2.8vw,1.25rem)', lineHeight: 1.85, marginBottom: 48,
          animation: 'fadeInUp 1s ease 1.2s both',
        }}>
          To the woman who became my strength,<br />
          and the mother of our beautiful daughter.
        </p>

        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', animation: 'fadeInUp 1s ease 1.4s both' }}>
          <a href="#journey" className="btn btn-gold" style={{ padding: '14px 34px', fontSize: '.9rem' }}>Our Story</a>
          <a href="#dreams" className="btn btn-ghost" style={{ padding: '14px 34px', fontSize: '.9rem' }}>Future Dreams</a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: 36, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        animation: 'fadeIn 1s ease 2s both',
      }}>
        <div style={{ color: 'rgba(250,247,240,.6)', fontFamily: "'Lato',sans-serif", fontSize: '.7rem', letterSpacing: '.25em' }}>SCROLL</div>
        <div style={{ width: 1, height: 44, background: 'linear-gradient(to bottom,rgba(212,175,55,.8),transparent)', animation: 'pulse 2s ease-in-out infinite' }} />
      </div>
    </section>
  );
}

/* ─────────────────────────── JOURNEY ─────────────────────────── */
const EVENTS = [
  { year: 'The Beginning', title: 'The Day We Met', desc: 'Two souls crossed paths and the universe quietly smiled. A single moment that rewrote both our futures.', icon: '💫', side: 'l' },
  { year: 'Forever Together', title: 'Our Marriage', desc: 'We promised each other forever — with hearts full of hope, eyes full of tears, and hands held tight through it all.', icon: '💍', side: 'r' },
  { year: 'Our Greatest Joy', title: 'Becoming Parents', desc: 'She arrived and made our world complete. We became more than partners — we became a family.', icon: '👶', side: 'l' },
  { year: 'A New Chapter', title: 'Our Entrepreneurial Journey', desc: 'We dared to dream bigger. Together we stepped into the world of coconuts, community, and possibility.', icon: '🌱', side: 'r' },
  { year: 'The Dream', title: 'Dreaming of M2P Cocos', desc: 'From a single idea to a vision of lasting impact — M2P Cocos was born in our hearts long before it opened its doors.', icon: '🥥', side: 'l' },
];

function TlCard({ ev, idx }) {
  const { ref, vis } = useReveal();
  const cls = ev.side === 'l' ? 'reveal-left' : 'reveal-right';

  return (
    <div className={`tl-row tl-${ev.side}`} style={{ transitionDelay: `${idx * .08}s` }}>
      <div className="tl-dot">{ev.icon}</div>
      <div ref={ref} className={`${cls} ${vis ? 'revealed' : ''}`} style={{ transitionDelay: `${idx * .1}s`, width: '100%', maxWidth: 380 }}>
        <div style={{
          background: '#fff', borderRadius: 16, padding: '28px 28px 24px',
          boxShadow: '0 8px 40px rgba(92,51,23,.11)', border: '1px solid rgba(212,175,55,.2)',
        }}>
          <div style={{ color: '#E8652A', fontFamily: "'Lato',sans-serif", fontSize: '.75rem', letterSpacing: '.22em', marginBottom: 8, fontWeight: 700 }}>{ev.year.toUpperCase()}</div>
          <h3 style={{ fontFamily: "'Playfair Display',serif", color: '#3D2010', fontSize: '1.35rem', marginBottom: 10 }}>{ev.title}</h3>
          <p style={{ fontFamily: "'Lato',sans-serif", color: '#6B4E3D', lineHeight: 1.75, fontSize: '.93rem', marginBottom: 20 }}>{ev.desc}</p>
          <Photo height={155} label="Add your memory" />
        </div>
      </div>
    </div>
  );
}

function Journey() {
  const { ref, vis } = useReveal();
  return (
    <section id="journey" style={{ padding: '100px 24px', background: '#FAF7F0' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div ref={ref} className={`reveal ${vis ? 'revealed' : ''}`} style={{ textAlign: 'center', marginBottom: 80 }}>
          <Eyebrow>OUR JOURNEY</Eyebrow>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.9rem,5vw,3rem)', color: '#3D2010', marginBottom: 20 }}>Chapters of Our Life</h2>
          <GoldLine />
        </div>
        <div style={{ position: 'relative' }}>
          <div className="tl-line" />
          {EVENTS.map((ev, i) => <TlCard key={i} ev={ev} idx={i} />)}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── LETTER ─────────────────────────── */
const LETTER = `Dear Priyanka,

Today is your birthday.

I had a dream.

I wanted to open M2P Cocos on this special day and hand it to you as a birthday gift.

I imagined us standing together in front of our first shop with our little daughter in our arms.

Life had different plans and I could not make it happen today.

But I realized something important.

The shop is not the gift.

You are.

Our daughter is.

Our family is.

The shop will open soon.

The dream is still alive.

Every coconut we sell and every success we achieve will be built on the love, trust, and sacrifices you have given our family.

One day when M2P Cocos grows, I want everyone to know that its roots began with you.

Happy Birthday.

With all my love,
Maruthu ❤️`;

function Letter() {
  const { ref, vis } = useReveal();
  const [txt, setTxt] = useState('');
  const [done, setDone] = useState(false);
  const startedRef = useRef(false);

  useEffect(() => {
    if (vis && !startedRef.current) {
      startedRef.current = true;
      let i = 0;
      const iv = setInterval(() => {
        i += 4;
        setTxt(LETTER.slice(0, i));
        if (i >= LETTER.length) { clearInterval(iv); setDone(true); setTxt(LETTER); }
      }, 28);
      return () => clearInterval(iv);
    }
  }, [vis]);

  return (
    <section id="letter" style={{
      padding: '100px 24px',
      background: 'linear-gradient(150deg,#5C3317 0%,#3D2010 50%,#2A3D1C 100%)',
      position: 'relative', overflow: 'hidden',
    }}>
      <Leaf style={{ position: 'absolute', top: '8%', left: '4%' }} />
      <Leaf style={{ position: 'absolute', bottom: '10%', right: '4%', transform: 'scaleX(-1)', animationDelay: '2s' }} />

      <div style={{ maxWidth: 680, margin: '0 auto' }}>
        <div ref={ref} className={`reveal ${vis ? 'revealed' : ''}`} style={{ textAlign: 'center', marginBottom: 48 }}>
          <Eyebrow color="#D4AF37">WORDS FROM THE HEART</Eyebrow>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.8rem,5vw,2.8rem)', color: '#FAF7F0' }}>A Letter to My Wife</h2>
        </div>

        {/* Paper card */}
        <div className={`reveal ${vis ? 'revealed' : ''}`} style={{ transitionDelay: '.2s', position: 'relative' }}>
          {/* Stack shadow effect */}
          <div style={{ position: 'absolute', top: 6, left: 6, right: -6, bottom: -6, background: '#E0D4C0', borderRadius: 4, opacity: .5 }} />
          <div style={{ position: 'absolute', top: 3, left: 3, right: -3, bottom: -3, background: '#EDE0CA', borderRadius: 4, opacity: .7 }} />

          <div className="paper" style={{
            position: 'relative', borderRadius: 4, padding: '48px 44px 44px 68px',
            boxShadow: '0 24px 80px rgba(0,0,0,.45)', transform: 'rotate(-.4deg)',
          }}>
            {/* Red margin line */}
            <div style={{ position: 'absolute', left: 52, top: 0, bottom: 0, width: 2, background: 'rgba(220,80,60,.28)' }} />

            <div style={{
              fontFamily: "'Dancing Script',cursive",
              fontSize: 'clamp(1rem,2.4vw,1.2rem)', color: '#2C1810', lineHeight: 1.95,
              whiteSpace: 'pre-line', position: 'relative', zIndex: 1,
            }}>
              {txt}
              {!done && <span style={{ display: 'inline-block', width: 2, height: '1.1em', background: '#5C3317', animation: 'pulse .65s ease-in-out infinite', verticalAlign: 'text-bottom', marginLeft: 2 }} />}
            </div>

            <div style={{ position: 'absolute', top: 14, right: 14, fontSize: '1.3rem', opacity: .2 }}>🌿</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── PRINCESS ─────────────────────────── */
function Princess() {
  const { ref, vis } = useReveal();
  const photos = [
    { h: 200, label: 'First smile' },
    { h: 240, label: 'Our little princess' },
    { h: 210, label: 'Growing every day' },
  ];

  return (
    <section id="princess" style={{
      padding: '100px 24px', position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(160deg,#FAF7F0 0%,#EDE5D8 55%,#DDD0BE 100%)',
    }}>
      <Stars count={30} />

      <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div ref={ref} className={`reveal ${vis ? 'revealed' : ''}`} style={{ textAlign: 'center', marginBottom: 56 }}>
          <Eyebrow color="#4A7C59">OUR GREATEST JOY</Eyebrow>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.9rem,5vw,3rem)', color: '#3D2010', marginBottom: 10 }}>Our Greatest Blessing</h2>
          <div style={{ fontSize: '1.8rem', marginBottom: 18 }}>🌙 ✨ ⭐</div>
          <GoldLine />
        </div>

        {/* Photo gallery */}
        <div className={`reveal ${vis ? 'revealed' : ''}`} style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))',
          gap: 20, marginBottom: 56, transitionDelay: '.15s',
        }}>
          {photos.map((p, i) => (
            <div key={i} style={{
              borderRadius: 16, overflow: 'hidden',
              boxShadow: '0 10px 36px rgba(92,51,23,.16)',
              transform: i === 1 ? 'translateY(-10px)' : i % 2 === 0 ? 'rotate(.8deg)' : 'rotate(-.8deg)',
              transition: 'transform .35s ease',
              border: '3px solid #fff',
            }}>
              <Photo height={p.h} label={p.label} style={{ borderRadius: 0 }} />
            </div>
          ))}
        </div>

        {/* Message */}
        <div className={`reveal ${vis ? 'revealed' : ''}`} style={{
          background: 'rgba(74,124,89,.09)', border: '1px solid rgba(74,124,89,.28)',
          borderRadius: 22, padding: '44px 40px', textAlign: 'center', transitionDelay: '.25s',
        }}>
          <div style={{ fontSize: '2.2rem', marginBottom: 20 }}>👑</div>
          <p style={{
            fontFamily: "'Dancing Script',cursive",
            fontSize: 'clamp(1.1rem,2.6vw,1.4rem)', color: '#3D2010', lineHeight: 1.95,
          }}>
            "My little princess,<br /><br />
            One day you will understand why your mother and father worked so hard.<br /><br />
            This dream is being built for your future.<br /><br />
            Every step we take today is a foundation for tomorrow."
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── DREAMS ROADMAP ─────────────────────────── */
const PHASES = [
  { n: 1, title: 'M2P Cocos Shop Launch', desc: 'Opening our first retail coconut shop — the beginning of the dream made beautifully real.', icon: '🥥', col: '#E8652A' },
  { n: 2, title: 'Wholesale Coconut Distribution', desc: 'Scaling our reach to supply fresh, quality coconuts to businesses, markets, and restaurants.', icon: '🚛', col: '#D4AF37' },
  { n: 3, title: 'Farmer Network Development', desc: 'Building direct, fair-trade partnerships with coconut farmers to ensure quality from root to shelf.', icon: '🌴', col: '#4A7C59' },
  { n: 4, title: 'Village Employment Opportunities', desc: 'Creating meaningful, dignified work in our community and empowering local families to thrive.', icon: '🏘️', col: '#8B5A3C' },
  { n: 5, title: 'Building a Legacy for Our Daughter', desc: 'Everything we build today becomes her inheritance — a future rooted in love, sacrifice, and courage.', icon: '👑', col: '#D4AF37' },
];

function PhaseCard({ ph, idx }) {
  const { ref, vis } = useReveal();
  return (
    <div ref={ref} className={`reveal ${vis ? 'revealed' : ''}`} style={{ display: 'flex', gap: 18, alignItems: 'flex-start', transitionDelay: `${idx * .12}s` }}>
      {/* Icon circle */}
      <div style={{
        width: 60, height: 60, flexShrink: 0,
        background: '#2C1810', border: `2.5px solid ${ph.col}`,
        borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.45rem', position: 'relative', zIndex: 1,
        boxShadow: `0 0 20px ${ph.col}30`,
      }}>
        {ph.icon}
      </div>

      {/* Card */}
      <div className="phase-card" style={{
        flex: 1, background: 'rgba(250,247,240,.05)',
        border: `1px solid rgba(212,175,55,.22)`, borderRadius: 16, padding: '22px 24px',
      }}>
        <div style={{ color: ph.col, fontFamily: "'Lato',sans-serif", fontSize: '.75rem', letterSpacing: '.22em', marginBottom: 8, fontWeight: 700 }}>
          PHASE {ph.n}
        </div>
        <h3 style={{ fontFamily: "'Playfair Display',serif", color: '#FAF7F0', fontSize: '1.25rem', marginBottom: 8 }}>{ph.title}</h3>
        <p style={{ fontFamily: "'Lato',sans-serif", color: 'rgba(250,247,240,.7)', lineHeight: 1.75, fontSize: '.9rem' }}>{ph.desc}</p>
      </div>
    </div>
  );
}

function Dreams() {
  const { ref, vis } = useReveal();
  return (
    <section id="dreams" style={{
      padding: '100px 24px', position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(160deg,#3D2010 0%,#2C1810 50%,#1A2C1C 100%)',
    }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(74,124,89,.12) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 820, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <div ref={ref} className={`reveal ${vis ? 'revealed' : ''}`} style={{ textAlign: 'center', marginBottom: 72 }}>
          <Eyebrow color="#D4AF37">THE VISION</Eyebrow>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.9rem,5vw,3rem)', color: '#FAF7F0', marginBottom: 20 }}>Our Future Dream</h2>
          <GoldLine />
        </div>

        <div style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div style={{ position: 'absolute', left: 29, top: 60, bottom: 60, width: 2, background: 'linear-gradient(to bottom,#D4AF37,#E8652A,#4A7C59)', borderRadius: 2 }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {PHASES.map((ph, i) => <PhaseCard key={i} ph={ph} idx={i} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── PROMISE ─────────────────────────── */
function Promise() {
  const { ref, vis } = useReveal();
  return (
    <section style={{
      padding: '120px 24px', position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(150deg,#0D0703 0%,#2C1810 40%,#0D1F10 100%)',
    }}>
      <Stars count={45} />

      {/* Moon glow */}
      <div style={{
        position: 'absolute', top: '-20%', left: '50%', transform: 'translateX(-50%)',
        width: 500, height: 500,
        background: 'radial-gradient(circle,rgba(212,175,55,.1) 0%,transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ textAlign: 'center', marginBottom: 28, fontSize: '3.5rem', opacity: .55, position: 'relative', zIndex: 1 }}>🌙</div>

      <div ref={ref} style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div className={`reveal ${vis ? 'revealed' : ''}`} style={{ marginBottom: 40 }}>
          <Eyebrow color="#D4AF37">THE BIRTHDAY PROMISE</Eyebrow>
        </div>

        <div className={`reveal ${vis ? 'revealed' : ''}`} style={{ transitionDelay: '.1s' }}>
          <p style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.5rem,4vw,2.4rem)', lineHeight: 1.5, marginBottom: 20, fontStyle: 'italic', color: '#FAF7F0' }}>
            &ldquo;I could not open the shop today.
          </p>
        </div>
        <div className={`reveal ${vis ? 'revealed' : ''}`} style={{ transitionDelay: '.25s' }}>
          <p style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.5rem,4vw,2.4rem)', lineHeight: 1.5, marginBottom: 20, color: '#D4AF37' }}>
            But I promise you this.
          </p>
        </div>
        <div className={`reveal ${vis ? 'revealed' : ''}`} style={{ transitionDelay: '.4s' }}>
          <p style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.5rem,4vw,2.4rem)', lineHeight: 1.5, marginBottom: 20, fontStyle: 'italic', color: '#FAF7F0' }}>
            I will open it soon.
          </p>
        </div>

        <div className={`reveal ${vis ? 'revealed' : ''}`} style={{ transitionDelay: '.5s' }}>
          <p style={{
            fontFamily: "'Lato',sans-serif", fontStyle: 'italic',
            fontSize: 'clamp(.95rem,2.4vw,1.15rem)',
            color: 'rgba(250,247,240,.72)', lineHeight: 2.0, marginTop: 8,
          }}>
            Not merely as a business.<br />
            But as a symbol of the future<br />
            we are building together."
          </p>
        </div>
      </div>

      <Leaf style={{ position: 'absolute', bottom: '8%', left: '5%' }} />
      <Leaf style={{ position: 'absolute', top: '12%', right: '5%', transform: 'scaleX(-1)', animationDelay: '1.5s' }} />
    </section>
  );
}

/* ─────────────────────────── MEMORY WALL ─────────────────────────── */
const MEMORIES = [
  { cat: 'wedding',   h: 280, label: 'Wedding Day',         desc: 'The day we said forever' },
  { cat: 'daughter',  h: 210, label: "First Year",          desc: 'First smiles, first steps' },
  { cat: 'family',    h: 240, label: 'Together Always',     desc: 'Everyday joy at home' },
  { cat: 'wedding',   h: 190, label: 'Sacred Ceremony',     desc: 'Vows that bound our souls' },
  { cat: 'village',   h: 260, label: 'Our Village',         desc: 'Where our roots run deep' },
  { cat: 'journey',   h: 200, label: 'First Steps',         desc: 'The entrepreneurial dream begins' },
  { cat: 'daughter',  h: 230, label: 'Little Princess',     desc: 'Our greatest joy' },
  { cat: 'family',    h: 185, label: 'Family Moments',      desc: 'Simple, precious, infinite' },
  { cat: 'village',   h: 250, label: 'Farm Life',           desc: 'Nature, nurture, roots' },
  { cat: 'journey',   h: 220, label: 'Dream Planning',      desc: 'Mapping M2P Cocos' },
  { cat: 'wedding',   h: 200, label: 'Wedding Smiles',      desc: 'Joy that never fades' },
  { cat: 'daughter',  h: 265, label: 'Growing Wonder',      desc: 'Every day a new miracle' },
];

const CATS = ['all', 'wedding', 'family', 'daughter', 'journey', 'village'];

function Memories() {
  const { ref, vis } = useReveal();
  const [cat, setCat] = useState('all');
  const [lb, setLb] = useState(null);

  const shown = cat === 'all' ? MEMORIES : MEMORIES.filter(m => m.cat === cat);

  return (
    <section id="memories" style={{ padding: '100px 24px', background: '#FAF7F0' }}>
      <div style={{ maxWidth: 1040, margin: '0 auto' }}>
        <div ref={ref} className={`reveal ${vis ? 'revealed' : ''}`} style={{ textAlign: 'center', marginBottom: 48 }}>
          <Eyebrow>OUR MEMORIES</Eyebrow>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: 'clamp(1.9rem,5vw,3rem)', color: '#3D2010', marginBottom: 20 }}>Memory Wall</h2>
          <GoldLine />
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginTop: 32 }}>
            {CATS.map(c => (
              <button key={c} onClick={() => setCat(c)} className={`cat-btn ${cat === c ? 'active' : 'inactive'}`}>
                {c === 'all' ? 'All Memories' : c.charAt(0).toUpperCase() + c.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="masonry">
          {shown.map((m, i) => (
            <div key={`${cat}-${i}`} className="masonry-item" onClick={() => setLb(m)}>
              <div className="mem-card" style={{ boxShadow: '0 4px 20px rgba(92,51,23,.1)', position: 'relative' }}>
                <Photo height={m.h} label={m.label} style={{ borderRadius: 14 }} />
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  background: 'linear-gradient(to top,rgba(44,24,16,.85),transparent)',
                  padding: '32px 14px 14px', borderRadius: '0 0 14px 14px',
                }}>
                  <div style={{ color: '#D4AF37', fontFamily: "'Playfair Display',serif", fontSize: '.88rem' }}>{m.label}</div>
                  <div style={{ color: 'rgba(250,247,240,.65)', fontFamily: "'Lato',sans-serif", fontSize: '.73rem', marginTop: 3 }}>{m.desc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lb && (
        <div onClick={() => setLb(null)} style={{
          position: 'fixed', inset: 0, zIndex: 9000,
          background: 'rgba(0,0,0,.92)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
        }}>
          <div onClick={e => e.stopPropagation()} style={{ maxWidth: 560, width: '100%' }}>
            <Photo height={420} label={lb.label} style={{ borderRadius: 16, border: '2px solid rgba(212,175,55,.4)' }} />
            <div style={{ textAlign: 'center', marginTop: 20 }}>
              <div style={{ color: '#D4AF37', fontFamily: "'Playfair Display',serif", fontSize: '1.2rem' }}>{lb.label}</div>
              <div style={{ color: 'rgba(250,247,240,.65)', fontFamily: "'Lato',sans-serif", fontSize: '.85rem', marginTop: 4 }}>{lb.desc}</div>
              <button onClick={() => setLb(null)} style={{
                marginTop: 20, padding: '10px 28px', borderRadius: 50,
                border: '1px solid rgba(212,175,55,.5)', background: 'transparent',
                color: '#FAF7F0', fontFamily: "'Lato',sans-serif", cursor: 'pointer',
                fontSize: '.82rem', letterSpacing: '.1em',
              }}>CLOSE</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* ─────────────────────────── FOOTER ─────────────────────────── */
function Footer() {
  const { ref, vis } = useReveal();
  return (
    <footer style={{
      padding: '80px 24px 64px', background: '#0D0703',
      textAlign: 'center', position: 'relative', overflow: 'hidden',
    }}>
      {/* Top gold line */}
      <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 320, height: 2, background: 'linear-gradient(90deg,transparent,#D4AF37,transparent)' }} />

      <Stars count={18} />

      <div ref={ref} className={`reveal ${vis ? 'revealed' : ''}`} style={{ position: 'relative', zIndex: 1, maxWidth: 680, margin: '0 auto' }}>
        <div style={{ fontSize: '3rem', marginBottom: 28, animation: 'floatY 4s ease-in-out infinite' }}>🥥</div>

        <p style={{
          fontFamily: "'Playfair Display',serif", fontStyle: 'italic',
          fontSize: 'clamp(1.15rem,3vw,1.6rem)',
          color: '#FAF7F0', lineHeight: 2.0, marginBottom: 48,
        }}>
          "From roots to dreams,<br />
          from dreams to success,<br />
          from success to legacy."
        </p>

        <div style={{ width: 80, height: 2, background: 'rgba(212,175,55,.35)', margin: '0 auto 36px' }} />

        <div style={{ fontFamily: "'Playfair Display',serif", color: '#D4AF37', fontSize: 'clamp(1.8rem,5vw,2.8rem)', fontWeight: 700, letterSpacing: '.04em', marginBottom: 10 }}>
          M2P Cocos
        </div>

        <div style={{ fontFamily: "'Playfair Display',serif", fontStyle: 'italic', color: '#4A7C59', fontSize: 'clamp(1rem,2.5vw,1.35rem)', marginBottom: 40 }}>
          வேரிலிருந்து வெற்றிவரை
        </div>

        <div style={{ width: 60, height: 1, background: 'rgba(212,175,55,.3)', margin: '0 auto 32px' }} />

        <p style={{ fontFamily: "'Lato',sans-serif", color: 'rgba(250,247,240,.55)', fontSize: '.88rem', letterSpacing: '.04em' }}>
          Dedicated with love to Priyanka and our daughter. ❤️
        </p>

        <p style={{ fontFamily: "'Lato',sans-serif", color: 'rgba(250,247,240,.25)', fontSize: '.75rem', marginTop: 40, fontStyle: 'italic' }}>
          A birthday gift from a husband to his wife, and a promise for their daughter.
        </p>
      </div>
    </footer>
  );
}

/* ─────────────────────────── APP ─────────────────────────── */
export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div style={{ minHeight: '100vh' }}>
      <style>{GLOBAL_CSS}</style>
      {loading && <LoadingScreen done={() => setLoading(false)} />}
      {!loading && (
        <div style={{ animation: 'fadeIn .8s ease' }}>
          <Nav />
          <Hero />
          <Journey />
          <Letter />
          <Princess />
          <Dreams />
          <Promise />
          <Memories />
          <Footer />
        </div>
      )}
    </div>
  );
}
