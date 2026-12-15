'use client';

import { useState, useEffect, useRef } from 'react';

const TYPEWRITER_WORDS = ['performs.', 'scales.', 'ships fast.', 'just works.'];

export default function Hero({ hero = {}, projectCount = 45 }) {
  const [typedText, setTypedText] = useState(TYPEWRITER_WORDS[0]);
  const visualRef = useRef(null);
  const tiltRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setTypedText(TYPEWRITER_WORDS[0]);
      return undefined;
    }

    let wordIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timerId = null;

    const tick = () => {
      const word = TYPEWRITER_WORDS[wordIdx];
      setTypedText(word.slice(0, charIdx));

      if (!deleting && charIdx === word.length) {
        deleting = true;
        timerId = window.setTimeout(tick, 1400);
        return;
      }

      if (deleting && charIdx === 0) {
        deleting = false;
        wordIdx = (wordIdx + 1) % TYPEWRITER_WORDS.length;
      }

      charIdx += deleting ? -1 : 1;
      timerId = window.setTimeout(tick, deleting ? 45 : 90);
    };

    tick();
    return () => {
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, []);

  useEffect(() => {
    const visual = visualRef.current;
    const tilt = tiltRef.current;
    if (!visual || !tilt) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !window.matchMedia('(hover: hover)').matches) {
      return undefined;
    }

    const onMove = (e) => {
      const r = visual.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.transform = `rotateY(${(x * 12).toFixed(2)}deg) rotateX(${(-y * 12).toFixed(2)}deg)`;
    };

    const onLeave = () => {
      tilt.style.transform = '';
    };

    visual.addEventListener('pointermove', onMove);
    visual.addEventListener('pointerleave', onLeave);
    return () => {
      visual.removeEventListener('pointermove', onMove);
      visual.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const iconMap = {
    linkedin: 'fab fa-linkedin-in',
    whatsapp: 'fab fa-whatsapp',
    github: 'fab fa-github',
    globe: 'fas fa-globe',
    twitter: 'fab fa-twitter',
    instagram: 'fab fa-instagram',
    dribbble: 'fab fa-dribbble',
    behance: 'fab fa-behance',
  };

  const labelMap = {
    linkedin: 'LinkedIn',
    whatsapp: 'WhatsApp',
    github: 'GitHub',
    globe: 'Website',
    twitter: 'Twitter',
    instagram: 'Instagram',
    dribbble: 'Dribbble',
    behance: 'Behance',
  };

  const socials = hero.socials || {};
  const yearsExp = hero.yearsExperience || '10+';

  return (
    <section className="hero" id="home-hero">
      <div className="container hero-stack">
        {/* Row 1: Extended full-width headline */}
        <div className="hero-row-top">
          <span className="pill reveal">
            <i className="pulse" aria-hidden="true"></i>
            Available for UI/UX &amp; Front-End Roles · Mohali, Punjab
          </span>

          <h1 className="reveal" style={{ '--d': '0.1s' }}>
            <span className="line">
              Design that <span className="grad">feels alive,</span>
            </span>
            <span className="line">
              code that <span className="typed">{typedText}</span>
            </span>
          </h1>
        </div>

        {/* Row 2: Description & Visual */}
        <div className="hero-row-middle">
          <div className="hero-desc-col">
            <p className="lead reveal" style={{ '--d': '0.2s' }}>
              {hero.description}
            </p>
          </div>

          <div className="visual reveal" ref={visualRef} style={{ '--d': '0.25s' }}>
            <div className="code-card" ref={tiltRef}>
              <div className="code-top">
                <div className="code-dots">
                  <i></i>
                  <i></i>
                  <i></i>
                  <span>vishal.config.ts</span>
                </div>
                {hero.profileImage && (
                  <div className="code-avatar-pill">
                    <img src={hero.profileImage} alt="Vishal Bansal" />
                    <span>Vishal Bansal</span>
                  </div>
                )}
              </div>

              <pre className="code">
                <span className="l" style={{ animationDelay: '0.35s' }}>
                  <span className="c">// 10+ years crafting modern web UI</span>
                </span>
                <span className="l" style={{ animationDelay: '0.55s' }}>
                  <span className="k">const</span> <span className="f">developer</span> = {'{'}
                </span>
                <span className="l" style={{ animationDelay: '0.75s' }}>
                  {'  '}name: <span className="s">&quot;Vishal Bansal&quot;</span>,
                </span>
                <span className="l" style={{ animationDelay: '0.95s' }}>
                  {'  '}role: <span className="s">&quot;{hero.cardTitle || 'Senior UI / UX Dev'}&quot;</span>,
                </span>
                <span className="l" style={{ animationDelay: '1.15s' }}>
                  {'  '}stack: [<span className="s">&quot;ReactJS&quot;</span>, <span className="s">&quot;Angular&quot;</span>, <span className="s">&quot;WordPress&quot;</span>, <span className="s">&quot;Figma&quot;</span>],
                </span>
                <span className="l" style={{ animationDelay: '1.35s' }}>
                  {'  '}experience: <span className="s">&quot;{yearsExp} years&quot;</span>,
                </span>
                <span className="l" style={{ animationDelay: '1.55s' }}>
                  {'  '}projects: <span className="n">{projectCount}</span>,
                </span>
                <span className="l" style={{ animationDelay: '1.75s' }}>
                  {'  '}available: <span className="k">true</span>,
                </span>
                <span className="l" style={{ animationDelay: '1.95s' }}>
                  {'}'};
                </span>
                <span className="l" style={{ animationDelay: '2.15s' }}>
                  <span className="k">await</span> <span className="f">developer</span>.<span className="f">buildSomethingGreat</span>()
                  <span className="caret-block"></span>
                </span>
              </pre>
            </div>

            <div className="chip c1">
              <span className="swatches">
                <i style={{ background: '#7c5cff' }}></i>
                <i style={{ background: '#ff4fa3' }}></i>
                <i style={{ background: '#22d3ee' }}></i>
              </span>
              Design systems
            </div>
            <div className="chip c2">⚡ {yearsExp} Years Exp</div>
            <div className="chip c3">🚀 {projectCount}+ Live Projects</div>

            <div className="figcursor" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="#ff4fa3">
                <path d="M3 2l7.5 19 2.6-7.9L21 10.5z" />
              </svg>
              <span>Vishal</span>
            </div>
          </div>
        </div>

        {/* Row 3: CTA Buttons & Find Me On */}
        <div className="hero-row-bottom reveal" style={{ '--d': '0.3s' }}>
          <div className="cta">
            <a href="#contact" className="btn btn-primary magnet">
              Start a project <span className="arrow">→</span>
            </a>
            <a
              href={hero.resumeUrl || '/Vishal_Bansal_Resume.pdf'}
              download="Vishal_Bansal_Resume.pdf"
              className="btn magnet"
            >
              <i className="fas fa-download"></i> Resume
            </a>
            <a href="#work" className="btn magnet">
              See my work
            </a>
          </div>

          <div className="socials">
            <span>Find me on</span>
            {Object.entries(socials).map(([key, url]) => {
              if (!url) return null;
              return (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={labelMap[key] || key}
                >
                  <i className={iconMap[key] || 'fas fa-link'}></i>
                  <span>{labelMap[key] || key}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
