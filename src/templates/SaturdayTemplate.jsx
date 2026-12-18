'use client';

import { useState, useEffect, useRef } from 'react';

const SATURDAY_CSS = `
:root {
  --cream: #f4efe6; --ink: #0e0e0c; --red: #ff4b1f; --sage: #c9d6a3; --lav: #c9b8ff; --sun: #ffc933; --mute: #6f6a60;
  --serif: 'Fraunces', Georgia, serif; --sans: 'Manrope', system-ui, sans-serif; --mono: 'JetBrains Mono', monospace;
  --pad: clamp(20px, 4vw, 56px);
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body { background: var(--cream); color: var(--ink); font-family: var(--sans); line-height: 1.6; overflow-x: hidden; -webkit-font-smoothing: antialiased; }
body.has-cur, body.has-cur a, body.has-cur button { cursor: none; }
a { color: inherit; text-decoration: none; }
button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; }
::selection { background: var(--red); color: #fff; }
.serif { font-family: var(--serif); font-weight: 400; letter-spacing: -.03em; }
.serif i, .it { font-style: italic; font-weight: 300; }
.mono { font-family: var(--mono); font-size: .74rem; letter-spacing: .08em; text-transform: uppercase; }
.wrap { padding: 0 var(--pad); max-width: 1500px; margin: 0 auto; }

body::after { content: ""; position: fixed; inset: 0; pointer-events: none; z-index: 300; opacity: .09; mix-blend-mode: multiply; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }

#curtain { position: fixed; inset: 0; z-index: 500; background: var(--ink); color: var(--cream); display: grid; place-items: center; transition: transform 1s cubic-bezier(.76,0,.24,1) .1s; }
#curtain.up { transform: translateY(-100%); pointer-events: none; }
#curtain span { font-family: var(--serif); font-size: clamp(2rem, 6vw, 4rem); font-style: italic; font-weight: 300; animation: fade .8s both; }
@keyframes fade { from { opacity: 0; transform: translateY(16px); } }

.cur { position: fixed; left: 0; top: 0; z-index: 400; pointer-events: none; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: #fff; mix-blend-mode: difference; display: grid; place-items: center; transition: width .3s, height .3s, margin .3s, background .3s; font-family: var(--mono); font-size: .7rem; color: transparent; }
.cur.link { width: 60px; height: 60px; margin: -30px 0 0 -30px; }
.cur.view { width: 96px; height: 96px; margin: -48px 0 0 -48px; background: var(--red); mix-blend-mode: normal; color: #fff; text-transform: uppercase; letter-spacing: .1em; }
@media (hover: none) { .cur { display: none; } }

header { position: fixed; top: 0; left: 0; right: 0; z-index: 150; display: flex; justify-content: space-between; align-items: center; padding: 22px var(--pad); color: #fff; mix-blend-mode: difference; }
.logo { font-family: var(--serif); font-size: 1.5rem; font-weight: 500; letter-spacing: -.04em; }
.logo sup { font-size: .5em; font-style: italic; font-weight: 300; }
header nav { display: flex; gap: 34px; font-size: .92rem; font-weight: 500; }
header nav a { position: relative; }
header nav a::after { content: ""; position: absolute; left: 0; right: 0; bottom: -3px; height: 1.5px; background: currentColor; transform: scaleX(0); transform-origin: right; transition: transform .35s; }
header nav a:hover::after { transform: scaleX(1); transform-origin: left; }
.menu-btn { display: none; font-weight: 700; letter-spacing: .06em; font-size: .85rem; text-transform: uppercase; }
.avail { display: inline-flex; align-items: center; gap: 9px; }
.avail i { width: 8px; height: 8px; border-radius: 50%; background: #3dff9a; animation: pulse 2s infinite; }
@keyframes pulse { 0% { box-shadow: 0 0 0 0 #3dff9a99; } 80%, 100% { box-shadow: 0 0 0 10px transparent; } }

#menu { position: fixed; inset: 0; z-index: 140; background: var(--ink); color: var(--cream); display: flex; flex-direction: column; justify-content: center; padding: var(--pad); clip-path: circle(0 at calc(100% - 50px) 40px); transition: clip-path .8s cubic-bezier(.76,0,.24,1); }
#menu.open { clip-path: circle(150% at calc(100% - 50px) 40px); }
#menu a { font-family: var(--serif); font-size: clamp(2.6rem, 11vw, 5rem); line-height: 1.15; font-weight: 300; letter-spacing: -.04em; display: block; transition: color .2s, transform .3s; }
#menu a:hover { color: var(--red); transform: translateX(12px); font-style: italic; }

.hero { min-height: 100vh; padding: 130px var(--pad) 50px; position: relative; display: flex; flex-direction: column; justify-content: space-between; overflow: hidden; }
.hero-grid { display: grid; grid-template-columns: 1.6fr 1fr; gap: 30px; align-items: center; flex: 1; }
.hero h1 { font-size: clamp(4.4rem, 15.5vw, 13.5rem); line-height: .84; font-weight: 300; letter-spacing: -.065em; }
.line { display: block; overflow: hidden; padding: .04em 0 .1em; }
.line > span { display: block; transform: translateY(110%); animation: up 1.1s cubic-bezier(.2,.8,.2,1) .5s forwards; }
.line:nth-child(2) > span { animation-delay: .65s; }
@keyframes up { to { transform: none; } }
.hero h1 .line:nth-child(2) { font-style: italic; color: var(--red); padding-left: .55em; }
.hero-art { position: relative; justify-self: center; width: min(360px, 80%); animation: fadeIn 1.2s .8s both; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(40px); } }
.arch { position: relative; aspect-ratio: 3/4; border-radius: 999px 999px 18px 18px; overflow: hidden; background: linear-gradient(180deg, var(--red) 0%, #ff9b73 60%, var(--sun) 100%); }
.arch img { position: relative; z-index: 2; width: 100%; height: 100%; object-fit: cover; object-position: center top; display: block; }
.arch .sun { position: absolute; width: 62%; aspect-ratio: 1; border-radius: 50%; background: var(--cream); top: 12%; left: 19%; animation: float 9s ease-in-out infinite; }
@keyframes float { 50% { transform: translateY(-16px); } }
.arch svg { position: absolute; bottom: 0; left: 50%; width: 92%; transform: translateX(-50%); }
.arch .lines { position: absolute; inset: 0; background: repeating-linear-gradient(0deg, #0e0e0c12 0 1px, transparent 1px 9px); z-index: 3; pointer-events: none; }
.stamp { position: absolute; right: -46px; bottom: 48px; width: 130px; height: 130px; border-radius: 50%; background: var(--ink); display: grid; place-items: center; color: var(--cream); z-index: 4; }
.stamp svg { position: absolute; inset: 8px; width: calc(100% - 16px); animation: rot 16s linear infinite; }
@keyframes rot { to { transform: rotate(360deg); } }
.stamp b { font-family: var(--serif); font-style: italic; font-weight: 300; font-size: 1.9rem; color: var(--sun); }
.hero-foot { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; border-top: 1.5px solid var(--ink); padding-top: 22px; margin-top: 40px; animation: fadeIn 1s 1s both; }
.hero-foot p { max-width: 340px; font-weight: 500; }
.hero-foot .r { text-align: right; }
.scroll-ind { display: inline-flex; align-items: center; gap: 10px; }
.scroll-ind i { display: block; width: 1.5px; height: 34px; background: var(--ink); position: relative; overflow: hidden; }
.scroll-ind i::after { content: ""; position: absolute; left: 0; top: -100%; width: 100%; height: 100%; background: var(--red); animation: drop 1.8s infinite; }
@keyframes drop { to { top: 100%; } }

.marquee { border-block: 1.5px solid var(--ink); overflow: hidden; padding: 18px 0; background: var(--red); color: var(--ink); transform: rotate(-1.2deg); margin: 30px -10px; }
.marquee .tr { display: flex; gap: 46px; width: max-content; animation: mq 30s linear infinite; }
.marquee span { font-family: var(--serif); font-style: italic; font-weight: 300; font-size: clamp(1.8rem, 4vw, 3rem); white-space: nowrap; display: flex; gap: 46px; align-items: center; letter-spacing: -.03em; }
.marquee span::after { content: "✺"; font-style: normal; font-size: .7em; }
@keyframes mq { to { transform: translateX(-50%); } }

section { position: relative; }
.label { display: flex; justify-content: space-between; align-items: center; border-bottom: 1.5px solid var(--ink); padding-bottom: 14px; margin-bottom: 56px; }

.about { padding: 110px 0 70px; }
.big-p { font-family: var(--serif); font-weight: 300; font-size: clamp(1.8rem, 4.2vw, 3.6rem); line-height: 1.18; letter-spacing: -.035em; max-width: 1200px; }
.big-p .w { opacity: .14; transition: opacity .25s; }
.big-p .w.on { opacity: 1; }
.big-p em { color: var(--red); font-style: italic; }
.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 80px; }
.stat { border-top: 1.5px solid var(--ink); padding-top: 18px; }
.stat strong { display: block; font-family: var(--serif); font-weight: 300; font-size: clamp(3.4rem, 8vw, 7rem); line-height: .95; letter-spacing: -.06em; }
.stat strong i { color: var(--red); font-style: normal; }
.stat span { color: var(--mute); font-weight: 500; }

.services { padding: 70px 0 110px; }
.list { border-top: 1.5px solid var(--ink); }
.row { border-bottom: 1.5px solid var(--ink); position: relative; overflow: hidden; }
.row::before { content: ""; position: absolute; inset: 0; background: var(--c); transform: scaleY(0); transform-origin: bottom; transition: transform .5s cubic-bezier(.7,0,.2,1); z-index: 0; }
.row.open::before { transform: scaleY(1); }
.row > * { position: relative; z-index: 1; }
.row-h { width: 100%; display: grid; grid-template-columns: 70px 1fr 50px; align-items: center; gap: 20px; padding: 26px 0; text-align: left; }
.row-h .n { font-family: var(--mono); font-size: .8rem; }
.row-h h3 { font-family: var(--serif); font-weight: 300; font-size: clamp(1.9rem, 5vw, 4.2rem); letter-spacing: -.045em; line-height: 1; transition: transform .5s, font-style .2s; }
.row.open .row-h h3 { transform: translateX(18px); font-style: italic; }
.row-h .pl { justify-self: end; width: 42px; height: 42px; border: 1.5px solid var(--ink); border-radius: 50%; display: grid; place-items: center; font-size: 1.3rem; transition: transform .5s, background .3s; }
.row.open .pl { transform: rotate(135deg); background: var(--ink); color: var(--cream); }
.panel { max-height: 0; overflow: hidden; transition: max-height .55s cubic-bezier(.7,0,.2,1); }
.row.open .panel { max-height: 260px; }
.panel-in { display: grid; grid-template-columns: 70px 1fr 1fr; gap: 20px; padding: 0 0 32px; }
.panel-in p { grid-column: 2; max-width: 520px; font-size: 1.05rem; font-weight: 500; }
.panel-in .tg { grid-column: 3; display: flex; flex-wrap: wrap; gap: 8px; align-content: flex-start; }
.panel-in .tg span { border: 1.5px solid var(--ink); border-radius: 999px; padding: 4px 14px; font-family: var(--mono); font-size: .72rem; }

#hs { position: relative; background: var(--ink); color: var(--cream); border-radius: 36px 36px 0 0; }
.pin { position: sticky; top: 0; height: 100vh; overflow: hidden; display: flex; flex-direction: column; justify-content: center; gap: 24px; }
.work-head { display: flex; justify-content: space-between; align-items: flex-end; padding: 90px var(--pad) 0; gap: 20px; }
.work-head h2 { font-size: clamp(2.4rem, 6vw, 5rem); line-height: .95; font-weight: 300; }
.work-head h2 i { color: var(--red); }
.prog { display: flex; align-items: center; gap: 14px; min-width: 200px; }
.prog .bar { flex: 1; height: 2px; background: #f4efe633; position: relative; }
.prog .bar i { position: absolute; left: 0; top: 0; height: 100%; width: 0; background: var(--red); }
.track { display: flex; gap: 44px; padding: 0 var(--pad); will-change: transform; width: max-content; }
.slide { flex: 0 0 min(70vw, 960px); display: flex; flex-direction: column; gap: 20px; }
.art { position: relative; height: clamp(240px, 46vh, 470px); border-radius: 22px; overflow: hidden; background: linear-gradient(135deg, var(--a), var(--b)); }
.art::before { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(0deg, #0e0e0c14 0 1px, transparent 1px 8px); }
.art::after { content: ""; position: absolute; width: 60%; aspect-ratio: 1; border-radius: 50%; right: -12%; top: -30%; background: var(--c); opacity: .9; transition: transform .8s cubic-bezier(.2,.8,.2,1); }
.slide:hover .art::after { transform: scale(1.25) translate(-6%,8%); }
.win { position: absolute; left: 9%; right: 9%; top: 14%; bottom: -10%; background: var(--cream); color: var(--ink); border-radius: 14px 14px 0 0; padding: 14px; z-index: 2; box-shadow: 0 30px 60px -20px #0009; transition: transform .8s cubic-bezier(.2,.8,.2,1); display: flex; flex-direction: column; }
.slide:hover .win { transform: translateY(-14px); }
.win .dd { display: flex; gap: 6px; margin-bottom: 10px; flex-shrink: 0; }
.win .dd i { width: 9px; height: 9px; border-radius: 50%; background: var(--ink); opacity: .25; }
.win img { width: 100%; flex: 1; object-fit: cover; object-position: top center; border-radius: 8px; }
.meta { display: grid; grid-template-columns: 70px 1fr auto; gap: 20px; align-items: start; }
.meta .no { font-family: var(--serif); font-style: italic; font-weight: 300; font-size: 1.6rem; color: var(--red); }
.meta h3 { font-family: var(--serif); font-weight: 300; font-size: clamp(1.6rem, 3vw, 2.6rem); line-height: 1; letter-spacing: -.04em; margin-bottom: 8px; }
.meta p { color: #f4efe6b3; max-width: 520px; font-size: .98rem; }
.meta .tg { display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end; max-width: 240px; }
.meta .tg span { border: 1px solid #f4efe655; border-radius: 999px; padding: 3px 12px; font-family: var(--mono); font-size: .7rem; }
.slide.end { flex: 0 0 min(52vw, 640px); justify-content: center; }
.endcard { height: clamp(240px, 46vh, 470px); border-radius: 22px; background: var(--red); color: var(--ink); display: flex; flex-direction: column; justify-content: space-between; padding: 34px; transition: background .4s; }
.endcard:hover { background: var(--sun); }
.endcard h3 { font-family: var(--serif); font-weight: 300; font-size: clamp(2.2rem, 5vw, 4.4rem); line-height: .95; letter-spacing: -.05em; }
.endcard h3 i { display: block; }
.endcard .ar { font-size: 3rem; align-self: flex-end; transition: transform .4s; }
.endcard:hover .ar { transform: translateX(12px) rotate(-45deg); }
.note { font-family: var(--mono); font-size: .7rem; color: #f4efe680; padding: 0 var(--pad); }

.process { padding: 120px 0 110px; background: var(--cream); position: relative; z-index: 2; border-radius: 36px 36px 0 0; margin-top: -36px; }
.steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; border-top: 1.5px solid var(--ink); }
.step { padding: 26px 24px 40px 24px; border-right: 1.5px solid var(--ink); transition: background .4s; }
.step:first-child { padding-left: 0; } .step:last-child { border-right: 0; }
.step:hover { background: var(--sage); }
.step b { display: block; font-family: var(--serif); font-style: italic; font-weight: 300; font-size: clamp(3.6rem, 7vw, 6rem); line-height: 1; color: var(--red); letter-spacing: -.06em; margin-bottom: 60px; transition: transform .5s; }
.step:hover b { transform: translateX(10px) scale(1.06); }
.step h3 { font-family: var(--serif); font-weight: 400; font-size: 1.8rem; letter-spacing: -.04em; margin-bottom: 8px; }
.step p { color: var(--mute); font-weight: 500; font-size: .95rem; }

.contact { background: var(--ink); color: var(--cream); padding: 110px 0 36px; position: relative; z-index: 3; }
.contact .mq { overflow: hidden; margin-bottom: 60px; }
.contact .mq .tr { display: flex; gap: 60px; width: max-content; animation: mq 40s linear infinite; }
.contact .mq span { font-family: var(--serif); font-weight: 300; font-size: clamp(4.5rem, 15vw, 13rem); line-height: 1; letter-spacing: -.06em; white-space: nowrap; color: transparent; -webkit-text-stroke: 1.5px var(--cream); }
.contact .mq span:nth-child(even) { color: var(--red); -webkit-text-stroke: 0; font-style: italic; }
.c-grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: 50px; align-items: end; }
.c-grid p { font-size: 1.15rem; color: #f4efe6c4; max-width: 460px; margin-bottom: 26px; }
.mail { display: inline-block; font-family: var(--serif); font-weight: 300; font-size: clamp(1.8rem, 5vw, 3.6rem); letter-spacing: -.045em; line-height: 1.1; position: relative; padding-bottom: 6px; word-break: break-all; }
.mail::after { content: ""; position: absolute; left: 0; bottom: 0; width: 100%; height: 2px; background: var(--red); transform-origin: left; animation: ul 3s ease-in-out infinite alternate; }
@keyframes ul { from { transform: scaleX(.25); } to { transform: scaleX(1); } }
.mail:hover { color: var(--red); }
.socials { display: flex; gap: 12px; flex-wrap: wrap; justify-content: flex-end; }
.socials a { border: 1px solid #f4efe666; border-radius: 999px; padding: 12px 24px; font-weight: 600; transition: .25s; }
.socials a:hover { background: var(--cream); color: var(--ink); transform: translateY(-4px) rotate(-2deg); }
.foot { display: flex; justify-content: space-between; gap: 14px; flex-wrap: wrap; margin-top: 80px; padding-top: 22px; border-top: 1px solid #f4efe633; color: #f4efe699; font-size: .85rem; }

.rv { opacity: 0; transform: translateY(46px); transition: opacity 1s cubic-bezier(.2,.8,.2,1), transform 1s cubic-bezier(.2,.8,.2,1); }
.rv.in { opacity: 1; transform: none; }

@media (max-width: 900px) {
  header nav, .avail-h { display: none; } .menu-btn { display: block; }
  .hero-grid { grid-template-columns: 1fr; gap: 50px; }
  .hero-art { width: min(300px, 70%); } .stamp { right: -30px; width: 110px; height: 110px; }
  .hero-foot { grid-template-columns: 1fr; } .hero-foot .r { text-align: left; }
  .stats { grid-template-columns: 1fr; }
  .row-h { grid-template-columns: 44px 1fr 42px; }
  .panel-in { grid-template-columns: 44px 1fr; } .panel-in .tg { grid-column: 2; }
  #hs { height: auto !important; }
  .pin { position: static; height: auto; padding-bottom: 50px; }
  .work-head { padding-top: 70px; flex-direction: column; align-items: start; } .prog { display: none; }
  .track { width: auto; overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 16px; transform: none !important; }
  .slide { flex: 0 0 86vw; scroll-snap-align: center; } .slide.end { flex: 0 0 70vw; }
  .meta { grid-template-columns: 44px 1fr; } .meta .tg { grid-column: 2; justify-content: flex-start; }
  .steps { grid-template-columns: 1fr 1fr; }
  .step { border-right: 0; border-bottom: 1.5px solid var(--ink); padding-left: 0; }
  .c-grid { grid-template-columns: 1fr; } .socials { justify-content: flex-start; }
}
@media (max-width: 520px) { .steps { grid-template-columns: 1fr; } .hero h1 .line:nth-child(2) { padding-left: .25em; } }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } .line > span { transform: none; } .rv { opacity: 1; transform: none; } .hero-art, .hero-foot { opacity: 1; } #curtain { display: none; } }
`;

