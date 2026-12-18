'use client';

import { useState, useEffect } from 'react';

const THURSDAY_CSS = `
:root, [data-theme="dark"] {
  --bg: #0a0618; --bg2: #110a28; --card: #170e32; --line: #2d2152;
  --text: #f7f4ff; --muted: #a9a0cc; --accent: #ff5ea8; --accent-ink: #ffffff; --accent2: #7c5cff; --accent3: #22d3ee;
  --grad: linear-gradient(120deg, #ff5ea8 0%, #8b5cf6 55%, #22d3ee 100%);
  --radius: 20px; --maxw: 1160px;
}
[data-theme="light"] {
  --bg: #fff8f1; --bg2: #fdeee2; --card: #ffffff; --line: #f0d9c6;
  --text: #1b1035; --muted: #6b5f86; --accent: #e11d74; --accent-ink: #ffffff; --accent2: #6d3df5; --accent3: #0891b2;
  --grad: linear-gradient(120deg, #ff3d8b 0%, #7c3aed 55%, #06b6d4 100%);
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body { background: var(--bg); color: var(--text); font-family: 'Inter', system-ui, sans-serif; line-height: 1.65; -webkit-font-smoothing: antialiased; overflow-x: hidden; transition: background .3s, color .3s; }
a { color: inherit; text-decoration: none; }
.wrap { max-width: var(--maxw); margin: 0 auto; padding: 0 24px; }
h1, h2, h3 { font-family: 'Bricolage Grotesque', 'Inter', sans-serif; line-height: 1.05; letter-spacing: -.03em; }
.mono { font-family: 'JetBrains Mono', monospace; font-size: .78rem; letter-spacing: .08em; text-transform: uppercase; color: var(--muted); }

.glow { position: fixed; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
.glow i { position: absolute; border-radius: 50%; filter: blur(120px); opacity: .3; }
.glow i:nth-child(1) { width: 520px; height: 520px; background: var(--accent2); top: -140px; right: -100px; }
.glow i:nth-child(2) { width: 420px; height: 420px; background: var(--accent); bottom: -140px; left: -120px; opacity: .22; }
.glow i:nth-child(3) { width: 340px; height: 340px; background: var(--accent3); top: 45%; left: 55%; opacity: .14; }
main, header, footer { position: relative; z-index: 1; }

header { position: sticky; top: 0; z-index: 50; backdrop-filter: blur(14px); background: color-mix(in srgb, var(--bg) 78%, transparent); border-bottom: 1px solid var(--line); }
.nav { display: flex; align-items: center; justify-content: space-between; height: 68px; }
.logo { font-family: 'Bricolage Grotesque'; font-weight: 800; font-size: 1.25rem; display: flex; align-items: center; gap: 10px; }
.logo b { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 10px; background: var(--grad); color: #fff; font-size: .95rem; }
nav ul { display: flex; gap: 30px; list-style: none; }
nav a { font-size: .92rem; color: var(--muted); transition: color .2s; }
nav a:hover { color: var(--text); }
.actions { display: flex; gap: 10px; align-items: center; }
.icon-btn { width: 40px; height: 40px; border-radius: 12px; border: 1px solid var(--line); background: var(--card); color: var(--text); cursor: pointer; display: grid; place-items: center; font-size: 1rem; }
.menu-btn { display: none; }
.btn { display: inline-flex; align-items: center; gap: 10px; padding: 13px 24px; border-radius: 999px; font-weight: 600; font-size: .95rem; border: 1px solid transparent; cursor: pointer; transition: transform .2s, box-shadow .2s; font-family: inherit; }
.btn-primary { background: var(--grad); background-size: 140% 100%; color: #fff; }
.btn-primary:hover { transform: translateY(-2px); background-position: 100% 0; box-shadow: 0 12px 34px -8px var(--accent); }
.btn-ghost { border-color: var(--line); background: transparent; color: var(--text); }
.btn-ghost:hover { border-color: var(--text); }

.hero { padding: 96px 0 72px; }
.badge { display: inline-flex; align-items: center; gap: 10px; padding: 8px 16px; border: 1px solid var(--line); border-radius: 999px; background: var(--card); font-size: .84rem; color: var(--muted); }
.dot { width: 8px; height: 8px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 0 var(--accent); animation: pulse 2s infinite; }
@keyframes pulse { 70% { box-shadow: 0 0 0 10px transparent; } 100% { box-shadow: 0 0 0 0 transparent; } }
.hero h1 { font-size: clamp(2.8rem, 8.4vw, 6.2rem); margin: 28px 0 24px; font-weight: 800; }
.hero h1 em { font-style: normal; background: var(--grad); -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent; }
.hero h1 span.out { -webkit-text-stroke: 1.5px var(--text); color: transparent; }
.hero p.lead { max-width: 620px; color: var(--muted); font-size: 1.12rem; }
.cta { display: flex; gap: 14px; flex-wrap: wrap; margin-top: 36px; }
.stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-top: 72px; }
.stat { padding: 24px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--card); }
.stat strong { display: block; font-family: 'Bricolage Grotesque'; font-size: 2.5rem; letter-spacing: -.04em; line-height: 1; background: var(--grad); -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent; }
.stat span { color: var(--muted); font-size: .88rem; }

.marquee { border-block: 1px solid var(--line); background: var(--bg2); overflow: hidden; padding: 20px 0; }
.track { display: flex; gap: 48px; width: max-content; animation: scroll 30s linear infinite; }
.track span { font-family: 'Bricolage Grotesque'; font-weight: 700; font-size: 1.6rem; white-space: nowrap; display: flex; align-items: center; gap: 48px; }
.track span::after { content: "✦"; color: var(--accent); font-size: 1rem; }
@keyframes scroll { to { transform: translateX(-50%); } }

section { padding: 104px 0; }
.sec-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; margin-bottom: 52px; flex-wrap: wrap; }
.sec-head h2 { font-size: clamp(2.1rem, 5vw, 3.6rem); max-width: 700px; margin-top: 12px; }

.about { display: grid; grid-template-columns: 1fr 1.2fr; gap: 56px; align-items: start; }
.portrait { aspect-ratio: 4/5; border-radius: var(--radius); border: 1px solid var(--line); background: radial-gradient(circle at 25% 15%, var(--accent2), transparent 55%), radial-gradient(circle at 85% 85%, var(--accent), transparent 50%), radial-gradient(circle at 10% 90%, var(--accent3), transparent 45%), var(--card); display: grid; place-items: center; font-family: 'Bricolage Grotesque'; font-weight: 800; font-size: 7rem; color: color-mix(in srgb, var(--text) 90%, transparent); position: relative; overflow: hidden; }
.portrait img { width: 100%; height: 100%; object-fit: cover; object-position: center top; display: block; }
.portrait small { position: absolute; left: 18px; bottom: 16px; font-family: 'JetBrains Mono'; font-size: .7rem; background: #0006; color: #fff; padding: 4px 10px; border-radius: 8px; }
.about p { color: var(--muted); font-size: 1.08rem; margin-bottom: 18px; }
.about p strong { color: var(--text); font-weight: 600; }
.chips { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 26px; }
.chip { padding: 9px 16px; border: 1px solid var(--line); border-radius: 999px; font-size: .88rem; background: var(--card); }

.services { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.card { padding: 32px; border: 1px solid var(--line); border-radius: var(--radius); background: var(--card); transition: transform .3s, border-color .3s; position: relative; overflow: hidden; }
.card:hover { transform: translateY(-6px); border-color: var(--accent); box-shadow: 0 18px 40px -22px var(--accent); }
.card .no { font-family: 'JetBrains Mono'; font-size: .78rem; color: var(--accent); }
.card h3 { font-size: 1.6rem; margin: 46px 0 12px; }
.card p { color: var(--muted); font-size: .95rem; }

.work { display: grid; gap: 22px; }
.proj { display: grid; grid-template-columns: 1.1fr 1fr; gap: 0; border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; background: var(--card); transition: border-color .3s; }
.proj:hover { border-color: var(--accent); }
.proj:nth-child(even) { grid-template-columns: 1fr 1.1fr; }
.proj:nth-child(even) .thumb { order: 2; }
.thumb { min-height: 300px; position: relative; display: grid; place-items: center; overflow: hidden; }
.thumb::before { content: ""; position: absolute; inset: 0; background: var(--g); transition: transform .6s; }
.proj:hover .thumb::before { transform: scale(1.07); }
.thumb img { position: relative; z-index: 1; width: 86%; height: 82%; object-fit: cover; object-position: top center; border-radius: 14px; border: 1px solid #fff4; box-shadow: 0 20px 40px -15px #0009; }
.thumb b { position: relative; font-family: 'Bricolage Grotesque'; font-size: 3.4rem; color: #fff; mix-blend-mode: overlay; font-weight: 800; }
.info { padding: 42px; display: flex; flex-direction: column; justify-content: center; gap: 16px; }
.info h3 { font-size: 2rem; }
.info p { color: var(--muted); }
.tags { display: flex; gap: 8px; flex-wrap: wrap; }
.tags span { font-family: 'JetBrains Mono'; font-size: .72rem; padding: 5px 11px; border-radius: 8px; background: var(--bg2); border: 1px solid var(--line); color: var(--muted); }
.link { font-weight: 600; display: inline-flex; gap: 8px; align-items: center; color: var(--accent); margin-top: 6px; transition: gap .2s; }
.link:hover { gap: 14px; }

.steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; counter-reset: s; }
.step { padding: 28px; border-top: 2px solid var(--line); counter-increment: s; transition: border-color .3s; }
.step:hover { border-color: var(--accent); }
.step::before { content: "0" counter(s); font-family: 'JetBrains Mono'; color: var(--accent); font-size: .85rem; }
.step h3 { font-size: 1.3rem; margin: 14px 0 8px; }
.step p { color: var(--muted); font-size: .92rem; }

.contact { text-align: center; padding: 84px 40px; border: 1px solid var(--line); border-radius: 32px; background: radial-gradient(ellipse at 20% 0%, color-mix(in srgb, var(--accent) 26%, transparent), transparent 60%), radial-gradient(ellipse at 85% 100%, color-mix(in srgb, var(--accent3) 22%, transparent), transparent 60%), var(--card); }
.contact h2 { font-size: clamp(2.4rem, 7vw, 5.2rem); margin: 18px auto 22px; max-width: 900px; }
.contact p { color: var(--muted); max-width: 520px; margin: 0 auto 34px; }
footer { padding: 36px 0 48px; color: var(--muted); font-size: .88rem; }
.foot { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; border-top: 1px solid var(--line); padding-top: 28px; }
.socials { display: flex; gap: 22px; flex-wrap: wrap; }
.socials a:hover { color: var(--text); }

.rv { opacity: 0; transform: translateY(28px); transition: opacity .8s, transform .8s; }
.rv.in { opacity: 1; transform: none; }

@media (max-width: 900px) {
  .about, .proj, .proj:nth-child(even) { grid-template-columns: 1fr; }
  .proj:nth-child(even) .thumb { order: 0; }
  .services { grid-template-columns: 1fr; }
  .steps, .stats { grid-template-columns: 1fr 1fr; }
  .portrait { max-width: 380px; }
  .menu-btn { display: grid; }
  nav { position: absolute; top: 68px; left: 0; right: 0; background: var(--bg); border-bottom: 1px solid var(--line); display: none; }
  nav.open { display: block; }
  nav ul { flex-direction: column; gap: 0; padding: 12px 24px; }
  nav li a { display: block; padding: 14px 0; border-bottom: 1px solid var(--line); }
  .hire { display: none; }
}
@media (max-width: 520px) { .steps { grid-template-columns: 1fr; } .info { padding: 28px; } .contact { padding: 56px 22px; } }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } .rv { opacity: 1; transform: none; } }
`;

