'use client';

import { useState, useEffect, useRef } from 'react';

const MONDAY_CSS = `
:root, [data-theme="dark"] {
  --bg: #07040f; --bg2: #0e0820; --card: #140c2b; --line: #2a1f4d;
  --text: #f7f4ff; --muted: #a9a0cc;
  --a1: #ff5ea8; --a2: #7c5cff; --a3: #22d3ee; --a4: #ffb347;
  --grad: linear-gradient(120deg, #ff5ea8 0%, #8b5cf6 55%, #22d3ee 100%);
  --blend: screen; --glass: rgba(255,255,255,.05); --glass-b: rgba(255,255,255,.12);
  --radius: 22px; --maxw: 1180px;
}
[data-theme="light"] {
  --bg: #fff8f1; --bg2: #fdeee2; --card: #ffffff; --line: #f0d9c6;
  --text: #1b1035; --muted: #6b5f86;
  --a1: #f0287f; --a2: #6d3df5; --a3: #0891b2; --a4: #f59e0b;
  --grad: linear-gradient(120deg, #ff3d8b 0%, #7c3aed 55%, #06b6d4 100%);
  --blend: multiply; --glass: rgba(255,255,255,.7); --glass-b: rgba(27,16,53,.1);
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body { background: var(--bg); color: var(--text); font-family: 'Inter', system-ui, sans-serif; line-height: 1.65; -webkit-font-smoothing: antialiased; overflow-x: hidden; transition: background .4s, color .4s; }
a { color: inherit; text-decoration: none; }
.wrap { max-width: var(--maxw); margin: 0 auto; padding: 0 24px; position: relative; }
h1, h2, h3 { font-family: 'Bricolage Grotesque', 'Inter', sans-serif; line-height: 1.05; letter-spacing: -.03em; }
.mono { font-family: 'JetBrains Mono', monospace; font-size: .76rem; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); }
.gt { background: var(--grad); background-size: 200% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent; animation: shift 6s linear infinite alternate; }
@keyframes shift { to { background-position: 100% 0; } }

#loader { position: fixed; inset: 0; z-index: 999; background: var(--bg); display: grid; place-items: center; transition: opacity .6s, visibility .6s; }
#loader.done { opacity: 0; visibility: hidden; pointer-events: none; }
.ld { display: flex; flex-direction: column; align-items: center; gap: 18px; }
.ld b { font-family: 'Bricolage Grotesque'; font-size: 3rem; font-weight: 800; }
.ld i { display: block; width: 160px; height: 3px; border-radius: 3px; background: var(--line); overflow: hidden; position: relative; }
.ld i::after { content: ""; position: absolute; inset: 0; background: var(--grad); transform: translateX(-100%); animation: load .8s ease forwards; }
@keyframes load { to { transform: none; } }
#bar { position: fixed; top: 0; left: 0; height: 3px; width: 0; background: var(--grad); z-index: 100; }
#spot { position: fixed; width: 520px; height: 520px; border-radius: 50%; pointer-events: none; z-index: 0; transform: translate(-50%,-50%); background: radial-gradient(circle, color-mix(in srgb, var(--a2) 22%, transparent), transparent 65%); left: -999px; top: -999px; transition: opacity .3s; }

header { position: sticky; top: 0; z-index: 60; backdrop-filter: blur(16px); background: color-mix(in srgb, var(--bg) 70%, transparent); border-bottom: 1px solid var(--glass-b); }
.nav { display: flex; align-items: center; justify-content: space-between; height: 70px; }
.logo { font-family: 'Bricolage Grotesque'; font-weight: 800; font-size: 1.25rem; display: flex; align-items: center; gap: 10px; }
.logo b { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 11px; background: var(--grad); color: #fff; font-size: .95rem; animation: spin-s 8s ease-in-out infinite; }
@keyframes spin-s { 50% { transform: rotate(12deg) scale(1.06); } }
nav ul { display: flex; gap: 6px; list-style: none; padding: 5px; border: 1px solid var(--glass-b); border-radius: 999px; background: var(--glass); }
nav a { display: block; font-size: .9rem; color: var(--muted); padding: 8px 18px; border-radius: 999px; transition: .25s; }
nav a:hover, nav a.on { color: var(--text); background: var(--glass-b); }
.actions { display: flex; gap: 10px; align-items: center; }
.icon-btn { width: 42px; height: 42px; border-radius: 50%; border: 1px solid var(--glass-b); background: var(--glass); color: var(--text); cursor: pointer; display: grid; place-items: center; font-size: 1.05rem; transition: transform .3s; }
.icon-btn:hover { transform: rotate(180deg); }
.menu-btn { display: none; }
.btn { display: inline-flex; align-items: center; gap: 10px; padding: 14px 26px; border-radius: 999px; font-weight: 600; font-size: .95rem; border: 1px solid transparent; cursor: pointer; transition: transform .25s, box-shadow .25s, background-position .4s; position: relative; font-family: inherit; }
.btn-primary { background: var(--grad); background-size: 160% 100%; color: #fff; }
.btn-primary:hover { background-position: 100% 0; box-shadow: 0 14px 40px -10px var(--a1); }
.btn-ghost { border-color: var(--glass-b); background: var(--glass); color: var(--text); backdrop-filter: blur(8px); }
.btn-ghost:hover { border-color: var(--a1); }

.hero { position: relative; min-height: calc(100vh - 70px); display: flex; align-items: center; overflow: hidden; padding: 60px 0 90px; }
.aurora { position: absolute; inset: 0; z-index: 0; }
.aurora i { position: absolute; border-radius: 50%; filter: blur(90px); mix-blend-mode: var(--blend); opacity: .55; animation: drift 16s ease-in-out infinite alternate; }
.aurora i:nth-child(1) { width: 560px; height: 560px; background: var(--a2); top: -160px; left: -120px; }
.aurora i:nth-child(2) { width: 480px; height: 480px; background: var(--a1); top: 20%; right: -120px; animation-duration: 20s; animation-delay: -4s; }
.aurora i:nth-child(3) { width: 420px; height: 420px; background: var(--a3); bottom: -180px; left: 35%; animation-duration: 24s; animation-delay: -8s; opacity: .4; }
@keyframes drift { 0% { transform: translate(0,0) scale(1); } 50% { transform: translate(70px,-50px) scale(1.15); } 100% { transform: translate(-50px,60px) scale(.92); } }
.grid-bg { position: absolute; inset: 0; z-index: 0; background-image: linear-gradient(var(--glass-b) 1px, transparent 1px), linear-gradient(90deg, var(--glass-b) 1px, transparent 1px); background-size: 56px 56px; mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, #000 20%, transparent 75%); -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 40%, #000 20%, transparent 75%); opacity: .5; }
#particles { position: absolute; inset: 0; z-index: 0; width: 100%; height: 100%; }
.hero-in { display: grid; grid-template-columns: 1.05fr .95fr; gap: 40px; align-items: center; z-index: 2; }
.badge { display: inline-flex; align-items: center; gap: 10px; padding: 8px 18px; border: 1px solid var(--glass-b); border-radius: 999px; background: var(--glass); backdrop-filter: blur(10px); font-size: .84rem; color: var(--muted); }
.dot { width: 8px; height: 8px; border-radius: 50%; background: #35e08c; animation: pulse 2s infinite; }
@keyframes pulse { 0% { box-shadow: 0 0 0 0 #35e08c88; } 70% { box-shadow: 0 0 0 10px transparent; } 100% { box-shadow: 0 0 0 0 transparent; } }
.hero h1 { font-size: clamp(2.6rem, 6.4vw, 5.4rem); margin: 26px 0 22px; font-weight: 800; }
.word { display: inline-block; transition: opacity .4s, transform .4s; }
.word.out { opacity: 0; transform: translateY(-14px); }
.hero p.lead { max-width: 560px; color: var(--muted); font-size: 1.1rem; }
.cta { display: flex; gap: 14px; flex-wrap: wrap; margin-top: 34px; }
.trust { display: flex; gap: 30px; margin-top: 46px; flex-wrap: wrap; }
.trust div strong { display: block; font-family: 'Bricolage Grotesque'; font-size: 2.1rem; line-height: 1; }
.trust div span { font-size: .82rem; color: var(--muted); }

.visual { position: relative; height: 540px; perspective: 1200px; }
.orbit { position: absolute; inset: 0; margin: auto; width: 480px; height: 480px; border-radius: 50%; border: 1px dashed var(--glass-b); animation: rot 40s linear infinite; }
.orbit.o2 { width: 340px; height: 340px; animation-duration: 28s; animation-direction: reverse; border-color: color-mix(in srgb, var(--a1) 40%, transparent); }
@keyframes rot { to { transform: rotate(360deg); } }
.orbit span { position: absolute; top: -16px; left: 50%; width: 32px; height: 32px; margin-left: -16px; border-radius: 10px; display: grid; place-items: center; font-size: .7rem; font-weight: 700; color: #fff; background: var(--grad); }
.orbit.o2 span { background: linear-gradient(135deg, var(--a4), var(--a1)); }
.win { position: absolute; top: 50%; left: 50%; width: 380px; max-width: 92%; transform: translate(-50%,-50%) rotateY(-10deg) rotateX(5deg); border-radius: 18px; background: color-mix(in srgb, var(--card) 82%, transparent); border: 1px solid var(--glass-b); backdrop-filter: blur(18px); box-shadow: 0 40px 80px -30px #000a, 0 0 0 1px #fff1 inset; animation: bob 7s ease-in-out infinite; overflow: hidden; }
@keyframes bob { 50% { transform: translate(-50%,-54%) rotateY(-6deg) rotateX(3deg); } }
.win .bar { display: flex; gap: 7px; padding: 13px 16px; border-bottom: 1px solid var(--glass-b); }
.win .bar i { width: 11px; height: 11px; border-radius: 50%; }
.win .bar i:nth-child(1) { background: #ff5f57; } .win .bar i:nth-child(2) { background: #febc2e; } .win .bar i:nth-child(3) { background: #28c840; }
.win pre { padding: 20px; font-family: 'JetBrains Mono', monospace; font-size: .8rem; line-height: 1.85; color: var(--muted); white-space: pre-wrap; }
.win pre span.l { display: block; opacity: 0; transform: translateX(-10px); animation: in .5s forwards; }
@keyframes in { to { opacity: 1; transform: none; } }
.k { color: var(--a1); } .s { color: #35e08c; } .p { color: var(--a3); } .c { color: var(--a4); }
.caret { display: inline-block; width: 8px; height: 1em; background: var(--a1); vertical-align: -2px; animation: blink 1s steps(2) infinite; }
@keyframes blink { 50% { opacity: 0; } }
.float { position: absolute; padding: 12px 16px; border-radius: 16px; background: color-mix(in srgb, var(--card) 80%, transparent); border: 1px solid var(--glass-b); backdrop-filter: blur(14px); font-size: .82rem; font-weight: 600; display: flex; align-items: center; gap: 10px; box-shadow: 0 20px 40px -20px #000a; animation: bob2 6s ease-in-out infinite; }
.float em { font-style: normal; width: 30px; height: 30px; border-radius: 9px; display: grid; place-items: center; background: var(--grad); color: #fff; font-size: .8rem; }
.f1 { top: 6%; left: -2%; } .f2 { bottom: 10%; left: 2%; animation-delay: -2s; } .f3 { top: 18%; right: -2%; animation-delay: -4s; } .f4 { bottom: 2%; right: 6%; animation-delay: -1s; }
@keyframes bob2 { 50% { transform: translateY(-14px); } }
.phone { position: absolute; right: 2%; top: 36%; width: 128px; height: 250px; border-radius: 26px; border: 3px solid var(--glass-b); background: linear-gradient(160deg, var(--a2), var(--a1)); padding: 12px; box-shadow: 0 30px 60px -20px #000b; animation: bob2 8s ease-in-out infinite; animation-delay: -3s; z-index: 3; }
.phone::before { content: ""; display: block; width: 40px; height: 5px; border-radius: 5px; background: #0006; margin: 0 auto 12px; }
.phone b { display: block; height: 54px; border-radius: 12px; background: #fff3; margin-bottom: 9px; }
.phone u { display: block; height: 9px; border-radius: 5px; background: #fff5; margin-bottom: 7px; text-decoration: none; }
.phone u:nth-child(4) { width: 70%; }
.scroll { position: absolute; bottom: 26px; left: 50%; transform: translateX(-50%); z-index: 3; width: 24px; height: 40px; border: 2px solid var(--glass-b); border-radius: 14px; }
.scroll::after { content: ""; position: absolute; left: 50%; top: 7px; width: 4px; height: 8px; margin-left: -2px; border-radius: 4px; background: var(--a1); animation: wheel 1.6s infinite; }
@keyframes wheel { to { transform: translateY(14px); opacity: 0; } }

.marquee { border-block: 1px solid var(--glass-b); background: var(--bg2); overflow: hidden; padding: 22px 0; position: relative; z-index: 2; }
.track { display: flex; gap: 44px; width: max-content; animation: scroll 32s linear infinite; }
.marquee:hover .track { animation-play-state: paused; }
.track span { font-family: 'Bricolage Grotesque'; font-weight: 800; font-size: 1.9rem; white-space: nowrap; display: flex; align-items: center; gap: 44px; color: transparent; -webkit-text-stroke: 1px var(--muted); transition: .3s; }
.track span:hover { -webkit-text-stroke: 0; color: var(--text); }
.track span::after { content: "✦"; color: var(--a1); font-size: 1.1rem; -webkit-text-stroke: 0; }
@keyframes scroll { to { transform: translateX(-50%); } }

section { padding: 112px 0; position: relative; }
.sec-head { margin-bottom: 56px; display: flex; justify-content: space-between; align-items: flex-end; gap: 20px; flex-wrap: wrap; }
.sec-head h2 { font-size: clamp(2.2rem, 5vw, 3.8rem); max-width: 720px; margin-top: 14px; }
.bg-art { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }
.bg-art i { position: absolute; border-radius: 50%; filter: blur(110px); opacity: .25; }

.about { display: grid; grid-template-columns: .9fr 1.1fr; gap: 64px; align-items: center; }
.portrait { position: relative; max-width: 440px; aspect-ratio: 4/5; }
.portrait .ring { position: absolute; inset: -14px; border-radius: 44px; background: conic-gradient(from 0deg, var(--a1), var(--a2), var(--a3), var(--a1)); animation: rot 8s linear infinite; filter: blur(2px); opacity: .8; }
.portrait .img { position: absolute; inset: 0; border-radius: 36px; overflow: hidden; background: radial-gradient(circle at 30% 15%, #8b5cf6, transparent 55%), radial-gradient(circle at 85% 90%, #ff5ea8, transparent 55%), #160d33; border: 1px solid var(--glass-b); }
.portrait .img img { width: 100%; height: 100%; object-fit: cover; object-position: center top; display: block; }
.portrait svg { position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); width: 86%; }
.portrait small { position: absolute; left: 18px; top: 16px; font-family: 'JetBrains Mono'; font-size: .7rem; color: #fffb; background: #0005; padding: 4px 10px; border-radius: 8px; backdrop-filter: blur(6px); z-index: 2; }
.tag-float { position: absolute; padding: 10px 16px; border-radius: 14px; background: var(--card); border: 1px solid var(--glass-b); font-size: .82rem; font-weight: 600; box-shadow: 0 20px 40px -20px #000a; animation: bob2 6s ease-in-out infinite; z-index: 2; }
.tag-float.t1 { right: -22px; top: 14%; } .tag-float.t2 { left: -22px; bottom: 16%; animation-delay: -3s; }
.about p { color: var(--muted); font-size: 1.08rem; margin-bottom: 18px; }
.about p strong { color: var(--text); font-weight: 600; }
.chips { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 26px; }
.chip { padding: 9px 17px; border: 1px solid var(--glass-b); border-radius: 999px; font-size: .88rem; background: var(--glass); transition: .25s; }
.chip:hover { background: var(--grad); color: #fff; transform: translateY(-3px); border-color: transparent; }

.services { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.card { padding: 34px; border: 1px solid var(--glass-b); border-radius: var(--radius); background: var(--glass); backdrop-filter: blur(10px); position: relative; overflow: hidden; transform-style: preserve-3d; transition: transform .2s ease-out, border-color .3s; }
.card::before { content: ""; position: absolute; inset: 0; background: radial-gradient(260px circle at var(--mx, 50%) var(--my, 0%), color-mix(in srgb, var(--a1) 28%, transparent), transparent 70%); opacity: 0; transition: opacity .3s; pointer-events: none; }
.card:hover::before { opacity: 1; }
.card:hover { border-color: color-mix(in srgb, var(--a1) 60%, transparent); }
.card > * { position: relative; }
.ico { width: 56px; height: 56px; border-radius: 16px; display: grid; place-items: center; background: var(--grad); margin-bottom: 44px; box-shadow: 0 14px 30px -12px var(--a1); }
.ico svg { width: 26px; height: 26px; stroke: #fff; fill: none; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.card h3 { font-size: 1.55rem; margin-bottom: 12px; }
.card p { color: var(--muted); font-size: .95rem; }

.work { display: grid; gap: 34px; }
.proj { display: grid; grid-template-columns: 1.15fr 1fr; gap: 44px; align-items: center; }
.proj:nth-child(even) { grid-template-columns: 1fr 1.15fr; }
.proj:nth-child(even) .shot { order: 2; }
.shot { position: relative; aspect-ratio: 16/11; border-radius: 26px; overflow: hidden; background: var(--g); border: 1px solid var(--glass-b); box-shadow: 0 40px 80px -40px var(--glow, #000); cursor: pointer; }
.shot::before { content: ""; position: absolute; inset: -30%; background: radial-gradient(circle at 20% 20%, #fff4, transparent 40%), radial-gradient(circle at 80% 80%, #0006, transparent 45%); animation: drift 12s ease-in-out infinite alternate; pointer-events: none; }
.mock { position: absolute; left: 8%; right: 8%; top: 12%; bottom: -6%; border-radius: 16px 16px 0 0; background: color-mix(in srgb, var(--card) 88%, transparent); border: 1px solid var(--glass-b); backdrop-filter: blur(10px); padding: 14px; transition: transform .7s cubic-bezier(.2,.8,.2,1); display: flex; flex-direction: column; }
.proj:hover .mock { transform: translateY(-14px) scale(1.03); }
.mock .bar { display: flex; gap: 6px; margin-bottom: 12px; flex-shrink: 0; }
.mock .bar i { width: 9px; height: 9px; border-radius: 50%; background: var(--glass-b); }
.mock img { width: 100%; flex: 1; object-fit: cover; object-position: top center; border-radius: 10px; border: 1px solid var(--glass-b); }
.num { position: absolute; top: 18px; left: 22px; z-index: 2; font-family: 'Bricolage Grotesque'; font-weight: 800; font-size: 1.1rem; color: #fff; background: #0007; backdrop-filter: blur(6px); padding: 4px 12px; border-radius: 999px; }
.info h3 { font-size: 2.1rem; margin: 12px 0 14px; }
.info p { color: var(--muted); margin-bottom: 18px; }
.tags { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 22px; }
.tags span { font-family: 'JetBrains Mono'; font-size: .72rem; padding: 6px 12px; border-radius: 9px; background: var(--glass); border: 1px solid var(--glass-b); color: var(--muted); }
.link { font-weight: 600; display: inline-flex; gap: 8px; align-items: center; transition: gap .25s; }
.link:hover { gap: 16px; }

.archive-mini { margin-top: 48px; }
.archive-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 24px; }
.arch-item { padding: 18px; border-radius: 18px; border: 1px solid var(--glass-b); background: var(--glass); display: flex; flex-direction: column; gap: 10px; transition: border-color .2s, transform .2s; }
.arch-item:hover { border-color: var(--a1); transform: translateY(-4px); }
.arch-item img { width: 100%; height: 150px; object-fit: cover; object-position: top center; border-radius: 12px; }

.stack { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.tile { padding: 26px 18px; text-align: center; border: 1px solid var(--glass-b); border-radius: var(--radius); background: var(--glass); transition: transform .3s, box-shadow .3s; }
.tile:hover { transform: translateY(-8px) rotate(-1.5deg); box-shadow: 0 24px 40px -22px var(--a1); }
.tile b { display: grid; place-items: center; width: 58px; height: 58px; margin: 0 auto 14px; border-radius: 18px; background: var(--grad); color: #fff; font-family: 'Bricolage Grotesque'; font-size: 1.2rem; }
.tile span { font-size: .92rem; font-weight: 500; }

.steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; position: relative; }
.steps::before { content: ""; position: absolute; top: 30px; left: 5%; right: 5%; height: 2px; background: var(--glass-b); }
.steps::after { content: ""; position: absolute; top: 30px; left: 5%; height: 2px; width: 0; background: var(--grad); transition: width 1.6s ease .3s; }
.steps.in::after { width: 90%; }
.step { text-align: left; position: relative; }
.step b { display: grid; place-items: center; width: 60px; height: 60px; border-radius: 50%; background: var(--bg); border: 2px solid var(--a1); font-family: 'JetBrains Mono'; color: var(--a1); margin-bottom: 22px; position: relative; z-index: 1; }
.step h3 { font-size: 1.35rem; margin-bottom: 8px; }
.step p { color: var(--muted); font-size: .93rem; }

.contact { position: relative; text-align: center; padding: 90px 40px; border-radius: 36px; overflow: hidden; border: 1px solid var(--glass-b); background: var(--card); }
.contact::before { content: ""; position: absolute; inset: -60%; background: conic-gradient(from 0deg, var(--a1), var(--a2), var(--a3), var(--a4), var(--a1)); opacity: .35; filter: blur(80px); animation: rot 18s linear infinite; pointer-events: none; }
.contact > * { position: relative; }
.contact h2 { font-size: clamp(2.4rem, 7vw, 5.4rem); margin: 18px auto 22px; max-width: 900px; }
.contact p { color: var(--text); opacity: .8; max-width: 520px; margin: 0 auto 30px; }
footer { padding: 40px 0 52px; color: var(--muted); font-size: .88rem; }
.foot { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; border-top: 1px solid var(--glass-b); padding-top: 28px; }
.socials { display: flex; gap: 22px; flex-wrap: wrap; }
.socials a:hover { color: var(--a1); }

.modal-bg { position: fixed; inset: 0; background: rgba(7,4,15,.84); backdrop-filter: blur(8px); z-index: 200; display: grid; place-items: center; padding: 20px; }
.modal-box { max-width: 880px; width: 100%; background: var(--card); border: 1px solid var(--glass-b); border-radius: 22px; padding: 20px; }

.rv { opacity: 0; transform: translateY(40px) scale(.98); transition: opacity .9s cubic-bezier(.2,.8,.2,1), transform .9s cubic-bezier(.2,.8,.2,1); }
.rv.in { opacity: 1; transform: none; }
.rv.left { transform: translateX(-50px); } .rv.right { transform: translateX(50px); }
.rv.left.in, .rv.right.in { transform: none; }

@media (max-width: 960px) {
  .hero-in, .about, .proj, .proj:nth-child(even) { grid-template-columns: 1fr; }
  .proj:nth-child(even) .shot { order: 0; }
  .visual { height: 440px; margin-top: 20px; }
  .orbit { width: 380px; height: 380px; } .orbit.o2 { width: 270px; height: 270px; }
  .services, .archive-grid { grid-template-columns: 1fr 1fr; }
  .stack, .steps { grid-template-columns: 1fr 1fr; }
  .steps::before, .steps::after { display: none; }
  .menu-btn { display: grid; }
  nav { position: absolute; top: 70px; left: 0; right: 0; background: var(--bg); border-bottom: 1px solid var(--glass-b); display: none; padding: 14px 24px; }
  nav.open { display: block; }
  nav ul { flex-direction: column; border: 0; background: none; border-radius: 0; }
  nav a { border-radius: 12px; }
  .hire { display: none; }
  .portrait { margin: 0 auto; }
}
@media (max-width: 560px) {
  .services, .stack, .steps, .archive-grid { grid-template-columns: 1fr; }
  .tag-float.t1 { right: -6px; } .tag-float.t2 { left: -6px; }
  .contact { padding: 70px 22px; }
  .win { width: 320px; } .f1, .f3 { display: none; }
}
@media (hover: none) { #spot { display: none; } }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } .rv { opacity: 1; transform: none; } .win pre span.l { opacity: 1; transform: none; } }
`;