const ACCORDION_ITEMS = [
  { n: '01', c: 'var(--sage)', title: 'Front-End Development', desc: 'Pixel-perfect, semantic and performant interfaces built with React, Angular and modern CSS.', tags: ['ReactJS', 'AngularJS', 'HTML5/CSS3'] },
  { n: '02', c: 'var(--lav)', title: 'UI/UX Design', desc: 'User flows, wireframes and high-fidelity UI that balance business goals with real user needs.', tags: ['Wireframes', 'Prototyping', 'UI Design'] },
  { n: '03', c: 'var(--sun)', title: 'Mobile & Hybrid Apps', desc: 'Cross-platform apps with Ionic that feel native and ship from a single codebase.', tags: ['Ionic', 'Angular', 'iOS & Android'] },
  { n: '04', c: '#ffb199', title: 'WordPress Development', desc: 'Custom themes and plugins that are fast, secure and easy for your team to manage and extend.', tags: ['Themes', 'Plugins', 'SEO'] },
  { n: '05', c: 'var(--sage)', title: 'Design Systems & Accessibility', desc: 'Reusable component libraries and tokens, built responsive and accessible so large products stay consistent.', tags: ['Components', 'Responsive', 'A11y'] },
];

const SLIDE_COLORS = [
  { a: '#ff4b1f', b: '#7a1d0a', c: '#ffc933' },
  { a: '#7d5cff', b: '#1a1240', c: '#ff9b73' },
  { a: '#2f6b4f', b: '#0b2a1e', c: '#c9d6a3' },
];