const THUMB_GRADS = [
  'linear-gradient(135deg,#8b5cf6,#ec4899)',
  'linear-gradient(135deg,#ff5ea8,#ff9a3c)',
  'linear-gradient(135deg,#22d3ee,#6366f1)',
];

export default function ThursdayTemplate({ data }) {
  const [theme, setTheme] = useState('dark');
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  const hero = data.hero || {};
  const projects = data.projects || [];
  const contact = data.contact || {};
  const email = contact.email || 'saibansal87@gmail.com';
  const yearsExp = hero.yearsExperience || '10+';
  const numericYears = parseInt(String(yearsExp).replace(/\D/g, ''), 10) || 10;

  useEffect(() => {
    try {
      const saved = localStorage.getItem('theme-thursday');
      const initial = saved === 'light' ? 'light' : 'dark';
      setTheme(initial);
      document.documentElement.dataset.theme = initial;
    } catch {
      document.documentElement.dataset.theme = 'dark';
    }
    return () => {
      delete document.documentElement.dataset.theme;
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme-thursday', next);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const cleanups = [];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('in');
          e.target.querySelectorAll('[data-count]').forEach((c) => {
            if (c.dataset.counted) return;
            c.dataset.counted = '1';
            const to = Number(c.dataset.count || 0);
            let n = 0;
            const iv = window.setInterval(() => {
              n += 1;
              c.textContent = `${n}${n >= to ? '+' : ''}`;
              if (n >= to) window.clearInterval(iv);
            }, 90);
            cleanups.push(() => window.clearInterval(iv));
          });
          io.unobserve(e.target);
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.rv').forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, [data, showAll]);

  const displayedProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: THURSDAY_CSS }} />
      <div className="glow">
        <i></i>
        <i></i>
        <i></i>
      </div>

      <header>
        <div className="wrap nav">
          <a href="#top" className="logo" onClick={() => setMenuOpen(false)}>
            <b>VB</b>Vishal Bansal
          </a>
          <nav className={menuOpen ? 'open' : ''} aria-label="Main">
            <ul>
              <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
              <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
              <li><a href="#work" onClick={() => setMenuOpen(false)}>Work</a></li>
              <li><a href="#process" onClick={() => setMenuOpen(false)}>Process</a></li>
              <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
            </ul>
          </nav>
          <div className="actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title="Toggle theme"
            >
              ◐
            </button>
            <a href="#contact" className="btn btn-primary hire">
              Hire me
            </a>
            <button
              type="button"
              className="icon-btn menu-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Menu"
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <div className="wrap hero">
          <span className="badge rv">
            <i className="dot"></i> Available for new projects
          </span>
          <h1 className="rv">
            Senior UI &amp; <span className="out">UI/UX</span> Developer crafting{' '}
            <em>fast, beautiful</em> interfaces.
          </h1>
          <p className="lead rv">
            I&apos;m Vishal Bansal —{' '}
            {hero.description ||
              '10+ years turning designs into polished, accessible, high-performance products with React, Angular, Ionic and WordPress.'}
          </p>
          <div className="cta rv">
            <a href="#work" className="btn btn-primary">
              View my work →
            </a>
            <a
              href={hero.resumeUrl || '/Vishal_Bansal_Resume.pdf'}
              download="Vishal_Bansal_Resume.pdf"
              className="btn btn-ghost"
            >
              Resume ↓
            </a>
            <a href="#contact" className="btn btn-ghost">
              Let&apos;s talk
            </a>
          </div>
          <div className="stats rv">
            <div className="stat">
              <strong data-count={numericYears}>0</strong>
              <span>Years of experience</span>
            </div>
            <div className="stat">
              <strong>React</strong>
              <span>&amp; AngularJS apps</span>
            </div>
            <div className="stat">
              <strong>Ionic</strong>
              <span>Hybrid mobile apps</span>
            </div>
            <div className="stat">
              <strong>{projects.length}+</strong>
              <span>Delivered projects</span>
            </div>
          </div>
        </div>

        <div className="marquee" aria-hidden="true">
          <div className="track">
            {[
              'ReactJS',
              'AngularJS',
              'Ionic',
              'WordPress',
              'UI/UX Design',
              'Front-End',
              'Responsive',
              'Design Systems',
            ].map((t) => (
              <span key={`a-${t}`}>{t}</span>
            ))}
            {[
              'ReactJS',
              'AngularJS',
              'Ionic',
              'WordPress',
              'UI/UX Design',
              'Front-End',
              'Responsive',
              'Design Systems',
            ].map((t) => (
              <span key={`b-${t}`}>{t}</span>
            ))}
          </div>
        </div>

        <section id="about">
          <div className="wrap about">
            <div className="portrait rv">
              {hero.profileImage && !photoError ? (
                <img
                  src={hero.profileImage}
                  alt="Vishal Bansal"
                  onError={() => setPhotoError(true)}
                />
              ) : (
                'VB'
              )}
              <small>// Vishal Bansal</small>
            </div>
            <div className="rv">
              <span className="mono">About me</span>
              <h2 style={{ fontSize: 'clamp(2rem,4.4vw,3.2rem)', margin: '12px 0 24px' }}>
                Design sensibility, engineering discipline.
              </h2>
              <p>
                I&apos;m a <strong>Senior UI &amp; UI/UX Developer</strong> who sits where design
                meets code. With over a decade in front-end development, I build interfaces that
                look sharp, feel effortless and scale cleanly.
              </p>
              <p>
                {hero.professionalSummary ||
                  'From ReactJS and AngularJS web apps to Ionic mobile experiences and bespoke WordPress sites, I care about spacing, motion, accessibility and performance.'}
              </p>
              <div className="chips">
                {[
                  'HTML5 / CSS3',
                  'JavaScript',
                  'ReactJS',
                  'AngularJS',
                  'Ionic',
                  'WordPress',
                  'UI/UX Design',
                  'Responsive Design',
                ].map((c) => (
                  <span key={c} className="chip">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="services"
          style={{ background: 'var(--bg2)', borderBlock: '1px solid var(--line)' }}
        >
          <div className="wrap">
            <div className="sec-head rv">
              <div>
                <span className="mono">What I do</span>
                <h2>Everything from wireframe to production.</h2>
              </div>
            </div>
            <div className="services">
              {[
                ['01', 'Front-End Development', 'Pixel-perfect, semantic and performant interfaces built with React, Angular and modern CSS.'],
                ['02', 'UI/UX Design', 'User flows, wireframes and high-fidelity UI that balance business goals with real user needs.'],
                ['03', 'Mobile & Hybrid Apps', 'Cross-platform mobile apps with Ionic that feel native and ship from a single codebase.'],
                ['04', 'WordPress Development', 'Custom themes and plugins, fast and easy for your team to manage and extend.'],
                ['05', 'Responsive & Accessible', 'Layouts that adapt beautifully to every screen and follow accessibility best practices.'],
                ['06', 'Design Systems', 'Reusable component libraries and tokens that keep large products consistent and fast to build.'],
              ].map(([no, title, desc]) => (
                <article key={no} className="card rv">
                  <span className="no">{no}</span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="work">
          <div className="wrap">
            <div className="sec-head rv">
              <div>
                <span className="mono">Selected work</span>
                <h2>Projects I&apos;m proud of.</h2>
              </div>
              {projects.length > 3 && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setShowAll((v) => !v)}
                >
                  {showAll ? 'Show Top 3' : `View All ${projects.length} Projects`}
                </button>
              )}
            </div>

            <div className="work">
              {displayedProjects.map((project, idx) => (
                <article key={project.id} className="proj rv">
                  <div
                    className="thumb"
                    style={{ '--g': THUMB_GRADS[idx % THUMB_GRADS.length] }}
                  >
                    {project.image ? (
                      <img src={project.image} alt={project.title} loading="lazy" />
                    ) : (
                      <b>{String(idx + 1).padStart(2, '0')}</b>
                    )}
                  </div>
                  <div className="info">
                    <span className="mono">{project.duration || 'Project'}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tags">
                      {(project.tags || []).slice(0, 4).map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="link"
                      >
                        Visit live site →
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="process"
          style={{ background: 'var(--bg2)', borderBlock: '1px solid var(--line)' }}
        >
          <div className="wrap">
            <div className="sec-head rv">
              <div>
                <span className="mono">How I work</span>
                <h2>A simple, transparent process.</h2>
              </div>
            </div>
            <div className="steps">
              <div className="step rv"><h3>Discover</h3><p>Understand goals, users and constraints before touching a pixel.</p></div>
              <div className="step rv"><h3>Design</h3><p>Wireframes and UI concepts, refined with your feedback.</p></div>
              <div className="step rv"><h3>Develop</h3><p>Clean, tested, responsive code built to scale.</p></div>
              <div className="step rv"><h3>Deliver</h3><p>Launch, handoff and support so the product keeps improving.</p></div>
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="wrap">
            <div className="contact rv">
              <span className="mono">Got a project?</span>
              <h2>Let&apos;s build something great together.</h2>
              <p>
                Open to freelance, contract and full-time opportunities. Tell me about your idea
                and I&apos;ll get back to you.
              </p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <a className="btn btn-primary" href={`mailto:${email}`}>
                  {email} ↗
                </a>
                {contact.whatsappUrl && (
                  <a
                    className="btn btn-ghost"
                    href={contact.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot">
          <span>© {new Date().getFullYear()} Vishal Bansal. All rights reserved.</span>
          <div className="socials">
            {Object.entries(hero.socials || {}).map(([k, u]) =>
              u ? (
                <a key={k} href={u} target="_blank" rel="noreferrer">
                  {k}
                </a>
              ) : null
            )}
          </div>
        </div>
      </footer>
    </>
  );
}