const WORDS = ['beautiful', 'fast', 'accessible', 'delightful', 'scalable'];
const GRADS = [
  { g: 'linear-gradient(135deg,#8b5cf6,#ec4899)', glow: '#8b5cf666' },
  { g: 'linear-gradient(135deg,#ff5ea8,#ff9a3c)', glow: '#ff5ea866' },
  { g: 'linear-gradient(135deg,#22d3ee,#6366f1)', glow: '#22d3ee55' },
];

export default function MondayTemplate({ data }) {
  const [theme, setTheme] = useState('dark');
  const [loaderDone, setLoaderDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [wordIdx, setWordIdx] = useState(0);
  const [wordOut, setWordOut] = useState(false);
  const [activeNav, setActiveNav] = useState('about');
  const [showAll, setShowAll] = useState(false);
  const [preview, setPreview] = useState(null);
  const [photoError, setPhotoError] = useState(false);

  const particlesRef = useRef(null);
  const spotRef = useRef(null);
  const barRef = useRef(null);
  const visualRef = useRef(null);

  const hero = data.hero || {};
  const projects = data.projects || [];
  const contact = data.contact || {};
  const email = contact.email || 'saibansal87@gmail.com';
  const yearsExp = hero.yearsExperience || '10+';
  const numericYears = parseInt(String(yearsExp).replace(/\D/g, ''), 10) || 10;

  useEffect(() => {
    try {
      const saved = localStorage.getItem('theme-monday');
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
      localStorage.setItem('theme-monday', next);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tLoader = window.setTimeout(() => setLoaderDone(true), reduce ? 0 : 750);

    // Stagger siblings
    document.querySelectorAll('.services, .stack, .steps, .trust').forEach((g) => {
      Array.from(g.children).forEach((c, i) => {
        c.style.transitionDelay = `${i * 90}ms`;
      });
    });

    // Reveal + counters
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
            const suf = c.dataset.suf || '';
            let n = 0;
            const iv = window.setInterval(() => {
              n += 1;
              c.textContent = `${n}${n >= to ? suf : ''}`;
              if (n >= to) window.clearInterval(iv);
            }, 95);
            cleanups.push(() => window.clearInterval(iv));
          });
          io.unobserve(e.target);
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.rv').forEach((el) => io.observe(el));

    // Scroll progress + active nav
    const onScroll = () => {
      const h = document.documentElement;
      if (barRef.current) {
        const denom = Math.max(1, h.scrollHeight - h.clientHeight);
        barRef.current.style.width = `${(h.scrollTop / denom) * 100}%`;
      }
      let cur = 'about';
      document.querySelectorAll('main section[id]').forEach((s) => {
        if (window.scrollY >= s.offsetTop - 180) cur = s.id;
      });
      setActiveNav(cur);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Rotating words
    let wordTimer = null;
    if (!reduce) {
      wordTimer = window.setInterval(() => {
        setWordOut(true);
        window.setTimeout(() => {
          setWordIdx((i) => (i + 1) % WORDS.length);
          setWordOut(false);
        }, 380);
      }, 2400);
    }

    // Cursor spotlight + parallax + tilt
    const onMouseMove = (e) => {
      if (spotRef.current) {
        spotRef.current.style.left = `${e.clientX}px`;
        spotRef.current.style.top = `${e.clientY}px`;
      }
      if (!reduce && visualRef.current) {
        const x = e.clientX / window.innerWidth - 0.5;
        const y = e.clientY / window.innerHeight - 0.5;
        visualRef.current.querySelectorAll('.float').forEach((f, i) => {
          f.style.translate = `${x * (18 + i * 6)}px ${y * (18 + i * 6)}px`;
        });
        const phone = visualRef.current.querySelector('.phone');
        if (phone) phone.style.translate = `${x * -24}px ${y * -24}px`;
      }
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    document.querySelectorAll('.tilt').forEach((c) => {
      const mv = (e) => {
        const r = c.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        c.style.setProperty('--mx', `${x}px`);
        c.style.setProperty('--my', `${y}px`);
        if (!reduce) {
          c.style.transform = `perspective(800px) rotateX(${((y / r.height) - 0.5) * -8}deg) rotateY(${((x / r.width) - 0.5) * 8}deg) translateY(-4px)`;
        }
      };
      const lv = () => {
        c.style.transform = '';
      };
      c.addEventListener('mousemove', mv);
      c.addEventListener('mouseleave', lv);
      cleanups.push(() => {
        c.removeEventListener('mousemove', mv);
        c.removeEventListener('mouseleave', lv);
      });
    });

    // Particles canvas
    let rafId = null;
    let onResize = null;
    if (!reduce && particlesRef.current) {
      const cv = particlesRef.current;
      const ctx = cv.getContext('2d');
      let W = 0;
      let H = 0;
      let pts = [];
      const size = () => {
        W = cv.width = cv.offsetWidth;
        H = cv.height = cv.offsetHeight;
        pts = Array.from({ length: Math.min(56, Math.floor(W / 22)) }, () => ({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
        }));
      };
      size();
      onResize = size;
      window.addEventListener('resize', size);
      const draw = () => {
        const col =
          getComputedStyle(document.documentElement).getPropertyValue('--a1').trim() || '#ff5ea8';
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = col;
        ctx.strokeStyle = col;
        pts.forEach((p, i) => {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > W) p.vx *= -1;
          if (p.y < 0 || p.y > H) p.vy *= -1;
          ctx.globalAlpha = 0.6;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.6, 0, 6.3);
          ctx.fill();
          for (let j = i + 1; j < pts.length; j += 1) {
            const q = pts[j];
            const d = Math.hypot(p.x - q.x, p.y - q.y);
            if (d < 120) {
              ctx.globalAlpha = (1 - d / 120) * 0.22;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.stroke();
            }
          }
        });
        rafId = window.requestAnimationFrame(draw);
      };
      rafId = window.requestAnimationFrame(draw);
    }

    return () => {
      window.clearTimeout(tLoader);
      if (wordTimer) window.clearInterval(wordTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (onResize) window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      io.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, [data]);

  const featured = projects.slice(0, 3);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: MONDAY_CSS }} />
      <div id="loader" className={loaderDone ? 'done' : ''}>
        <div className="ld">
          <b className="gt">VB</b>
          <i></i>
        </div>
      </div>
      <div id="bar" ref={barRef}></div>
      <div id="spot" ref={spotRef}></div>

      <header>
        <div className="wrap nav">
          <a href="#top" className="logo" onClick={() => setMenuOpen(false)}>
            <b>VB</b>Vishal Bansal
          </a>
          <nav id="nav" className={menuOpen ? 'open' : ''} aria-label="Main">
            <ul>
              {['about', 'services', 'work', 'process', 'contact'].map((sec) => (
                <li key={sec}>
                  <a
                    href={`#${sec}`}
                    className={activeNav === sec ? 'on' : ''}
                    onClick={() => setMenuOpen(false)}
                  >
                    {sec.charAt(0).toUpperCase() + sec.slice(1)}
                  </a>
                </li>
              ))}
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
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero" style={{ paddingBlock: '60px 90px' }}>
          <div className="aurora">
            <i></i>
            <i></i>
            <i></i>
          </div>
          <div className="grid-bg"></div>
          <canvas id="particles" ref={particlesRef}></canvas>
          <div className="wrap hero-in">
            <div>
              <span className="badge rv">
                <i className="dot"></i> Available for new projects
              </span>
              <h1 className="rv">
                I design &amp; build{' '}
                <span className={`gt word ${wordOut ? 'out' : ''}`}>
                  {WORDS[wordIdx]}
                </span>{' '}
                interfaces.
              </h1>
              <p className="lead rv">
                Hi, I&apos;m <strong>Vishal Bansal</strong> —{' '}
                {hero.description ||
                  'a Senior UI & UI/UX Developer with 10+ years crafting fast, accessible products in React, Angular, Ionic and WordPress.'}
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
              <div className="trust rv">
                <div>
                  <strong className="gt" data-count={numericYears} data-suf="+">
                    0
                  </strong>
                  <span>Years experience</span>
                </div>
                <div>
                  <strong className="gt">{projects.length}+</strong>
                  <span>Live projects</span>
                </div>
                <div>
                  <strong className="gt">100%</strong>
                  <span>Responsive builds</span>
                </div>
              </div>
            </div>

            <div className="visual rv right" ref={visualRef}>
              <div className="orbit">
                <span>R</span>
              </div>
              <div className="orbit o2">
                <span>Ng</span>
              </div>
              <div className="win">
                <div className="bar">
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
                <pre>
                  <span className="l" style={{ animationDelay: '0.4s' }}>
                    <span className="k">const</span> <span className="p">vishal</span> = {'{'}
                  </span>
                  <span className="l" style={{ animationDelay: '0.7s' }}>
                    {'  '}role: <span className="s">&quot;{hero.cardTitle || 'Senior UI/UX Developer'}&quot;</span>,
                  </span>
                  <span className="l" style={{ animationDelay: '1.0s' }}>
                    {'  '}years: <span className="c">{numericYears}</span>,
                  </span>
                  <span className="l" style={{ animationDelay: '1.3s' }}>
                    {'  '}stack: [<span className="s">&quot;React&quot;</span>, <span className="s">&quot;Angular&quot;</span>,
                  </span>
                  <span className="l" style={{ animationDelay: '1.6s' }}>
                    {'          '}
                    <span className="s">&quot;Ionic&quot;</span>, <span className="s">&quot;WordPress&quot;</span>],
                  </span>
                  <span className="l" style={{ animationDelay: '1.9s' }}>
                    {'  '}available: <span className="c">true</span>
                    <span className="caret"></span>
                  </span>
                  <span className="l" style={{ animationDelay: '2.2s' }}>
                    {'}'};
                  </span>
                </pre>
              </div>
              <div className="phone">
                <b></b>
                <u></u>
                <u></u>
                <u></u>
                <b style={{ height: '34px' }}></b>
              </div>
              <div className="float f1">
                <em>⚛</em>ReactJS
              </div>
              <div className="float f2">
                <em>A</em>AngularJS
              </div>
              <div className="float f3">
                <em>✦</em>UI/UX Design
              </div>
              <div className="float f4">
                <em>W</em>WordPress
              </div>
            </div>
          </div>
          <div className="scroll"></div>
        </section>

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
          <div className="bg-art">
            <i style={{ width: '420px', height: '420px', background: 'var(--a2)', right: '-100px', top: '10%' }}></i>
          </div>
          <div className="wrap about">
            <div className="portrait rv left">
              <div className="ring"></div>
              <div className="img">
                <small>// vishal bansal</small>
                {hero.profileImage && !photoError ? (
                  <img
                    src={hero.profileImage}
                    alt="Vishal Bansal"
                    onError={() => setPhotoError(true)}
                  />
                ) : (
                  <svg viewBox="0 0 300 330" aria-hidden="true">
                    <defs>
                      <linearGradient id="gm" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#ff5ea8" />
                        <stop offset="1" stopColor="#7c5cff" />
                      </linearGradient>
                    </defs>
                    <circle cx="150" cy="120" r="62" fill="#f3d4c4" />
                    <path
                      d="M82 112c4-52 40-70 76-66 40 4 62 34 58 70-14-24-40-36-70-34-24 2-46 12-64 30z"
                      fill="#1d1236"
                    />
                    <path
                      d="M20 330c4-86 52-128 130-128s126 42 130 128z"
                      fill="url(#gm)"
                    />
                    <path d="M120 206l30 40 30-40" fill="#f3d4c4" />
                    <circle cx="128" cy="122" r="4" fill="#1d1236" />
                    <circle cx="172" cy="122" r="4" fill="#1d1236" />
                    <path
                      d="M136 146q14 12 28 0"
                      stroke="#1d1236"
                      strokeWidth="4"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </div>
              <div className="tag-float t1">⚡ {yearsExp} yrs experience</div>
              <div className="tag-float t2">🎨 UI/UX + Code</div>
            </div>

            <div className="rv right">
              <span className="mono">About me</span>
              <h2 style={{ fontSize: 'clamp(2rem,4.4vw,3.2rem)', margin: '14px 0 24px' }}>
                Design sensibility, <span className="gt">engineering discipline.</span>
              </h2>
              <p>
                I&apos;m a <strong>Senior UI &amp; UI/UX Developer</strong> who lives where design
                meets code. With over a decade in front-end development, I build interfaces that
                look sharp, feel effortless and scale cleanly.
              </p>
              <p>
                {hero.professionalSummary ||
                  'From ReactJS and AngularJS web apps to Ionic mobile experiences and bespoke WordPress sites, I obsess over spacing, motion, accessibility and performance.'}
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
          style={{ background: 'var(--bg2)', borderBlock: '1px solid var(--glass-b)' }}
        >
          <div className="bg-art">
            <i style={{ width: '380px', height: '380px', background: 'var(--a1)', left: '-120px', bottom: '-60px' }}></i>
          </div>
          <div className="wrap">
            <div className="sec-head rv">
              <div>
                <span className="mono">What I do</span>
                <h2>
                  Everything from <span className="gt">wireframe to production.</span>
                </h2>
              </div>
            </div>
            <div className="services">
              <article className="card tilt rv">
                <div className="ico">
                  <svg viewBox="0 0 24 24"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></svg>
                </div>
                <h3>Front-End Development</h3>
                <p>Pixel-perfect, semantic and performant interfaces built with React, Angular and modern CSS.</p>
              </article>
              <article className="card tilt rv">
                <div className="ico">
                  <svg viewBox="0 0 24 24"><path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.5 7.1 18.2l.9-5.5-4-3.9 5.5-.8z" /></svg>
                </div>
                <h3>UI/UX Design</h3>
                <p>User flows, wireframes and high-fidelity UI that balance business goals with real user needs.</p>
              </article>
              <article className="card tilt rv">
                <div className="ico">
                  <svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2.5" /><path d="M11 18h2" /></svg>
                </div>
                <h3>Mobile &amp; Hybrid Apps</h3>
                <p>Cross-platform apps with Ionic that feel native and ship from a single codebase.</p>
              </article>
              <article className="card tilt rv">
                <div className="ico">
                  <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>
                </div>
                <h3>WordPress Development</h3>
                <p>Custom themes and plugins that are fast and easy for your team to manage and extend.</p>
              </article>
              <article className="card tilt rv">
                <div className="ico">
                  <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></svg>
                </div>
                <h3>Responsive &amp; Accessible</h3>
                <p>Layouts that adapt beautifully to every screen and follow accessibility best practices.</p>
              </article>
              <article className="card tilt rv">
                <div className="ico">
                  <svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>
                </div>
                <h3>Design Systems</h3>
                <p>Reusable component libraries and tokens that keep large products consistent and fast to build.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="work">
          <div className="wrap">
            <div className="sec-head rv">
              <div>
                <span className="mono">Selected work · {projects.length} projects</span>
                <h2>
                  Projects I&apos;m <span className="gt">proud of.</span>
                </h2>
              </div>
              {projects.length > 3 && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setShowAll((v) => !v)}
                >
                  {showAll ? 'Hide Full Archive' : `Browse All ${projects.length} Projects`}
                </button>
              )}
            </div>

            <div className="work">
              {featured.map((project, idx) => {
                const styleCfg = GRADS[idx % GRADS.length];
                return (
                  <article key={project.id} className="proj">
                    <div
                      className="shot rv left"
                      style={{ '--g': styleCfg.g, '--glow': styleCfg.glow }}
                      onClick={() => project.image && setPreview(project)}
                    >
                      <span className="num">{String(idx + 1).padStart(2, '0')}</span>
                      <div className="mock">
                        <div className="bar">
                          <i></i>
                          <i></i>
                          <i></i>
                        </div>
                        {project.image && (
                          <img src={project.image} alt={project.title} loading="lazy" />
                        )}
                      </div>
                    </div>
                    <div className="info rv right">
                      <span className="mono">{project.duration || 'Featured Build'}</span>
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
                          className="link gt"
                        >
                          Visit live site →
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {showAll && (
              <div className="archive-mini">
                <div className="archive-grid">
                  {projects.slice(3).map((p) => (
                    <article key={p.id} className="arch-item">
                      {p.image && (
                        <img
                          src={p.image}
                          alt={p.title}
                          loading="lazy"
                          style={{ cursor: 'pointer' }}
                          onClick={() => setPreview(p)}
                        />
                      )}
                      <h4>{p.title}</h4>
                      <p style={{ color: 'var(--muted)', fontSize: '.88rem', flex: 1 }}>
                        {p.description}
                      </p>
                      {p.url && (
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noreferrer"
                          className="link gt"
                          style={{ fontSize: '.88rem' }}
                        >
                          Live ↗
                        </a>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <section
          id="stack"
          style={{ background: 'var(--bg2)', borderBlock: '1px solid var(--glass-b)' }}
        >
          <div className="wrap">
            <div className="sec-head rv">
              <div>
                <span className="mono">Toolbox</span>
                <h2>
                  Tech I <span className="gt">work with.</span>
                </h2>
              </div>
            </div>
            <div className="stack">
              {[
                ['Re', 'ReactJS'],
                ['Ng', 'AngularJS'],
                ['Io', 'Ionic'],
                ['Wp', 'WordPress'],
                ['JS', 'JavaScript'],
                ['CSS', 'HTML5 & CSS3'],
                ['Ux', 'UI/UX Design'],
                ['Rs', 'Responsive'],
              ].map(([code, name]) => (
                <div key={name} className="tile rv">
                  <b>{code}</b>
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="process">
          <div className="wrap">
            <div className="sec-head rv">
              <div>
                <span className="mono">How I work</span>
                <h2>
                  A simple, <span className="gt">transparent process.</span>
                </h2>
              </div>
            </div>
            <div className="steps rv" id="steps">
              <div className="step"><b>01</b><h3>Discover</h3><p>Understand goals, users and constraints before touching a pixel.</p></div>
              <div className="step"><b>02</b><h3>Design</h3><p>Wireframes and UI concepts, refined with your feedback.</p></div>
              <div className="step"><b>03</b><h3>Develop</h3><p>Clean, tested, responsive code built to scale.</p></div>
              <div className="step"><b>04</b><h3>Deliver</h3><p>Launch, handoff and support so the product keeps improving.</p></div>
            </div>
          </div>
        </section>

        <section id="contact" style={{ paddingTop: '20px' }}>
          <div className="wrap">
            <div className="contact rv">
              <span className="mono" style={{ color: 'var(--text)', opacity: 0.7 }}>
                Got a project?
              </span>
              <h2>
                Let&apos;s build something <span className="gt">unforgettable.</span>
              </h2>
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

      {preview && (
        <div className="modal-bg" onClick={() => setPreview(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <h3>{preview.title}</h3>
              <button type="button" className="icon-btn" onClick={() => setPreview(null)}>
                ✕
              </button>
            </div>
            <img
              src={preview.image}
              alt={preview.title}
              style={{ width: '100%', maxHeight: '70vh', objectFit: 'contain', borderRadius: '12px' }}
            />
          </div>
        </div>
      )}
    </>
  );
}
