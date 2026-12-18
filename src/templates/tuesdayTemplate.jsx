'use client';

import { useState, useEffect, useRef } from 'react';

const TUESDAY_CSS = `
:root {
  --blue: #2b3cff; --cream: #fff8e8; --ink: #0d0d12;
  --lime: #c8ff3a; --coral: #ff6a4d; --pink: #ffb3e1; --yellow: #ffe14d; --sky: #7fd8ff; --violet: #a78bff;
  --bw: 3px; --sh: 8px 8px 0 var(--ink); --maxw: 1140px;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  background: var(--blue); color: var(--ink); font-family: 'DM Sans', system-ui, sans-serif;
  line-height: 1.6; overflow-x: hidden; padding-bottom: 110px;
  background-image: linear-gradient(#ffffff26 1px, transparent 1px), linear-gradient(90deg, #ffffff26 1px, transparent 1px);
  background-size: 44px 44px;
}
a { color: inherit; text-decoration: none; }
h1, h2, h3 { font-family: 'Unbounded', sans-serif; letter-spacing: -.04em; line-height: 1.05; font-weight: 800; }
.mono { font-family: 'Space Mono', monospace; font-weight: 700; font-size: .74rem; letter-spacing: .06em; text-transform: uppercase; }
.wrap { max-width: var(--maxw); margin: 0 auto; padding: 0 22px; position: relative; }

#boot { position: fixed; inset: 0; z-index: 999; background: var(--ink); color: var(--lime); display: grid; place-items: center; font-family: 'Space Mono', monospace; transition: opacity .5s, visibility .5s; }
#boot.done { opacity: 0; visibility: hidden; pointer-events: none; }
#boot div { width: min(380px, 84vw); }
#boot p { margin-bottom: 14px; font-size: .95rem; }
#boot .pb { height: 18px; border: 2px solid var(--lime); padding: 2px; }
#boot .pb i { display: block; height: 100%; width: 0; background: var(--lime); animation: pb .9s steps(12) forwards; }
@keyframes pb { to { width: 100%; } }

.menubar { position: fixed; top: 0; left: 0; right: 0; height: 42px; z-index: 90; background: var(--cream); border-bottom: var(--bw) solid var(--ink); display: flex; align-items: center; justify-content: space-between; padding: 0 16px; font-weight: 700; font-size: .9rem; }
.menubar .l { display: flex; align-items: center; gap: 22px; }
.menubar .brand { font-family: 'Unbounded'; font-weight: 800; display: flex; gap: 8px; align-items: center; }
.menubar .brand i { width: 16px; height: 16px; border: 2px solid var(--ink); background: var(--lime); border-radius: 5px; display: block; animation: flip 5s ease-in-out infinite; }
@keyframes flip { 40%, 60% { transform: rotate(180deg) scale(1.15); background: var(--coral); } }
.menubar nav { display: flex; gap: 4px; }
.menubar nav a { padding: 3px 12px; border-radius: 8px; font-weight: 500; }
.menubar nav a:hover { background: var(--ink); color: var(--cream); }
.menubar .r { display: flex; align-items: center; gap: 14px; }
.clock { font-family: 'Space Mono'; font-size: .82rem; }
.burger { display: none; background: var(--yellow); border: 2px solid var(--ink); border-radius: 8px; padding: 2px 10px; font-size: 1rem; cursor: pointer; }

.win { background: var(--cream); border: var(--bw) solid var(--ink); border-radius: 16px; box-shadow: var(--sh); overflow: hidden; }
.tb { display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-bottom: var(--bw) solid var(--ink); background: var(--tc, var(--yellow)); user-select: none; }
.tb .dots { display: flex; gap: 7px; }
.tb .dots button { width: 15px; height: 15px; border-radius: 50%; border: 2px solid var(--ink); cursor: pointer; padding: 0; }
.tb .dots button:nth-child(1) { background: var(--coral); }
.tb .dots button:nth-child(2) { background: var(--yellow); }
.tb .dots button:nth-child(3) { background: var(--lime); }
.tb .dots button:hover { transform: scale(1.25); }
.tb .ttl { flex: 1; text-align: center; font-family: 'Space Mono'; font-weight: 700; font-size: .8rem; }
.tb .sp { width: 52px; }
.bd { padding: 30px; transition: max-height .4s, padding .4s; }
.win.min .bd { display: none; }
.shake { animation: shake .4s; }
@keyframes shake { 25% { transform: translateX(-8px) rotate(-1deg); } 75% { transform: translateX(8px) rotate(1deg); } }

.btn { display: inline-flex; align-items: center; gap: 10px; padding: 13px 24px; border: var(--bw) solid var(--ink); border-radius: 12px; font-weight: 700; background: var(--cream); box-shadow: 4px 4px 0 var(--ink); transition: transform .12s, box-shadow .12s; cursor: pointer; font-family: inherit; font-size: .95rem; }
.btn:hover { transform: translate(-2px,-2px); box-shadow: 6px 6px 0 var(--ink); }
.btn:active { transform: translate(3px,3px); box-shadow: 1px 1px 0 var(--ink); }
.btn.lime { background: var(--lime); } .btn.dark { background: var(--ink); color: var(--cream); } .btn.coral { background: var(--coral); }

.desk { position: relative; min-height: 100vh; padding: 110px 22px 80px; overflow: hidden; }
.bigtxt { position: absolute; left: 50%; top: 50%; transform: translate(-50%,-50%); font-family: 'Unbounded'; font-weight: 800; font-size: clamp(7rem, 26vw, 22rem); color: transparent; -webkit-text-stroke: 3px #ffffff40; white-space: nowrap; pointer-events: none; animation: slide 16s ease-in-out infinite alternate; }
@keyframes slide { from { transform: translate(-54%,-50%); } to { transform: translate(-46%,-50%); } }
.hello { position: relative; z-index: 5; width: min(660px, 100%); margin: 0 auto; }
.hello .tag { display: inline-flex; align-items: center; gap: 8px; background: var(--lime); border: 2px solid var(--ink); border-radius: 999px; padding: 4px 14px; }
.hello .tag i { width: 9px; height: 9px; border-radius: 50%; background: var(--ink); animation: blink 1.2s steps(2) infinite; }
@keyframes blink { 50% { opacity: .15; } }
.hello h1 { font-size: clamp(2.2rem, 5.6vw, 4rem); margin: 18px 0 8px; }
.hello h1 span { background: var(--pink); padding: 0 .12em; border: var(--bw) solid var(--ink); border-radius: 12px; display: inline-block; transform: rotate(-2deg); }
.hello h2 { font-size: clamp(1rem, 2.2vw, 1.35rem); font-family: 'DM Sans'; letter-spacing: -.01em; font-weight: 700; margin-bottom: 16px; }
.hello p { max-width: 520px; font-weight: 500; }
.hello .cta { display: flex; gap: 14px; flex-wrap: wrap; margin-top: 26px; }
.caret { display: inline-block; width: .5em; height: 1em; background: var(--ink); vertical-align: -.12em; animation: blink 1s steps(2) infinite; }

.fl { position: absolute; z-index: 6; }
.icons { left: 3%; top: 110px; display: grid; gap: 20px; }
.icon { display: flex; flex-direction: column; align-items: center; gap: 6px; width: 86px; color: #fff; font-weight: 700; font-size: .8rem; text-align: center; transition: transform .2s; }
.icon b { display: grid; place-items: center; width: 62px; height: 62px; border-radius: 16px; border: var(--bw) solid var(--ink); background: var(--c); font-size: 1.7rem; box-shadow: 4px 4px 0 var(--ink); color: var(--ink); }
.icon:hover { transform: translateY(-6px) rotate(-4deg); }
.icon:hover b { animation: wob .5s; }
@keyframes wob { 30% { transform: rotate(-12deg); } 70% { transform: rotate(10deg); } }
.note { right: 5%; top: 120px; width: 200px; background: var(--yellow); border: var(--bw) solid var(--ink); padding: 18px 18px 16px; box-shadow: 6px 6px 0 var(--ink); rotate: 6deg; font-weight: 700; }
.note::before { content: ""; position: absolute; top: -14px; left: 50%; width: 70px; height: 24px; margin-left: -35px; background: #ff6a4dcc; border: 2px solid var(--ink); rotate: -4deg; }
.note big { display: block; font-family: 'Unbounded'; font-size: 2.8rem; line-height: 1; letter-spacing: -.05em; }
.badge { right: 7%; top: 340px; width: 150px; height: 150px; border-radius: 50%; background: var(--lime); border: var(--bw) solid var(--ink); box-shadow: 5px 5px 0 var(--ink); display: grid; place-items: center; }
.badge svg { position: absolute; inset: 6px; width: calc(100% - 12px); animation: rot 14s linear infinite; }
@keyframes rot { to { transform: rotate(360deg); } }
.badge span { font-size: 2.2rem; animation: wig 3s ease-in-out infinite; }
@keyframes wig { 50% { transform: rotate(14deg) scale(1.15); } }
.mini { right: 4%; top: 530px; width: 240px; }
.mini .bd { padding: 14px 16px; font-family: 'Space Mono'; font-size: .78rem; line-height: 1.8; }
.mini .bd b { background: var(--lime); padding: 0 6px; border-radius: 4px; }
.fl-right { display: none; }
@media (min-width: 1240px) { .fl-right { display: block; } }

section { padding: 70px 0; position: relative; }
.sh { display: flex; align-items: center; gap: 16px; margin-bottom: 34px; color: #fff; flex-wrap: wrap; }
.sh h2 { font-size: clamp(1.8rem, 4.4vw, 3rem); }
.sh .chip { background: var(--lime); color: var(--ink); border: 2px solid var(--ink); border-radius: 999px; padding: 3px 14px; }
.sh .ln { flex: 1; height: 4px; background: repeating-linear-gradient(90deg, #fff 0 12px, transparent 12px 22px); min-width: 40px; }

.ab { display: grid; grid-template-columns: .8fr 1.2fr; gap: 30px; align-items: center; }
.frame { aspect-ratio: 1; border: var(--bw) solid var(--ink); border-radius: 18px; background: var(--lime); position: relative; overflow: hidden; }
.frame::before { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(45deg, #0d0d1214 0 2px, transparent 2px 14px); z-index: 0; }
.frame img { position: relative; z-index: 1; width: 100%; height: 100%; object-fit: cover; object-position: center top; display: block; }
.frame svg { position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); width: 90%; z-index: 1; animation: peek 4s ease-in-out infinite; }
@keyframes peek { 50% { transform: translateX(-50%) translateY(-8px); } }
.frame .tg { position: absolute; left: 10px; top: 10px; z-index: 2; background: var(--cream); border: 2px solid var(--ink); border-radius: 8px; padding: 2px 9px; }
.ab p { font-weight: 500; font-size: 1.07rem; margin-bottom: 14px; }
.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 20px; }
.stat { border: var(--bw) solid var(--ink); border-radius: 14px; padding: 14px; background: var(--c); transition: transform .2s; }
.stat:hover { transform: translateY(-5px) rotate(-1.5deg); }
.stat strong { display: block; font-family: 'Unbounded'; font-size: 1.9rem; letter-spacing: -.05em; line-height: 1; }
.stat span { font-size: .8rem; font-weight: 700; }

.apps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.app { background: var(--cream); border: var(--bw) solid var(--ink); border-radius: 18px; padding: 22px; box-shadow: 6px 6px 0 var(--ink); display: flex; flex-direction: column; gap: 12px; transition: transform .2s, box-shadow .2s; }
.app:hover { transform: translate(-4px,-6px) rotate(-.8deg); box-shadow: 10px 12px 0 var(--ink); }
.app .ic { width: 64px; height: 64px; border-radius: 18px; border: var(--bw) solid var(--ink); background: var(--c); display: grid; place-items: center; font-size: 1.9rem; transition: transform .4s; }
.app:hover .ic { transform: rotate(-14deg) scale(1.12); }
.app h3 { font-size: 1.15rem; }
.app p { font-size: .93rem; font-weight: 500; flex: 1; }
.app .open { align-self: flex-start; background: var(--ink); color: var(--cream); border-radius: 999px; padding: 4px 14px; }

.exp { display: grid; grid-template-columns: 240px 1fr; min-height: 470px; }
.side { border-right: var(--bw) solid var(--ink); padding: 16px; display: flex; flex-direction: column; gap: 10px; background: #fff1cf; }
.side button { font-family: inherit; text-align: left; border: 2px solid var(--ink); border-radius: 12px; padding: 12px 14px; background: var(--cream); cursor: pointer; font-weight: 700; display: flex; align-items: center; gap: 10px; transition: transform .15s; }
.side button:hover { transform: translateX(5px); }
.side button.on { background: var(--ink); color: var(--lime); box-shadow: 4px 4px 0 var(--c); }
.side small { font-family: 'Space Mono'; font-weight: 400; opacity: .7; display: block; font-size: .68rem; }
.pane { display: none; grid-template-columns: 1fr 1.1fr; min-height: 100%; }
.pane.on { display: grid; animation: pop .45s cubic-bezier(.2,.9,.3,1.3); }
@keyframes pop { from { opacity: 0; transform: scale(.96) translateY(14px); } }
.pane .tx { padding: 34px; display: flex; flex-direction: column; justify-content: center; gap: 14px; }
.pane h3 { font-size: clamp(1.5rem, 3vw, 2.2rem); }
.pane p { font-weight: 500; }
.tags { display: flex; gap: 8px; flex-wrap: wrap; }
.tags span { border: 2px solid var(--ink); border-radius: 8px; padding: 3px 11px; font-family: 'Space Mono'; font-size: .72rem; font-weight: 700; background: #fff; }
.pane .vis { position: relative; overflow: hidden; border-left: var(--bw) solid var(--ink); background: var(--vb); min-height: 360px; }
.pane .vis::before { content: ""; position: absolute; inset: 0; background: radial-gradient(#0d0d1220 2px, transparent 2.5px); background-size: 18px 18px; }
.scr { position: absolute; left: 10%; right: 10%; top: 14%; bottom: -8%; background: var(--cream); border: var(--bw) solid var(--ink); border-radius: 14px 14px 0 0; padding: 14px; box-shadow: -8px 8px 0 var(--ink); animation: fl 6s ease-in-out infinite; display: flex; flex-direction: column; }
@keyframes fl { 50% { transform: translateY(-10px); } }
.scr .dd { display: flex; gap: 6px; margin-bottom: 12px; flex-shrink: 0; }
.scr .dd i { width: 10px; height: 10px; border-radius: 50%; border: 2px solid var(--ink); }
.scr .dd i:nth-child(1) { background: var(--coral); } .scr .dd i:nth-child(2) { background: var(--yellow); } .scr .dd i:nth-child(3) { background: var(--lime); }
.scr img { width: 100%; flex: 1; object-fit: cover; object-position: top center; border: 2px solid var(--ink); border-radius: 8px; }

.term { background: var(--ink); color: var(--lime); font-family: 'Space Mono', monospace; border-color: var(--ink); box-shadow: 8px 8px 0 var(--lime); }
.term .tb { background: var(--lime); color: var(--ink); }
.term .bd { font-size: .92rem; line-height: 2; min-height: 300px; color: #eaffb5; }
.term .p { color: var(--pink); } .term .o { color: var(--sky); } .term .ok { color: var(--lime); }

.mail { display: flex; flex-direction: column; align-items: flex-start; gap: 18px; }
.mail h3 { font-size: clamp(1.8rem, 4vw, 2.8rem); margin-bottom: 12px; }
.mail .side-t p { font-weight: 500; margin-bottom: 18px; max-width: 620px; }
.mail .links { display: flex; gap: 10px; flex-wrap: wrap; }
.mail .links a { border: 2px solid var(--ink); border-radius: 999px; padding: 6px 16px; font-weight: 700; background: #fff; transition: .15s; }
.mail .links a:hover { background: var(--lime); transform: rotate(-3deg); }

footer { padding: 20px 0 40px; color: #fff; font-weight: 500; }
.foot { display: flex; justify-content: space-between; gap: 14px; flex-wrap: wrap; }
.foot a { margin-left: 18px; font-weight: 700; text-decoration: underline; text-underline-offset: 4px; }

.dock { position: fixed; left: 50%; bottom: 16px; transform: translateX(-50%); z-index: 90; display: flex; align-items: flex-end; gap: 10px; padding: 10px 14px; background: #fff8e8e6; backdrop-filter: blur(8px); border: var(--bw) solid var(--ink); border-radius: 22px; box-shadow: 5px 5px 0 var(--ink); }
.dock a { width: 52px; height: 52px; border-radius: 14px; border: var(--bw) solid var(--ink); background: var(--c); display: grid; place-items: center; font-size: 1.5rem; transition: transform .15s; transform-origin: bottom; position: relative; }
.dock a::after { content: attr(data-l); position: absolute; bottom: calc(100% + 10px); left: 50%; transform: translateX(-50%) scale(.8); background: var(--ink); color: var(--cream); font-family: 'Space Mono'; font-size: .7rem; padding: 3px 10px; border-radius: 7px; opacity: 0; pointer-events: none; transition: .15s; white-space: nowrap; }
.dock a:hover::after { opacity: 1; transform: translateX(-50%) scale(1); }
.dock hr { width: 3px; height: 40px; background: var(--ink); border: 0; border-radius: 3px; align-self: center; }

.rv { opacity: 0; transform: translateY(40px) scale(.95); transition: opacity .5s, transform .6s cubic-bezier(.2,.9,.3,1.3); }
.rv.in { opacity: 1; transform: none; }
.spark { position: fixed; pointer-events: none; z-index: 300; font-size: 1.3rem; animation: sp .8s forwards; }
@keyframes sp { to { transform: translate(var(--dx), var(--dy)) rotate(180deg) scale(0); opacity: 0; } }

@media (max-width: 999px) {
  .icons { position: static; display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; margin: 34px auto 0; max-width: 420px; }
  .icon { width: 76px; }
  .bigtxt { font-size: 30vw; }
}
@media (max-width: 860px) {
  .ab, .mail { grid-template-columns: 1fr; }
  .apps { grid-template-columns: 1fr 1fr; }
  .exp { grid-template-columns: 1fr; }
  .side { flex-direction: row; overflow-x: auto; border-right: 0; border-bottom: var(--bw) solid var(--ink); }
  .side button { white-space: nowrap; } .side small { display: none; }
  .pane, .pane.on { grid-template-columns: 1fr; }
  .pane .vis { border-left: 0; border-top: var(--bw) solid var(--ink); min-height: 300px; }
  .menubar nav { display: none; position: absolute; top: 42px; left: 0; right: 0; flex-direction: column; background: var(--cream); border-bottom: var(--bw) solid var(--ink); padding: 8px 16px; }
  .menubar nav.open { display: flex; } .menubar nav a { padding: 10px 8px; }
  .burger { display: block; } .clock { display: none; }
}
@media (max-width: 560px) {
  .apps { grid-template-columns: 1fr; }
  .stats { grid-template-columns: 1fr 1fr 1fr; }
  .bd { padding: 20px; }
  .dock a { width: 44px; height: 44px; font-size: 1.25rem; }
  .dock { gap: 7px; }
}
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } .rv { opacity: 1; transform: none; } }
`;