export default function SaturdayTemplate({ data }) {
  const [curtainUp, setCurtainUp] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openAcc, setOpenAcc] = useState(0);
  const [photoError, setPhotoError] = useState(false);
  const [wordLitCount, setWordLitCount] = useState(0);

  const curRef = useRef(null);
  const artRef = useRef(null);
  const bigpRef = useRef(null);
  const hsRef = useRef(null);
  const trackRef = useRef(null);
  const pbRef = useRef(null);
  const pcRef = useRef(null);

  const hero = data.hero || {};
  const projects = data.projects || [];
  const featured = projects.slice(0, 3);
  const contact = data.contact || {};
  const email = contact.email || 'saibansal87@gmail.com';
  const yearsExp = hero.yearsExperience || '10+';
  const numericYears = parseInt(String(yearsExp).replace(/\D/g, ''), 10) || 10;

  const aboutText =
    "I'm Vishal, a Senior UI & UI/UX Developer. For over a decade I've shaped interfaces where design meets code — from ReactJS and AngularJS apps to Ionic mobile experiences and custom WordPress sites — obsessed with spacing, motion, accessibility and performance.";
  const tokens = aboutText.split(/(\s+)/);
  const wordTokens = tokens.filter((t) => t && !/^\s+$/.test(t));

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover)').matches;
    const tCurtain = window.setTimeout(() => setCurtainUp(true), reduce ? 0 : 700);

    // Custom cursor
    let curRaf = null;
    const cleanups = [];
    if (fine && !reduce && curRef.current) {
      document.body.classList.add('has-cur');
      let x = 0;
      let y = 0;
      let tx = 0;
      let ty = 0;
      const cur = curRef.current;
      const onMv = (e) => {
        tx = e.clientX;
        ty = e.clientY;
      };
      const onOv = (e) => {
        const v = e.target.closest('[data-cur="view"]');
        const l = e.target.closest('a, button, [data-link]');
        cur.classList.toggle('view', !!v);
        cur.classList.toggle('link', !v && !!l);
        cur.textContent = v ? 'View' : '';
      };
      window.addEventListener('mousemove', onMv, { passive: true });
      document.addEventListener('mouseover', onOv);
      const loop = () => {
        x += (tx - x) * 0.2;
        y += (ty - y) * 0.2;
        cur.style.transform = `translate(${x}px, ${y}px)`;
        curRaf = window.requestAnimationFrame(loop);
      };
      curRaf = window.requestAnimationFrame(loop);
      cleanups.push(() => {
        document.body.classList.remove('has-cur');
        window.removeEventListener('mousemove', onMv);
        document.removeEventListener('mouseover', onOv);
        if (curRaf) window.cancelAnimationFrame(curRaf);
      });
    }

    // Hero parallax
    if (fine && !reduce && artRef.current) {
      const art = artRef.current;
      const onPar = (e) => {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        art.style.transform = `translate(${x * -22}px, ${y * -22}px)`;
        const sun = art.querySelector('.sun');
        if (sun) sun.style.translate = `${x * 30}px ${y * 20}px`;
      };
      window.addEventListener('mousemove', onPar, { passive: true });
      cleanups.push(() => window.removeEventListener('mousemove', onPar));
    }

    // Reveal + counters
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
              c.textContent = String(n);
              if (n >= to) window.clearInterval(iv);
            }, 95);
            cleanups.push(() => window.clearInterval(iv));
          });
          io.unobserve(e.target);
        });
      },
      { threshold: 0.14 }
    );
    document.querySelectorAll('.rv').forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 90}ms`;
      io.observe(el);
    });

    // Horizontal scroll + word-by-word reveal
    const sizeHS = () => {
      if (!hsRef.current || !trackRef.current) return;
      if (window.innerWidth > 900) {
        hsRef.current.style.height = `${
          trackRef.current.scrollWidth - window.innerWidth + window.innerHeight + 120
        }px`;
      } else {
        hsRef.current.style.height = '';
      }
    };
    sizeHS();
    window.addEventListener('resize', sizeHS);

    const onScroll = () => {
      if (bigpRef.current) {
        const r = bigpRef.current.getBoundingClientRect();
        const prog = Math.min(
          1,
          Math.max(0, (window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.35))
        );
        setWordLitCount(Math.floor(prog * wordTokens.length * 1.15));
      }
      if (window.innerWidth > 900 && hsRef.current && trackRef.current) {
        const h = hsRef.current.getBoundingClientRect();
        const max = Math.max(1, trackRef.current.scrollWidth - window.innerWidth);
        const denom = Math.max(1, hsRef.current.offsetHeight - window.innerHeight);
        const p = Math.min(1, Math.max(0, -h.top / denom));
        trackRef.current.style.transform = `translateX(${-p * max}px)`;
        if (pbRef.current) pbRef.current.style.width = `${p * 100}%`;
        if (pcRef.current) {
          pcRef.current.textContent = String(Math.min(featured.length + 1, Math.floor(p * (featured.length + 1)) + 1)).padStart(2, '0');
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.clearTimeout(tCurtain);
      window.removeEventListener('resize', sizeHS);
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, [data, featured.length, wordTokens.length]);

  let wordCounter = 0;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: SATURDAY_CSS }} />
      <div id="curtain" className={curtainUp ? 'up' : ''}>
        <span>Vishal Bansal</span>
      </div>
      <div className="cur" ref={curRef}></div>

      <header>
        <a href="#top" className="logo">
          VB<sup>®</sup>
        </a>
        <nav aria-label="Main">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </nav>
        <span className="mono avail avail-h">
          <i></i>Available
        </span>
        <button
          type="button"
          className="menu-btn"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Menu"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </header>

      <div id="menu" className={menuOpen ? 'open' : ''} aria-hidden={!menuOpen}>
        {['about', 'services', 'work', 'process', 'contact'].map((sec) => (
          <a key={sec} href={`#${sec}`} onClick={() => setMenuOpen(false)}>
            {sec.charAt(0).toUpperCase() + sec.slice(1)}
          </a>
        ))}
      </div>

      <main id="top">
        <section className="hero">
          <div className="hero-grid">
            <h1 className="serif" aria-label="Vishal Bansal">
              <span className="line">
                <span>Vishal</span>
              </span>
              <span className="line">
                <span>Bansal</span>
              </span>
            </h1>
            <div className="hero-art" ref={artRef}>
              <div className="arch">
                <div className="sun"></div>
                <div className="lines"></div>
                {hero.profileImage && !photoError ? (
                  <img
                    src={hero.profileImage}
                    alt="Vishal Bansal"
                    onError={() => setPhotoError(true)}
                  />
                ) : (
                  <svg viewBox="0 0 300 330" aria-hidden="true">
                    <circle cx="150" cy="122" r="62" fill="#f1cdb8" />
                    <path d="M84 116c2-56 40-76 78-70 40 6 60 38 56 74-12-26-36-38-68-36-26 2-48 12-66 32z" fill="#0e0e0c" />
                    <path d="M22 330c4-88 52-130 128-130s124 42 128 130z" fill="#0e0e0c" />
                    <path d="M118 206l32 42 32-42" fill="#f1cdb8" />
                    <circle cx="128" cy="124" r="4.5" fill="#0e0e0c" />
                    <circle cx="172" cy="124" r="4.5" fill="#0e0e0c" />
                    <path d="M136 148q14 12 28 0" stroke="#0e0e0c" strokeWidth="4.5" fill="none" strokeLinecap="round" />
                  </svg>
                )}
              </div>
              <div className="stamp">
                <svg viewBox="0 0 200 200" aria-hidden="true">
                  <defs>
                    <path
                      id="cp-sat"
                      d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0"
                    />
                  </defs>
                  <text
                    fontFamily="JetBrains Mono"
                    fontSize="14.5"
                    letterSpacing="2.6"
                    fill="#f4efe6"
                  >
                    <textPath href="#cp-sat">
                      SENIOR UI/UX DEVELOPER • {yearsExp} YEARS •{' '}
                    </textPath>
                  </text>
                </svg>
                <b>✺</b>
              </div>
            </div>
          </div>
          <div className="hero-foot">
            <p>
              <b>Senior UI &amp; UI/UX Developer</b> crafting fast, beautiful and accessible
              interfaces with React, Angular, Ionic and WordPress.
            </p>
            <p className="mono" style={{ alignSelf: 'end' }}>
              <a
                href={hero.resumeUrl || '/Vishal_Bansal_Resume.pdf'}
                download="Vishal_Bansal_Resume.pdf"
                style={{ textDecoration: 'underline', textUnderlineOffset: '4px' }}
              >
                Download Resume ↓
              </a>
            </p>
            <div className="r mono" style={{ alignSelf: 'end' }}>
              <span className="scroll-ind">
                Scroll <i></i>
              </span>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="tr">
            {['ReactJS', 'AngularJS', 'Ionic', 'WordPress', 'UI/UX Design', 'Front-End'].map((t) => (
              <span key={`a-${t}`}>{t}</span>
            ))}
            {['ReactJS', 'AngularJS', 'Ionic', 'WordPress', 'UI/UX Design', 'Front-End'].map((t) => (
              <span key={`b-${t}`}>{t}</span>
            ))}
          </div>
        </div>

        <section id="about" className="about">
          <div className="wrap">
            <div className="label rv">
              <span className="mono">(01) About</span>
              <span className="mono">Vishal Bansal</span>
            </div>
            <p className="big-p" ref={bigpRef}>
              {tokens.map((tok, i) => {
                if (!tok || /^\s+$/.test(tok)) return tok;
                const idx = wordCounter++;
                const isEm = /^(ReactJS|AngularJS|Ionic|WordPress)$/.test(tok);
                return (
                  <span
                    key={i}
                    className={`w ${idx < wordLitCount ? 'on' : ''}`}
                  >
                    {isEm ? <em>{tok}</em> : tok}
                  </span>
                );
              })}
            </p>
            <div className="stats">
              <div className="stat rv">
                <strong>
                  <span data-count={numericYears}>0</span>
                  <i>+</i>
                </strong>
                <span>Years of experience</span>
              </div>
              <div className="stat rv">
                <strong>{projects.length}</strong>
                <span>Delivered web &amp; UI builds</span>
              </div>
              <div className="stat rv">
                <strong>
                  100<i>%</i>
                </strong>
                <span>Responsive, every build</span>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="services">
          <div className="wrap">
            <div className="label rv">
              <span className="mono">(02) Services</span>
              <span className="mono">What I do</span>
            </div>
            <div className="list rv">
              {ACCORDION_ITEMS.map((item, idx) => {
                const isOpen = openAcc === idx;
                return (
                  <div
                    key={item.n}
                    className={`row ${isOpen ? 'open' : ''}`}
                    style={{ '--c': item.c }}
                    onMouseEnter={() => {
                      if (window.matchMedia('(hover:hover)').matches) setOpenAcc(idx);
                    }}
                  >
                    <button
                      type="button"
                      className="row-h"
                      onClick={() => setOpenAcc(isOpen ? -1 : idx)}
                    >
                      <span className="n">{item.n}</span>
                      <h3>{item.title}</h3>
                      <span className="pl">+</span>
                    </button>
                    <div className="panel">
                      <div className="panel-in">
                        <p>{item.desc}</p>
                        <div className="tg">
                          {item.tags.map((t) => (
                            <span key={t}>{t}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="work">
          <div id="hs" ref={hsRef}>
            <div className="pin">
              <div className="work-head">
                <h2 className="serif">
                  Selected <i>work</i>
                </h2>
                <div className="prog mono">
                  <span ref={pcRef}>01</span>
                  <div className="bar">
                    <i ref={pbRef}></i>
                  </div>
                  <span>{String(featured.length + 1).padStart(2, '0')}</span>
                </div>
              </div>

              <div className="track" ref={trackRef}>
                {featured.map((p, idx) => {
                  const col = SLIDE_COLORS[idx % SLIDE_COLORS.length];
                  return (
                    <a
                      key={p.id}
                      href={p.url || '#contact'}
                      target={p.url ? '_blank' : undefined}
                      rel={p.url ? 'noreferrer' : undefined}
                      className="slide"
                      data-cur="view"
                    >
                      <div
                        className="art"
                        style={{ '--a': col.a, '--b': col.b, '--c': col.c }}
                      >
                        <div className="win">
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
                      <div className="meta">
                        <span className="no">{String(idx + 1).padStart(2, '0')}</span>
                        <div>
                          <h3>{p.title}</h3>
                          <p>{p.description}</p>
                        </div>
                        <div className="tg">
                          {(p.tags || []).slice(0, 3).map((t) => (
                            <span key={t}>{t}</span>
                          ))}
                        </div>
                      </div>
                    </a>
                  );
                })}

                <a href="#contact" className="slide end" data-cur="view">
                  <div className="endcard">
                    <span className="mono">
                      {String(featured.length + 1).padStart(2, '0')} — Next
                    </span>
                    <h3 className="serif">
                      Your project <i>next?</i>
                    </h3>
                    <span className="ar">→</span>
                  </div>
                </a>
              </div>
              <p className="note">// {projects.length} total projects in portfolio</p>
            </div>
          </div>
        </section>

        <section id="process" className="process">
          <div className="wrap">
            <div className="label rv">
              <span className="mono">(03) Process</span>
              <span className="mono">How I work</span>
            </div>
            <div className="steps rv">
              <div className="step"><b>01</b><h3>Discover</h3><p>Goals, users and constraints — before a single pixel.</p></div>
              <div className="step"><b>02</b><h3>Design</h3><p>Wireframes and UI concepts, refined with your feedback.</p></div>
              <div className="step"><b>03</b><h3>Develop</h3><p>Clean, tested, responsive code built to scale.</p></div>
              <div className="step"><b>04</b><h3>Deliver</h3><p>Launch, handoff and support so it keeps improving.</p></div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="mq" aria-hidden="true">
            <div className="tr">
              <span>Let&apos;s talk</span>
              <span>Let&apos;s talk</span>
              <span>Let&apos;s talk</span>
              <span>Let&apos;s talk</span>
            </div>
          </div>
          <div className="wrap">
            <div className="c-grid">
              <div className="rv">
                <p>
                  Open to freelance, contract and full-time opportunities. Tell me about your
                  idea and I&apos;ll get back to you.
                </p>
                <a className="mail" href={`mailto:${email}`} data-link="true">
                  {email}
                </a>
              </div>
              <div className="socials rv">
                {contact.whatsappUrl && (
                  <a href={contact.whatsappUrl} target="_blank" rel="noreferrer" data-link="true">
                    WhatsApp ↗
                  </a>
                )}
                {Object.entries(hero.socials || {}).map(([k, u]) =>
                  u && k !== 'whatsapp' ? (
                    <a key={k} href={u} target="_blank" rel="noreferrer" data-link="true">
                      {k} ↗
                    </a>
                  ) : null
                )}
              </div>
            </div>
            <div className="foot">
              <span>© {new Date().getFullYear()} Vishal Bansal</span>
              <span>Senior UI &amp; UI/UX Developer</span>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
