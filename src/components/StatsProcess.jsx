'use client';

import { useEffect, useRef } from 'react';

const STEPS = [
  {
    no: '01',
    title: 'Discover',
    desc: 'Align on user goals, business scope, and information architecture.',
  },
  {
    no: '02',
    title: 'Design',
    desc: 'Wireframes and high-fidelity Figma / Adobe XD prototypes built to convert.',
  },
  {
    no: '03',
    title: 'Develop',
    desc: 'Clean, responsive React, Angular, or WordPress code tested across browsers.',
  },
  {
    no: '04',
    title: 'Launch',
    desc: 'Performance tuning, SEO polish, deployment, and post-launch support.',
  },
];

export default function StatsProcess({ projectCount = 45, yearsExperience = '10+' }) {
  const statsRef = useRef(null);
  const numericYears = parseInt(String(yearsExperience).replace(/\D/g, ''), 10) || 10;

  useEffect(() => {
    const container = statsRef.current;
    if (!container) return undefined;

    const counters = Array.from(container.querySelectorAll('[data-count]'));
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const end = Number(el.dataset.count || 0);
          const suffix = el.dataset.suffix || '';

          if (prefersReducedMotion) {
            el.textContent = `${end}${suffix}`;
            obs.unobserve(el);
            return;
          }

          const t0 = performance.now();
          const dur = 1400;
          const tick = (now) => {
            const p = Math.min((now - t0) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 4);
            el.textContent = `${Math.round(end * eased)}${p === 1 ? suffix : ''}`;
            if (p < 1) {
              window.requestAnimationFrame(tick);
            }
          };
          window.requestAnimationFrame(tick);
          obs.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [projectCount, numericYears]);

  return (
    <>
      <section style={{ paddingTop: 0 }}>
        <div className="container stats" ref={statsRef}>
          <div className="spot stat reveal">
            <b className="grad" data-count={projectCount} data-suffix="+">
              0
            </b>
            <span>Projects delivered</span>
          </div>
          <div className="spot stat reveal" style={{ '--d': '0.1s' }}>
            <b className="grad" data-count={numericYears} data-suffix="+">
              0
            </b>
            <span>Years of experience</span>
          </div>
          <div className="spot stat reveal" style={{ '--d': '0.2s' }}>
            <b className="grad" data-count="4" data-suffix="+">
              0
            </b>
            <span>Tech agencies &amp; teams</span>
          </div>
          <div className="spot stat reveal" style={{ '--d': '0.3s' }}>
            <b className="grad" data-count="98" data-suffix="%">
              0
            </b>
            <span>Responsive UI &amp; speed focus</span>
          </div>
        </div>
      </section>

      <section id="process" style={{ paddingTop: '20px' }}>
        <div className="container">
          <div className="sec-head">
            <span className="eyebrow reveal">03 — Workflow</span>
            <h2 className="sec-title reveal" style={{ '--d': '0.1s' }}>
              From idea to <span className="grad">launch</span> in four steps
            </h2>
          </div>

          <div className="steps">
            {STEPS.map((step, idx) => (
              <div
                key={step.no}
                className="spot step reveal"
                style={idx > 0 ? { '--d': `${idx * 0.1}s` } : undefined}
              >
                <div className="no">{step.no}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