const TERM_LINES = [
  ['$ ', 'vishal --start project', 'p'],
  ['> ', '01 discover  — goals, users, constraints ........ done', 'ok'],
  ['> ', '02 design    — wireframes + UI concepts ......... done', 'ok'],
  ['> ', '03 develop   — clean, responsive, tested code ... done', 'ok'],
  ['> ', '04 deliver   — launch, handoff, support ......... done', 'ok'],
  ['$ ', 'status', 'p'],
  ['> ', 'ready for your next project ✓', 'o'],
];

const TAB_COLORS = ['var(--pink)', 'var(--yellow)', 'var(--lime)', 'var(--sky)'];

export default function TuesdayTemplate({ data }) {
  const [bootDone, setBootDone] = useState(false);
  const [clock, setClock] = useState('--:--');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [photoError, setPhotoError] = useState(false);

  const termRef = useRef(null);
  const dockRef = useRef(null);

  const hero = data.hero || {};
  const projects = data.projects || [];
  const contact = data.contact || {};
  const email = contact.email || 'saibansal87@gmail.com';
  const yearsExp = hero.yearsExperience || '10+';
  const numericYears = parseInt(String(yearsExp).replace(/\D/g, ''), 10) || 10;
  const tabProjects = projects.slice(0, 4);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tBoot = window.setTimeout(() => setBootDone(true), reduce ? 0 : 950);

    const tick = () =>
      setClock(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    tick();
    const tClock = window.setInterval(tick, 20000);

    // Window buttons: red=shake, yellow=minimize, green=restore
    const wins = Array.from(document.querySelectorAll('.win'));
    wins.forEach((w) => {
      const btns = Array.from(w.querySelectorAll('.dots button'));
      if (!btns.length) return;
      btns[0].onclick = () => {
        w.classList.remove('shake');
        void w.offsetWidth;
        w.classList.add('shake');
      };
      btns[1].onclick = () => w.classList.toggle('min');
      btns[2].onclick = () => w.classList.remove('min');
    });

    // Reveal + counters + terminal typing
    const cleanups = [];
    const typeTerm = (el) => {
      el.innerHTML = '';
      let i = 0;
      const next = () => {
        if (i >= TERM_LINES.length) {
          const caret = document.createElement('span');
          caret.className = 'caret';
          caret.style.background = 'var(--lime)';
          el.appendChild(caret);
          return;
        }
        const [pre, txt, cls] = TERM_LINES[i++];
        const row = document.createElement('div');
        const s1 = document.createElement('span');
        s1.className = 'p';
        s1.textContent = pre;
        const s2 = document.createElement('span');
        s2.className = cls;
        row.appendChild(s1);
        row.appendChild(s2);
        el.appendChild(row);
        if (reduce) {
          s2.textContent = txt;
          next();
          return;
        }
        let c = 0;
        const t = window.setInterval(() => {
          c += 1;
          s2.textContent = txt.slice(0, c);
          if (c >= txt.length) {
            window.clearInterval(t);
            window.setTimeout(next, 180);
          }
        }, 16);
        cleanups.push(() => window.clearInterval(t));
      };
      next();
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('in');
          e.target.querySelectorAll('[data-count]').forEach((c) => {
            if (c.dataset.counted) return;
            c.dataset.counted = '1';
            const to = Number(c.dataset.count || 0);
            const suf = c.dataset.suf || '';
            let n = 0;
            const iv = window.setInterval(() => {
              n += 1;
              c.textContent = `${n}${n >= to ? suf : ''}`;
              if (n >= to) window.clearInterval(iv);
            }, 95);
            cleanups.push(() => window.clearInterval(iv));
          });
          const term = e.target.querySelector('#term');
          if (term && !term.dataset.done) {
            term.dataset.done = '1';
            typeTerm(term);
          }
          io.unobserve(e.target);
        });
      },
      { threshold: 0.16 }
    );

    document.querySelectorAll('.rv').forEach((el, i) => {
      if (el.classList.contains('app')) {
        el.style.transitionDelay = `${(i % 3) * 90}ms`;
      }
      io.observe(el);
    });

    // Draggable desktop items
    if (window.matchMedia('(min-width:1000px) and (hover:hover)').matches) {
      let z = 20;
      document.querySelectorAll('.drag').forEach((el) => {
        const h = el.querySelector('.tb') || el;
        h.style.cursor = 'grab';
        const onDown = (e) => {
          if (e.target.closest('button,a')) return;
          const desk = el.parentElement.getBoundingClientRect();
          const r = el.getBoundingClientRect();
          const ox = e.clientX - r.left;
          const oy = e.clientY - r.top;
          el.style.left = `${r.left - desk.left}px`;
          el.style.top = `${r.top - desk.top}px`;
          el.style.right = 'auto';
          el.style.zIndex = String(++z);
          h.setPointerCapture(e.pointerId);
          h.style.cursor = 'grabbing';
          const mv = (ev) => {
            el.style.left = `${ev.clientX - desk.left - ox}px`;
            el.style.top = `${ev.clientY - desk.top - oy}px`;
          };
          const up = () => {
            h.style.cursor = 'grab';
            h.removeEventListener('pointermove', mv);
            h.removeEventListener('pointerup', up);
          };
          h.addEventListener('pointermove', mv);
          h.addEventListener('pointerup', up);
        };
        h.addEventListener('pointerdown', onDown);
        cleanups.push(() => h.removeEventListener('pointerdown', onDown));
      });
    }

    // Dock magnify
    const dock = dockRef.current;
    if (dock && window.matchMedia('(hover:hover)').matches && !reduce) {
      const items = Array.from(dock.querySelectorAll('a'));
      const onMv = (e) => {
        items.forEach((a) => {
          const r = a.getBoundingClientRect();
          const d = Math.abs(e.clientX - (r.left + r.width / 2));
          a.style.transform = `scale(${1 + Math.max(0, 1 - d / 110) * 0.55})`;
        });
      };
      const onLv = () => items.forEach((a) => { a.style.transform = ''; });
      dock.addEventListener('mousemove', onMv);
      dock.addEventListener('mouseleave', onLv);
      cleanups.push(() => {
        dock.removeEventListener('mousemove', onMv);
        dock.removeEventListener('mouseleave', onLv);
      });
    }

    // Click sparkles
    const onSpark = (e) => {
      if (reduce) return;
      for (let i = 0; i < 6; i += 1) {
        const s = document.createElement('span');
        s.className = 'spark';
        s.textContent = ['✦', '✺', '✸', '★'][i % 4];
        s.style.left = `${e.clientX}px`;
        s.style.top = `${e.clientY}px`;
        const a = Math.random() * 6.28;
        const d = 40 + Math.random() * 50;
        s.style.setProperty('--dx', `${Math.cos(a) * d}px`);
        s.style.setProperty('--dy', `${Math.sin(a) * d}px`);
        s.style.color = ['#c8ff3a', '#ffe14d', '#ff6a4d', '#ffb3e1'][i % 4];
        document.body.appendChild(s);
        window.setTimeout(() => s.remove(), 800);
      }
    };
    window.addEventListener('click', onSpark);

    return () => {
      window.clearTimeout(tBoot);
      window.clearInterval(tClock);
      window.removeEventListener('click', onSpark);
      io.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, [data]);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: TUESDAY_CSS }} />
      <div id="boot" className={bootDone ? 'done' : ''}>
        <div>
          <p>
            &gt; booting VISHAL.OS
            <span className="caret" style={{ background: 'var(--lime)' }}></span>
          </p>
          <p style={{ opacity: 0.7, fontSize: '.8rem' }}>loading portfolio.exe …</p>
          <div className="pb">
            <i></i>
          </div>
        </div>
      </div>

      <div className="menubar">
        <div className="l">
          <a href="#top" className="brand">
            <i></i>Vishal.os
          </a>
          <nav className={menuOpen ? 'open' : ''} aria-label="Main">
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Apps</a>
            <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
            <a href="#process" onClick={() => setMenuOpen(false)}>Terminal</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Mail</a>
          </nav>
        </div>
        <div className="r">
          <span className="clock">{clock}</span>
          <button
            type="button"
            className="burger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Menu"
          >
            ☰
          </button>
        </div>
      </div>

      <main id="top">
        <section className="desk" style={{ paddingBlock: '110px 80px' }}>
          <div className="bigtxt" aria-hidden="true">
            UI/UX DEV
          </div>

          <div className="fl icons">
            <a className="icon" href="#work" style={{ '--c': 'var(--yellow)' }}>
              <b>📁</b>Work
            </a>
            <a className="icon" href="#about" style={{ '--c': 'var(--pink)' }}>
              <b>👤</b>About
            </a>
            <a className="icon" href="#services" style={{ '--c': 'var(--sky)' }}>
              <b>🧰</b>Apps
            </a>
            <a className="icon" href="#contact" style={{ '--c': 'var(--lime)' }}>
              <b>✉️</b>Mail
            </a>
          </div>

          <div className="win hello rv" style={{ '--tc': 'var(--pink)' }}>
            <div className="tb">
              <div className="dots">
                <button type="button" aria-label="close"></button>
                <button type="button" aria-label="minimize"></button>
                <button type="button" aria-label="maximize"></button>
              </div>
              <span className="ttl">hello.exe</span>
              <span className="sp"></span>
            </div>
            <div className="bd">
              <span className="tag mono">
                <i></i>Available for projects
              </span>
              <h1>
                Hi! I&apos;m <span>Vishal</span>
              </h1>
              <h2>
                Senior UI &amp; UI/UX Developer<span className="caret"></span>
              </h2>
              <p>
                {hero.description ||
                  '10+ years of experience in front-end development — building fast, beautiful and accessible products with React, Angular, Ionic and WordPress.'}
              </p>
              <div className="cta">
                <a href="#work" className="btn lime">
                  Open my work →
                </a>
                <a
                  href={hero.resumeUrl || '/Vishal_Bansal_Resume.pdf'}
                  download="Vishal_Bansal_Resume.pdf"
                  className="btn"
                >
                  Resume ↓
                </a>
                <a href="#contact" className="btn">
                  Send a message
                </a>
              </div>
            </div>
          </div>

          <div className="fl fl-right drag note rv">
            <big data-count={numericYears} data-suf="+">
              {numericYears}+
            </big>
            years of building interfaces ✎
          </div>
          <div className="fl fl-right drag badge">
            <svg viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <path
                  id="cp-tue"
                  d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
                />
              </defs>
              <text
                fontFamily="Space Mono"
                fontWeight="700"
                fontSize="16"
                letterSpacing="2.6"
                fill="#0d0d12"
              >
                <textPath href="#cp-tue">
                  REACT • ANGULAR • IONIC • WORDPRESS •{' '}
                </textPath>
              </text>
            </svg>
            <span>✦</span>
          </div>
          <div className="fl fl-right drag win mini" style={{ '--tc': 'var(--sky)' }}>
            <div className="tb">
              <div className="dots">
                <button type="button"></button>
                <button type="button"></button>
                <button type="button"></button>
              </div>
              <span className="ttl">stack.txt</span>
              <span className="sp"></span>
            </div>
            <div className="bd">
              &gt; <b>react</b> <b>angular</b>
              <br />
              &gt; <b>ionic</b> <b>wordpress</b>
              <br />
              &gt; <b>ui/ux</b> <b>css3</b>
            </div>
          </div>
        </section>

        <section id="about">
          <div className="wrap">
            <div className="sh rv">
              <h2>About me</h2>
              <span className="chip mono">01</span>
              <span className="ln"></span>
            </div>
            <div className="win rv" style={{ '--tc': 'var(--lime)' }}>
              <div className="tb">
                <div className="dots">
                  <button type="button" aria-label="close"></button>
                  <button type="button" aria-label="minimize"></button>
                  <button type="button" aria-label="maximize"></button>
                </div>
                <span className="ttl">about_vishal.txt</span>
                <span className="sp"></span>
              </div>
              <div className="bd ab">
                <div className="frame">
                  <span className="tg mono">photo.jpg</span>
                  {hero.profileImage && !photoError ? (
                    <img
                      src={hero.profileImage}
                      alt="Vishal Bansal"
                      onError={() => setPhotoError(true)}
                    />
                  ) : (
                    <svg viewBox="0 0 300 330" aria-hidden="true">
                      <circle cx="150" cy="122" r="62" fill="#f3d0bd" stroke="#0d0d12" strokeWidth="5" />
                      <path d="M84 116c2-56 40-76 78-70 40 6 60 38 56 74-12-26-36-38-68-36-26 2-48 12-66 32z" fill="#0d0d12" />
                      <path d="M22 330c4-88 52-130 128-130s124 42 128 130z" fill="#2b3cff" stroke="#0d0d12" strokeWidth="5" />
                      <path d="M118 206l32 42 32-42" fill="#f3d0bd" stroke="#0d0d12" strokeWidth="5" strokeLinejoin="round" />
                      <circle cx="128" cy="124" r="5" fill="#0d0d12" />
                      <circle cx="172" cy="124" r="5" fill="#0d0d12" />
                      <path d="M134 148q16 14 32 0" stroke="#0d0d12" strokeWidth="5" fill="none" strokeLinecap="round" />
                    </svg>
                  )}
                </div>
                <div>
                  <p>
                    I&apos;m <b>Vishal Bansal</b>, a Senior UI &amp; UI/UX Developer who loves the
                    space where design meets code. For over a decade I&apos;ve built interfaces that
                    look sharp, feel effortless and scale cleanly.
                  </p>
                  <p>
                    {hero.professionalSummary ||
                      'From ReactJS and AngularJS web apps to Ionic mobile experiences and bespoke WordPress sites, I sweat the details — spacing, motion, accessibility and performance.'}
                  </p>
                  <div className="stats">
                    <div className="stat" style={{ '--c': 'var(--yellow)' }}>
                      <strong data-count={numericYears} data-suf="+">
                        0
                      </strong>
                      <span>Years experience</span>
                    </div>
                    <div className="stat" style={{ '--c': 'var(--pink)' }}>
                      <strong>{projects.length}+</strong>
                      <span>Projects shipped</span>
                    </div>
                    <div className="stat" style={{ '--c': 'var(--sky)' }}>
                      <strong>100%</strong>
                      <span>Responsive</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services">
          <div className="wrap">
            <div className="sh rv">
              <h2>My apps</h2>
              <span className="chip mono">02</span>
              <span className="ln"></span>
            </div>
            <div className="apps">
              {[
                ['var(--yellow)', '💻', 'Front-End Dev', 'Pixel-perfect, semantic and performant interfaces with React, Angular and modern CSS.'],
                ['var(--pink)', '🎨', 'UI/UX Design', 'Flows, wireframes and high-fidelity UI that balance business goals with user needs.'],
                ['var(--sky)', '📱', 'Mobile Apps', 'Cross-platform Ionic apps that feel native and ship from a single codebase.'],
                ['var(--lime)', '🌐', 'WordPress', 'Custom themes and plugins that are fast and easy for your team to manage.'],
                ['var(--violet)', '🧩', 'Design Systems', 'Reusable component libraries that keep large products consistent.'],
                ['var(--coral)', '⚡', 'Responsive & A11y', 'Layouts that adapt to every screen and follow accessibility best practices.'],
              ].map(([c, ic, title, desc]) => (
                <article key={title} className="app rv" style={{ '--c': c }}>
                  <div className="ic">{ic}</div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <a href="#contact" className="open mono">
                    Open ↗
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="work">
          <div className="wrap">
            <div className="sh rv">
              <h2>Work</h2>
              <span className="chip mono">03</span>
              <span className="ln"></span>
              <span className="mono">{projects.length} total projects</span>
            </div>
            <div className="win rv" style={{ '--tc': 'var(--sky)' }}>
              <div className="tb">
                <div className="dots">
                  <button type="button" aria-label="close"></button>
                  <button type="button" aria-label="minimize"></button>
                  <button type="button" aria-label="maximize"></button>
                </div>
                <span className="ttl">~/projects</span>
                <span className="sp"></span>
              </div>
              <div className="exp">
                <div className="side" role="tablist">
                  {tabProjects.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      className={activeTab === idx ? 'on' : ''}
                      style={{ '--c': TAB_COLORS[idx % TAB_COLORS.length] }}
                      onClick={() => setActiveTab(idx)}
                    >
                      📁 {p.title.split('–')[0].trim()}
                      <small>{p.duration || (p.tags || [])[0] || 'Project'}</small>
                    </button>
                  ))}
                </div>
                <div>
                  {tabProjects.map((p, idx) => (
                    <div
                      key={p.id}
                      className={`pane ${activeTab === idx ? 'on' : ''}`}
                    >
                      <div className="tx">
                        <span className="mono">{p.duration || 'Featured Project'}</span>
                        <h3>{p.title}</h3>
                        <p>{p.description}</p>
                        <div className="tags">
                          {(p.tags || []).slice(0, 4).map((t) => (
                            <span key={t}>{t}</span>
                          ))}
                        </div>
                        {p.url && (
                          <div>
                            <a
                              href={p.url}
                              target="_blank"
                              rel="noreferrer"
                              className="btn lime"
                            >
                              Visit live site →
                            </a>
                          </div>
                        )}
                      </div>
                      <div
                        className="vis"
                        style={{ '--vb': TAB_COLORS[idx % TAB_COLORS.length] }}
                      >
                        <div className="scr">
                          <div className="dd">
                            <i></i>
                            <i></i>
                            <i></i>
                          </div>
                          {p.image && (
                            <img src={p.image} alt={p.title} loading="lazy" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="process">
          <div className="wrap">
            <div className="sh rv">
              <h2>Process</h2>
              <span className="chip mono">04</span>
              <span className="ln"></span>
            </div>
            <div className="win term rv">
              <div className="tb">
                <div className="dots">
                  <button type="button" aria-label="close"></button>
                  <button type="button" aria-label="minimize"></button>
                  <button type="button" aria-label="maximize"></button>
                </div>
                <span className="ttl">terminal — vishal@portfolio</span>
                <span className="sp"></span>
              </div>
              <div className="bd" id="term" ref={termRef}></div>
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="wrap">
            <div className="sh rv">
              <h2>Mail me</h2>
              <span className="chip mono">05</span>
              <span className="ln"></span>
            </div>
            <div className="win rv" style={{ '--tc': 'var(--coral)' }}>
              <div className="tb">
                <div className="dots">
                  <button type="button" aria-label="close"></button>
                  <button type="button" aria-label="minimize"></button>
                  <button type="button" aria-label="maximize"></button>
                </div>
                <span className="ttl">new_message</span>
                <span className="sp"></span>
              </div>
              <div className="bd mail">
                <div className="side-t">
                  <h3>Let&apos;s build something awesome.</h3>
                  <p>
                    Open to freelance, contract and full-time opportunities. Tell me about your
                    idea and I&apos;ll get back to you.
                  </p>
                  <div className="links" style={{ marginBottom: '20px' }}>
                    {contact.phone && <a href={`tel:${contact.phone}`}>{contact.phone}</a>}
                    {contact.whatsappUrl && (
                      <a href={contact.whatsappUrl} target="_blank" rel="noreferrer">
                        WhatsApp
                      </a>
                    )}
                    {contact.linkedin && (
                      <a href={contact.linkedin} target="_blank" rel="noreferrer">
                        LinkedIn
                      </a>
                    )}
                  </div>
                  <a className="btn lime" href={`mailto:${email}`}>
                    {email} ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot">
          <span>© {new Date().getFullYear()} Vishal Bansal — made with ♥ and a lot of borders</span>
          <div>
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

      <div className="dock" ref={dockRef}>
        <a href="#top" data-l="Home" style={{ '--c': 'var(--yellow)' }}>🏠</a>
        <a href="#about" data-l="About" style={{ '--c': 'var(--pink)' }}>👤</a>
        <a href="#services" data-l="Apps" style={{ '--c': 'var(--sky)' }}>🧰</a>
        <a href="#work" data-l="Work" style={{ '--c': 'var(--lime)' }}>📁</a>
        <hr />
        <a href="#process" data-l="Terminal" style={{ '--c': 'var(--violet)' }}>⌨️</a>
        <a href="#contact" data-l="Mail" style={{ '--c': 'var(--coral)' }}>✉️</a>
      </div>
    </>
  );
}
