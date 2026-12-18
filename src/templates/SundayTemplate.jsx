'use client';

import { useState, useEffect, useRef } from 'react';

const SUNDAY_CSS = `
:root, [data-p="synth"] {
  --bg: #0a0014; --bg2: #12002b; --sky: #2a0a4d; --sky2: #6a1170;
  --c1: #ff2bd6; --c2: #00f0ff; --c3: #ffe600;
  --sun1: #ffe600; --sun2: #ff7a2b; --sun3: #ff2bd6;
  --text: #f3e9ff; --mute: #a58cc9;
}
[data-p="mint"] {
  --bg: #00120d; --bg2: #00221a; --sky: #003d2e; --sky2: #00765a;
  --c1: #39ff9c; --c2: #00c8ff; --c3: #eaff5a;
  --sun1: #eaff5a; --sun2: #39ff9c; --sun3: #00c8ff;
  --text: #e6fff4; --mute: #7fc4aa;
}
[data-p="sunset"] {
  --bg: #14040a; --bg2: #240912; --sky: #4d0f2a; --sky2: #b3263a;
  --c1: #ff5e3a; --c2: #ffb800; --c3: #ff2bd6;
  --sun1: #fff2a8; --sun2: #ff9a3a; --sun3: #ff3a5e;
  --text: #fff0e8; --mute: #d69a8c;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body { background: var(--bg); color: var(--text); font-family: 'Rajdhani', system-ui, sans-serif; font-size: 1.12rem; line-height: 1.55; overflow-x: hidden; transition: background .6s; }
a { color: inherit; text-decoration: none; }
button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; }
::selection { background: var(--c1); color: var(--bg); }
.wrap { max-width: 1180px; margin: 0 auto; padding: 0 24px; position: relative; }
.mono { font-family: 'Share Tech Mono', monospace; letter-spacing: .06em; text-transform: uppercase; font-size: .82rem; }
h1, h2, h3 { font-family: 'Orbitron', sans-serif; line-height: 1.1; letter-spacing: .02em; }
.glow-c1 { color: var(--c1); text-shadow: 0 0 12px var(--c1); }
.glow-c2 { color: var(--c2); text-shadow: 0 0 12px var(--c2); }

body.crt::after { content: ""; position: fixed; inset: 0; pointer-events: none; z-index: 400; background: repeating-linear-gradient(0deg, #0000 0 2px, #00000038 2px 3px); animation: flick 6s infinite; }
@keyframes flick { 0%, 96%, 100% { opacity: 1; } 97% { opacity: .75; } 98% { opacity: 1; } 99% { opacity: .85; } }

header { position: fixed; top: 0; left: 0; right: 0; z-index: 100; background: color-mix(in srgb, var(--bg) 70%, transparent); backdrop-filter: blur(12px); border-bottom: 1px solid color-mix(in srgb, var(--c1) 40%, transparent); box-shadow: 0 0 24px -8px var(--c1); }
.nav { display: flex; align-items: center; justify-content: space-between; height: 66px; }
.logo { font-family: 'Orbitron'; font-weight: 900; font-size: 1.3rem; letter-spacing: .08em; }
.logo b { color: var(--c1); text-shadow: 0 0 14px var(--c1); animation: neon 3s infinite; }
@keyframes neon { 0%, 18%, 22%, 60%, 64%, 100% { opacity: 1; } 20%, 62% { opacity: .35; } }
nav ul { display: flex; gap: 30px; list-style: none; }
nav a { font-family: 'Share Tech Mono'; text-transform: uppercase; font-size: .85rem; letter-spacing: .1em; color: var(--mute); position: relative; padding: 6px 0; transition: .25s; }
nav a:hover { color: var(--c2); text-shadow: 0 0 10px var(--c2); }
nav a::before { content: "> "; opacity: 0; color: var(--c1); transition: .2s; }
nav a:hover::before { opacity: 1; }
.burger { display: none; font-family: 'Share Tech Mono'; border: 1px solid var(--c2); color: var(--c2); padding: 6px 14px; border-radius: 4px; }

.btn { display: inline-flex; align-items: center; gap: 12px; padding: 14px 28px; font-family: 'Orbitron'; font-weight: 700; font-size: .82rem; letter-spacing: .14em; text-transform: uppercase; border: 2px solid var(--c); color: var(--c); background: color-mix(in srgb, var(--c) 8%, transparent); clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px); transition: .25s; position: relative; box-shadow: 0 0 18px -4px var(--c) inset; }
.btn.p { --c: var(--c1); } .btn.s { --c: var(--c2); }
.btn:hover { background: var(--c); color: var(--bg); box-shadow: 0 0 34px var(--c); }

.hero { position: relative; min-height: 100vh; display: grid; place-items: center; overflow: hidden; padding: 120px 0 40vh; background: linear-gradient(180deg, var(--bg) 0%, var(--sky) 50%, var(--sky2) 72%, var(--c1) 100%); }
.stars { position: absolute; inset: 0 0 40% 0; z-index: 0; }
.stars i { position: absolute; border-radius: 50%; background: #fff; animation: tw 3s infinite alternate; }
@keyframes tw { from { opacity: .15; } to { opacity: 1; } }
.sun { position: absolute; left: 50%; bottom: calc(42% - 130px); width: min(52vw, 520px); aspect-ratio: 1; transform: translateX(-50%); border-radius: 50%; z-index: 1; background: linear-gradient(180deg, var(--sun1) 0%, var(--sun2) 52%, var(--sun3) 100%); -webkit-mask-image: linear-gradient(#000,#000), repeating-linear-gradient(180deg,#000 0 12px, transparent 12px 18px); -webkit-mask-size: 100% 50%, 100% 50%; -webkit-mask-position: top, bottom; -webkit-mask-repeat: no-repeat; mask-image: linear-gradient(#000,#000), repeating-linear-gradient(180deg,#000 0 12px, transparent 12px 18px); mask-size: 100% 50%, 100% 50%; mask-position: top, bottom; mask-repeat: no-repeat; filter: drop-shadow(0 0 60px color-mix(in srgb, var(--sun3) 70%, transparent)); animation: bob 8s ease-in-out infinite; }
@keyframes bob { 50% { transform: translateX(-50%) translateY(-14px); } }
.mtn { position: absolute; left: 0; bottom: 42%; width: 100%; height: clamp(90px, 16vw, 190px); z-index: 2; }
.mtn polygon { fill: var(--bg2); stroke: var(--c2); stroke-width: 2; filter: drop-shadow(0 0 6px var(--c2)); }
.floor { position: absolute; left: -50%; right: -50%; bottom: 0; height: 42%; z-index: 3; perspective: 380px; overflow: hidden; background: var(--bg2); border-top: 2px solid var(--c2); box-shadow: 0 -4px 30px -2px var(--c2); }
.floor i { position: absolute; left: 0; right: 0; top: 0; height: 260%; transform: rotateX(64deg); transform-origin: 50% 0; background-image: linear-gradient(var(--c1) 2px, transparent 2px), linear-gradient(90deg, var(--c1) 2px, transparent 2px); background-size: 80px 80px; -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 30%); mask-image: linear-gradient(180deg, transparent 0%, #000 30%); filter: drop-shadow(0 0 4px var(--c1)); animation: grid 1.4s linear infinite; }
@keyframes grid { to { background-position: 0 80px; } }
.hero-c { position: relative; z-index: 5; text-align: center; padding: 0 20px; }
.pill { display: inline-flex; align-items: center; gap: 10px; border: 1px solid var(--c2); color: var(--c2); padding: 6px 16px; border-radius: 999px; background: color-mix(in srgb, var(--bg) 60%, transparent); backdrop-filter: blur(6px); }
.pill i { width: 8px; height: 8px; border-radius: 50%; background: var(--c2); box-shadow: 0 0 10px var(--c2); animation: blink 1.2s infinite; }
@keyframes blink { 50% { opacity: .2; } }
.chrome { font-weight: 900; font-size: clamp(2.5rem, 9.4vw, 8.4rem); line-height: .95; margin: 22px 0 14px; letter-spacing: .02em; position: relative; background: linear-gradient(180deg, #fff 0%, #ffe9fb 42%, var(--c1) 50%, #3a0a5e 52%, var(--c2) 100%); -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent; filter: drop-shadow(0 0 22px color-mix(in srgb, var(--c1) 60%, transparent)); animation: in 1.2s both; }
@keyframes in { from { opacity: 0; letter-spacing: .3em; filter: blur(14px); } }
.glitch::before, .glitch::after { content: attr(data-text); position: absolute; inset: 0; -webkit-text-fill-color: currentColor; background: none; }
.glitch::before { color: var(--c2); transform: translate(3px, 0); clip-path: inset(0 0 60% 0); animation: g1 3.4s infinite steps(1); }
.glitch::after { color: var(--c1); transform: translate(-3px, 0); clip-path: inset(60% 0 0 0); animation: g2 2.7s infinite steps(1); }
@keyframes g1 { 0%, 90%, 100% { clip-path: inset(0 0 100% 0); } 92% { clip-path: inset(10% 0 55% 0); transform: translate(5px,0); } 95% { clip-path: inset(40% 0 30% 0); transform: translate(-4px,0); } }
@keyframes g2 { 0%, 86%, 100% { clip-path: inset(100% 0 0 0); } 88% { clip-path: inset(62% 0 8% 0); transform: translate(-6px,0); } 93% { clip-path: inset(80% 0 2% 0); transform: translate(4px,0); } }
.role { font-family: 'Orbitron'; font-weight: 500; font-size: clamp(1rem, 2.4vw, 1.6rem); letter-spacing: .12em; text-transform: uppercase; color: var(--c3); text-shadow: 0 0 14px var(--c3); min-height: 1.6em; }
.caret { display: inline-block; width: .6em; height: 1em; background: var(--c3); vertical-align: -.12em; margin-left: 4px; box-shadow: 0 0 10px var(--c3); animation: blink 1s steps(2) infinite; }
.lead { max-width: 600px; margin: 16px auto 28px; color: var(--text); opacity: .9; font-weight: 500; text-shadow: 0 2px 12px var(--bg); }
.cta { display: flex; gap: 18px; justify-content: center; flex-wrap: wrap; }
.hint { position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%); z-index: 6; color: var(--c2); animation: hop 1.6s infinite; }
@keyframes hop { 50% { transform: translate(-50%, 8px); } }

.ticker { background: var(--c1); color: var(--bg); overflow: hidden; padding: 10px 0; font-family: 'Orbitron'; font-weight: 700; font-size: .85rem; letter-spacing: .2em; box-shadow: 0 0 30px var(--c1); position: relative; z-index: 6; }
.ticker .tr { display: flex; gap: 40px; width: max-content; animation: mq 26s linear infinite; }
.ticker span { white-space: nowrap; display: flex; gap: 40px; }
.ticker span::after { content: "◆"; }
@keyframes mq { to { transform: translateX(-50%); } }

section { padding: 110px 0; position: relative; }
.bgfx { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.bgfx::before { content: ""; position: absolute; inset: 0; background-image: linear-gradient(color-mix(in srgb, var(--c2) 8%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--c2) 8%, transparent) 1px, transparent 1px); background-size: 60px 60px; -webkit-mask-image: radial-gradient(ellipse at 50% 30%, #000, transparent 70%); mask-image: radial-gradient(ellipse at 50% 30%, #000, transparent 70%); }
.bgfx i { position: absolute; width: 520px; height: 520px; border-radius: 50%; filter: blur(130px); opacity: .28; }
.shead { margin-bottom: 54px; }
.shead .mono { color: var(--c2); display: block; margin-bottom: 10px; }
.shead h2 { font-size: clamp(1.8rem, 4.6vw, 3.4rem); font-weight: 900; }
.shead h2 span { background: linear-gradient(90deg, var(--c1), var(--c2)); -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent; }
.neon { border: 1px solid color-mix(in srgb, var(--c1) 55%, transparent); background: linear-gradient(160deg, color-mix(in srgb, var(--c1) 8%, var(--bg2)), var(--bg2)); box-shadow: 0 0 26px -10px var(--c1), inset 0 0 30px -20px var(--c1); position: relative; transition: .3s; }
.neon::before, .neon::after { content: ""; position: absolute; width: 16px; height: 16px; border: 2px solid var(--c2); filter: drop-shadow(0 0 5px var(--c2)); }
.neon::before { top: -2px; left: -2px; border-right: 0; border-bottom: 0; }
.neon::after { bottom: -2px; right: -2px; border-left: 0; border-top: 0; }

.about { display: grid; grid-template-columns: .85fr 1.15fr; gap: 46px; align-items: center; }
.card-p { padding: 20px; }
.avatar { aspect-ratio: 4/5; position: relative; overflow: hidden; background: linear-gradient(180deg, var(--sky), var(--sky2) 70%, var(--c1)); }
.avatar::before { content: ""; position: absolute; left: 50%; top: 14%; width: 62%; aspect-ratio: 1; border-radius: 50%; transform: translateX(-50%); background: linear-gradient(180deg, var(--sun1), var(--sun2) 55%, var(--sun3)); -webkit-mask-image: repeating-linear-gradient(180deg, #000 0 10px, transparent 10px 14px); mask-image: repeating-linear-gradient(180deg, #000 0 10px, transparent 10px 14px); opacity: .9; }
.avatar img { position: relative; z-index: 1; width: 100%; height: 100%; object-fit: cover; object-position: center top; display: block; opacity: .92; }
.avatar svg { position: absolute; bottom: 0; left: 50%; width: 90%; transform: translateX(-50%); filter: drop-shadow(0 0 10px var(--c2)); }
.avatar .tag { position: absolute; left: 10px; top: 10px; color: var(--c2); background: color-mix(in srgb, var(--bg) 70%, transparent); padding: 2px 10px; border: 1px solid var(--c2); z-index: 2; }
.card-p h3 { font-size: 1.3rem; margin-top: 16px; display: flex; justify-content: space-between; align-items: center; }
.card-p h3 small { font-family: 'Share Tech Mono'; font-size: .75rem; color: var(--c3); font-weight: 400; }
.kv { margin-top: 10px; display: grid; gap: 4px; }
.kv div { display: flex; justify-content: space-between; gap: 10px; border-bottom: 1px dashed color-mix(in srgb, var(--mute) 40%, transparent); padding: 4px 0; font-size: 1rem; }
.kv span:first-child { color: var(--mute); font-family: 'Share Tech Mono'; text-transform: uppercase; font-size: .78rem; padding-top: 3px; }
.kv span:last-child { text-align: right; font-weight: 600; }
.about p { color: #fff; opacity: .88; margin-bottom: 16px; font-weight: 500; font-size: 1.15rem; }
.about p b { color: var(--c2); font-weight: 600; }
.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 26px; }
.stat { padding: 20px; text-align: center; }
.stat strong { display: block; font-family: 'Orbitron'; font-weight: 900; font-size: 2.4rem; color: var(--c3); text-shadow: 0 0 18px var(--c3); line-height: 1; }
.stat span { font-family: 'Share Tech Mono'; font-size: .74rem; text-transform: uppercase; color: var(--mute); letter-spacing: .08em; }
.stat:hover { transform: translateY(-6px); box-shadow: 0 0 40px -4px var(--c1); }

.abil { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
.ab { padding: 30px; transform-style: preserve-3d; transition: transform .2s ease-out, box-shadow .3s; }
.ab:hover { box-shadow: 0 0 46px -6px var(--c1), inset 0 0 40px -16px var(--c1); }
.ab .n { font-family: 'Share Tech Mono'; color: var(--c2); font-size: .78rem; }
.ab svg { width: 50px; height: 50px; margin: 22px 0 18px; stroke: var(--c1); fill: none; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; filter: drop-shadow(0 0 7px var(--c1)); transition: .4s; }
.ab:hover svg { transform: scale(1.15) rotate(-6deg); stroke: var(--c2); filter: drop-shadow(0 0 9px var(--c2)); }
.ab h3 { font-size: 1.15rem; margin-bottom: 8px; }
.ab p { color: var(--mute); font-weight: 500; }

.lvl { display: grid; grid-template-columns: 1.15fr 1fr; gap: 46px; align-items: center; margin-bottom: 84px; }
.lvl:nth-child(even) { grid-template-columns: 1fr 1.15fr; }
.lvl:nth-child(even) .stage { order: 2; }
.stage { perspective: 1000px; }
.art { position: relative; aspect-ratio: 16/11; overflow: hidden; transform-style: preserve-3d; transition: transform .15s ease-out; background: linear-gradient(160deg, var(--g1), var(--g2)); border: 2px solid var(--c2); box-shadow: 0 0 40px -8px var(--c2), inset 0 0 60px -20px #000; }
.art::before { content: ""; position: absolute; left: -30%; right: -30%; bottom: 0; height: 46%; background-image: linear-gradient(var(--c1) 1.5px, transparent 1.5px), linear-gradient(90deg, var(--c1) 1.5px, transparent 1.5px); background-size: 44px 44px; transform: perspective(200px) rotateX(58deg); transform-origin: bottom; opacity: .6; animation: grid2 1.6s linear infinite; }
@keyframes grid2 { to { background-position: 0 44px; } }
.mock { position: absolute; left: 10%; right: 10%; top: 14%; bottom: 12%; border: 2px solid var(--c3); background: color-mix(in srgb, var(--bg) 78%, transparent); backdrop-filter: blur(4px); box-shadow: 0 0 24px -4px var(--c3), inset 0 0 20px -10px var(--c3); padding: 14px; transform: translateZ(40px); display: flex; flex-direction: column; }
.mock .d { display: flex; gap: 6px; margin-bottom: 10px; flex-shrink: 0; }
.mock .d i { width: 8px; height: 8px; border-radius: 50%; background: var(--c3); box-shadow: 0 0 6px var(--c3); }
.mock img { width: 100%; flex: 1; object-fit: cover; object-position: top center; border: 1px solid var(--c2); }
.info .lv { font-family: 'Orbitron'; font-weight: 900; font-size: .9rem; color: var(--c3); text-shadow: 0 0 12px var(--c3); letter-spacing: .2em; }
.info h3 { font-size: clamp(1.7rem, 3.4vw, 2.6rem); margin: 12px 0 14px; font-weight: 900; }
.info p { color: var(--mute); font-weight: 500; margin-bottom: 18px; }
.tags { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 24px; }
.tags span { font-family: 'Share Tech Mono'; font-size: .75rem; text-transform: uppercase; border: 1px solid var(--c2); color: var(--c2); padding: 3px 12px; background: color-mix(in srgb, var(--c2) 8%, transparent); }

.loop { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; position: relative; padding-top: 30px; }
.loop::before { content: ""; position: absolute; top: 57px; left: 6%; right: 6%; height: 3px; background: repeating-linear-gradient(90deg, var(--c2) 0 14px, transparent 14px 24px); filter: drop-shadow(0 0 6px var(--c2)); opacity: .7; }
.loop::after { content: ""; position: absolute; top: 50px; left: 6%; width: 16px; height: 16px; border-radius: 50%; background: var(--c3); box-shadow: 0 0 20px var(--c3); animation: run 5s linear infinite; }
@keyframes run { to { left: 94%; } }
.st { text-align: center; position: relative; }
.st .node { width: 56px; height: 56px; margin: 0 auto 20px; display: grid; place-items: center; border-radius: 50%; border: 2px solid var(--c1); background: var(--bg); font-family: 'Orbitron'; font-weight: 900; color: var(--c1); text-shadow: 0 0 10px var(--c1); box-shadow: 0 0 22px -2px var(--c1); transition: .3s; position: relative; z-index: 2; }
.st:hover .node { background: var(--c1); color: var(--bg); transform: scale(1.15); }
.st h3 { font-size: 1.1rem; margin-bottom: 8px; }
.st p { color: var(--mute); font-weight: 500; font-size: 1rem; padding: 0 6px; }

.contact { padding: 110px 0 0; overflow: hidden; background: linear-gradient(180deg, var(--bg), var(--sky) 70%, var(--sky2)); }
.coin { font-family: 'Orbitron'; font-weight: 900; font-size: clamp(2rem, 7vw, 5.6rem); text-align: center; line-height: 1; }
.coin span { display: block; color: var(--c3); text-shadow: 0 0 24px var(--c3); animation: blink 1.4s steps(2) infinite; font-size: .38em; letter-spacing: .3em; margin-bottom: 18px; }
.coin em { font-style: normal; background: linear-gradient(180deg, #fff, var(--c1) 55%, var(--c2)); -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent; filter: drop-shadow(0 0 20px var(--c1)); }
.cp { text-align: center; max-width: 540px; margin: 22px auto 28px; font-weight: 500; }
.mail { display: block; text-align: center; font-family: 'Orbitron'; font-weight: 700; font-size: clamp(1.1rem, 3.6vw, 2rem); color: var(--c2); text-shadow: 0 0 16px var(--c2); margin-bottom: 30px; word-break: break-all; transition: .3s; }
.mail:hover { color: var(--c3); text-shadow: 0 0 24px var(--c3); letter-spacing: .06em; }
.soc { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; position: relative; z-index: 6; }
.cfloor { position: relative; height: 240px; margin-top: 70px; overflow: hidden; }
.cfloor .floor { height: 100%; left: -50%; right: -50%; }
.cfloor .sun { width: 300px; bottom: calc(100% - 110px); }
footer { background: var(--bg2); padding: 22px 0; color: var(--mute); font-size: .95rem; position: relative; z-index: 6; border-top: 1px solid var(--c2); }
.foot { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; }

.tools { position: fixed; right: 16px; bottom: 16px; z-index: 150; display: flex; gap: 10px; }
.tools button { font-family: 'Share Tech Mono'; text-transform: uppercase; font-size: .75rem; letter-spacing: .08em; padding: 9px 14px; border: 1px solid var(--c2); color: var(--c2); background: color-mix(in srgb, var(--bg) 85%, transparent); backdrop-filter: blur(8px); box-shadow: 0 0 16px -4px var(--c2); transition: .2s; }
.tools button:hover { background: var(--c2); color: var(--bg); }
.tools button.on { border-color: var(--c3); color: var(--c3); }

.rv { opacity: 0; transform: translateY(40px); filter: blur(8px); transition: opacity .9s, transform .9s cubic-bezier(.2,.8,.2,1), filter .9s; }
.rv.in { opacity: 1; transform: none; filter: none; }

@media (max-width: 940px) {
  nav { position: absolute; top: 66px; left: 0; right: 0; background: var(--bg); border-bottom: 1px solid var(--c1); display: none; padding: 10px 24px; }
  nav.open { display: block; } nav ul { flex-direction: column; gap: 0; } nav li a { display: block; padding: 14px 0; border-bottom: 1px solid color-mix(in srgb, var(--c1) 25%, transparent); }
  .burger { display: block; }
  .about, .lvl, .lvl:nth-child(even) { grid-template-columns: 1fr; }
  .lvl:nth-child(even) .stage { order: 0; }
  .abil { grid-template-columns: 1fr 1fr; }
  .loop { grid-template-columns: 1fr 1fr; row-gap: 34px; } .loop::before, .loop::after { display: none; }
  .card-p { max-width: 380px; }
}
@media (max-width: 560px) { .abil { grid-template-columns: 1fr; } .stats { grid-template-columns: 1fr 1fr 1fr; gap: 8px; } .stat { padding: 14px 6px; } .stat strong { font-size: 1.7rem; } .loop { grid-template-columns: 1fr; } .tools { right: 8px; bottom: 8px; } .hero { padding-bottom: 46vh; } }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } .rv { opacity: 1; transform: none; filter: none; } }
`;

const PALETTES = ['synth', 'mint', 'sunset'];
const ROLES = ['Senior UI Developer', 'UI/UX Designer', 'ReactJS · AngularJS', 'Ionic · WordPress'];
const LEVEL_GRADS = [
  { g1: '#2a0a4d', g2: '#ff2bd6' },
  { g1: '#04223d', g2: '#00b4d8' },
  { g1: '#3d1204', g2: '#ffb800' },
];

const STARS = Array.from({ length: 70 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  size: `${1 + (i % 3)}px`,
  delay: `${-((i * 0.4) % 3)}s`,
  dur: `${1.5 + (i % 4) * 0.7}s`,
}));

export default function SundayTemplate({ data }) {
  const [palIdx, setPalIdx] = useState(0);
  const [crtOn, setCrtOn] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [typedRole, setTypedRole] = useState('');
  const [photoError, setPhotoError] = useState(false);

  const sunRef = useRef(null);

  const hero = data.hero || {};
  const projects = data.projects || [];
  const featured = projects.slice(0, 3);
  const contact = data.contact || {};
  const email = contact.email || 'saibansal87@gmail.com';
  const yearsExp = hero.yearsExperience || '10+';
  const numericYears = parseInt(String(yearsExp).replace(/\D/g, ''), 10) || 10;

  useEffect(() => {
    try {
      const saved = localStorage.getItem('pal-sunday');
      const idx = saved && PALETTES.includes(saved) ? PALETTES.indexOf(saved) : 0;
      setPalIdx(idx);
      document.documentElement.dataset.p = PALETTES[idx];
    } catch {
      document.documentElement.dataset.p = 'synth';
    }
    return () => {
      delete document.documentElement.dataset.p;
      document.body.classList.remove('crt');
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('crt', crtOn);
  }, [crtOn]);

  const cyclePalette = () => {
    const next = (palIdx + 1) % PALETTES.length;
    setPalIdx(next);
    document.documentElement.dataset.p = PALETTES[next];
    try {
      localStorage.setItem('pal-sunday', PALETTES[next]);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover)').matches;

    // Typed roles
    let ri = 0;
    let ci = 0;
    let del = false;
    let roleTimer = null;
    if (reduce) {
      setTypedRole(ROLES[0]);
    } else {
      const type = () => {
        const w = ROLES[ri];
        setTypedRole(w.slice(0, ci));
        if (!del && ci < w.length) {
          ci += 1;
          roleTimer = window.setTimeout(type, 70);
        } else if (!del) {
          del = true;
          roleTimer = window.setTimeout(type, 1400);
        } else if (ci > 0) {
          ci -= 1;
          roleTimer = window.setTimeout(type, 35);
        } else {
          del = false;
          ri = (ri + 1) % ROLES.length;
          roleTimer = window.setTimeout(type, 300);
        }
      };
      type();
    }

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
      { threshold: 0.14 }
    );
    document.querySelectorAll('.rv').forEach((el, i) => {
      el.style.transitionDelay = `${(i % 3) * 100}ms`;
      io.observe(el);
    });

    // 3D tilts & sun parallax
    if (fine && !reduce) {
      document.querySelectorAll('.tilt').forEach((c) => {
        const mv = (e) => {
          const r = c.getBoundingClientRect();
          c.style.transform = `perspective(800px) rotateX(${((e.clientY - r.top) / r.height - 0.5) * -9}deg) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 9}deg) translateY(-4px)`;
        };
        const lv = () => { c.style.transform = ''; };
        c.addEventListener('mousemove', mv);
        c.addEventListener('mouseleave', lv);
        cleanups.push(() => {
          c.removeEventListener('mousemove', mv);
          c.removeEventListener('mouseleave', lv);
        });
      });

      document.querySelectorAll('.tilt3d').forEach((c) => {
        const mv = (e) => {
          const r = c.getBoundingClientRect();
          c.style.transform = `rotateX(${((e.clientY - r.top) / r.height - 0.5) * -12}deg) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 14}deg)`;
        };
        const lv = () => { c.style.transform = ''; };
        c.addEventListener('mousemove', mv);
        c.addEventListener('mouseleave', lv);
        cleanups.push(() => {
          c.removeEventListener('mousemove', mv);
          c.removeEventListener('mouseleave', lv);
        });
      });

      const onSun = (e) => {
        if (!sunRef.current) return;
        const x = e.clientX / window.innerWidth - 0.5;
        sunRef.current.style.translate = `${x * -28}px 0`;
      };
      window.addEventListener('mousemove', onSun, { passive: true });
      cleanups.push(() => window.removeEventListener('mousemove', onSun));
    }

    return () => {
      if (roleTimer) window.clearTimeout(roleTimer);
      io.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, [data]);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: SUNDAY_CSS }} />

      <header>
        <div className="wrap nav">
          <a href="#top" className="logo">
            V<b>B</b>_
          </a>
          <nav className={menuOpen ? 'open' : ''} aria-label="Main">
            <ul>
              <li><a href="#about" onClick={() => setMenuOpen(false)}>Player</a></li>
              <li><a href="#abilities" onClick={() => setMenuOpen(false)}>Abilities</a></li>
              <li><a href="#missions" onClick={() => setMenuOpen(false)}>Missions</a></li>
              <li><a href="#loop" onClick={() => setMenuOpen(false)}>Loop</a></li>
              <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
            </ul>
          </nav>
          <button
            type="button"
            className="burger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Menu"
          >
            MENU
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero" style={{ paddingBlock: '120px 40vh' }}>
          <div className="stars">
            {STARS.map((s, i) => (
              <i
                key={i}
                style={{
                  left: s.left,
                  top: s.top,
                  width: s.size,
                  height: s.size,
                  animationDelay: s.delay,
                  animationDuration: s.dur,
                }}
              />
            ))}
          </div>
          <div className="sun" ref={sunRef}></div>
          <svg className="mtn" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">
            <polygon points="0,200 0,120 120,70 220,130 340,40 480,140 600,90 760,150 900,60 1040,130 1180,80 1300,140 1440,100 1440,200" />
          </svg>
          <div className="floor">
            <i></i>
          </div>

          <div className="hero-c">
            <span className="pill mono">
              <i></i>Available for new projects
            </span>
            <h1 className="chrome glitch" data-text="VISHAL BANSAL">
              VISHAL BANSAL
            </h1>
            <p className="role">
              <span>{typedRole}</span>
              <b className="caret"></b>
            </p>
            <p className="lead">
              {hero.description ||
                '10+ years of crafting fast, accessible interfaces with React, Angular, Ionic and WordPress.'}
            </p>
            <div className="cta">
              <a href="#missions" className="btn p">
                ▶ Start game
              </a>
              <a
                href={hero.resumeUrl || '/Vishal_Bansal_Resume.pdf'}
                download="Vishal_Bansal_Resume.pdf"
                className="btn s"
              >
                Resume ↓
              </a>
              <a href="#contact" className="btn s">
                Insert coin
              </a>
            </div>
          </div>
          <div className="hint mono">scroll ↓</div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="tr">
            {['REACTJS', 'ANGULARJS', 'IONIC', 'WORDPRESS', 'UI/UX DESIGN', 'FRONT-END', 'RESPONSIVE'].map((t) => (
              <span key={`a-${t}`}>{t}</span>
            ))}
            {['REACTJS', 'ANGULARJS', 'IONIC', 'WORDPRESS', 'UI/UX DESIGN', 'FRONT-END', 'RESPONSIVE'].map((t) => (
              <span key={`b-${t}`}>{t}</span>
            ))}
          </div>
        </div>

        <section id="about">
          <div className="bgfx">
            <i style={{ background: 'var(--c1)', right: '-160px', top: 0 }}></i>
          </div>
          <div className="wrap">
            <div className="shead rv">
              <span className="mono">// 01 — player_one</span>
              <h2>
                Meet <span>the developer</span>
              </h2>
            </div>
            <div className="about">
              <div className="neon card-p rv">
                <div className="avatar">
                  <span className="tag mono">p1.png</span>
                  {hero.profileImage && !photoError ? (
                    <img
                      src={hero.profileImage}
                      alt="Vishal Bansal"
                      onError={() => setPhotoError(true)}
                    />
                  ) : (
                    <svg viewBox="0 0 300 330" aria-hidden="true">
                      <circle cx="150" cy="122" r="62" fill="#0a0014" stroke="#00f0ff" strokeWidth="4" />
                      <path d="M84 116c2-56 40-76 78-70 40 6 60 38 56 74-12-26-36-38-68-36-26 2-48 12-66 32z" fill="#ff2bd6" />
                      <path d="M22 330c4-88 52-130 128-130s124 42 128 130z" fill="#0a0014" stroke="#ff2bd6" strokeWidth="4" />
                      <path d="M118 206l32 42 32-42" fill="#0a0014" stroke="#00f0ff" strokeWidth="4" strokeLinejoin="round" />
                      <rect x="108" y="114" width="84" height="26" rx="6" fill="#00f0ff" opacity=".85" />
                    </svg>
                  )}
                </div>
                <h3>
                  VISHAL BANSAL <small>LVL {yearsExp}</small>
                </h3>
                <div className="kv">
                  <div><span>Class</span><span>Senior UI/UX Developer</span></div>
                  <div><span>XP</span><span>{yearsExp} years</span></div>
                  <div><span>Weapons</span><span>React · Angular · Ionic · WP</span></div>
                  <div><span>Status</span><span className="glow-c2">Available</span></div>
                </div>
              </div>
              <div className="rv">
                <p>
                  I&apos;m a <b>Senior UI &amp; UI/UX Developer</b> who lives where design meets
                  code. Over a decade, I&apos;ve built interfaces that look sharp, feel effortless
                  and scale cleanly.
                </p>
                <p>
                  {hero.professionalSummary ||
                    'From ReactJS and AngularJS web apps to Ionic mobile experiences and bespoke WordPress sites, I sweat the details — spacing, motion, accessibility and performance.'}
                </p>
                <div className="stats">
                  <div className="neon stat">
                    <strong data-count={numericYears} data-suf="+">0</strong>
                    <span>Years XP</span>
                  </div>
                  <div className="neon stat">
                    <strong>{projects.length}+</strong>
                    <span>Missions</span>
                  </div>
                  <div className="neon stat">
                    <strong>100%</strong>
                    <span>Responsive</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="abilities" style={{ background: 'var(--bg2)' }}>
          <div className="bgfx">
            <i style={{ background: 'var(--c2)', left: '-180px', bottom: '-100px' }}></i>
          </div>
          <div className="wrap">
            <div className="shead rv">
              <span className="mono">// 02 — abilities</span>
              <h2>
                Skills <span>unlocked</span>
              </h2>
            </div>
            <div className="abil">
              <article className="neon ab tilt rv"><span className="n">ABILITY_01</span><svg viewBox="0 0 24 24"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></svg><h3>Front-End Development</h3><p>Pixel-perfect, semantic and performant interfaces with React, Angular and modern CSS.</p></article>
              <article className="neon ab tilt rv"><span className="n">ABILITY_02</span><svg viewBox="0 0 24 24"><path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.5 7.1 18.2l.9-5.5-4-3.9 5.5-.8z" /></svg><h3>UI/UX Design</h3><p>Flows, wireframes and high-fidelity UI balancing business goals with user needs.</p></article>
              <article className="neon ab tilt rv"><span className="n">ABILITY_03</span><svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2.5" /><path d="M11 18h2" /></svg><h3>Mobile &amp; Hybrid Apps</h3><p>Cross-platform Ionic apps that feel native, from a single codebase.</p></article>
              <article className="neon ab tilt rv"><span className="n">ABILITY_04</span><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg><h3>WordPress</h3><p>Custom themes and plugins that are fast and easy to manage.</p></article>
              <article className="neon ab tilt rv"><span className="n">ABILITY_05</span><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></svg><h3>Responsive &amp; Accessible</h3><p>Layouts that adapt to every screen and follow accessibility best practices.</p></article>
              <article className="neon ab tilt rv"><span className="n">ABILITY_06</span><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg><h3>Design Systems</h3><p>Reusable component libraries that keep large products consistent.</p></article>
            </div>
          </div>
        </section>

        <section id="missions">
          <div className="bgfx">
            <i style={{ background: 'var(--c1)', left: '30%', top: '20%' }}></i>
          </div>
          <div className="wrap">
            <div className="shead rv">
              <span className="mono">// 03 — missions · {projects.length} cleared</span>
              <h2>
                Select <span>your level</span>
              </h2>
            </div>

            {featured.map((p, idx) => {
              const g = LEVEL_GRADS[idx % LEVEL_GRADS.length];
              return (
                <article
                  key={p.id}
                  className="lvl"
                  style={idx === featured.length - 1 ? { marginBottom: 0 } : undefined}
                >
                  <div className="stage rv">
                    <div
                      className="art tilt3d"
                      style={{ '--g1': g.g1, '--g2': g.g2 }}
                    >
                      <div className="mock">
                        <div className="d">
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
                  <div className="info rv">
                    <span className="lv">LEVEL {String(idx + 1).padStart(2, '0')}</span>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    <div className="tags">
                      {(p.tags || []).slice(0, 4).map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn p"
                      >
                        ▶ Play level
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="loop" style={{ background: 'var(--bg2)' }}>
          <div className="wrap">
            <div className="shead rv">
              <span className="mono">// 04 — game_loop</span>
              <h2>
                How we&apos;ll <span>win together</span>
              </h2>
            </div>
            <div className="loop rv">
              <div className="st"><div className="node">01</div><h3>DISCOVER</h3><p>Goals, users and constraints — before a single pixel.</p></div>
              <div className="st"><div className="node">02</div><h3>DESIGN</h3><p>Wireframes and UI concepts, refined with your feedback.</p></div>
              <div className="st"><div className="node">03</div><h3>DEVELOP</h3><p>Clean, tested, responsive code built to scale.</p></div>
              <div className="st"><div className="node">04</div><h3>DELIVER</h3><p>Launch, handoff and support so it keeps improving.</p></div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <div className="coin rv">
              <span>— INSERT COIN —</span>
              <em>
                LET&apos;S BUILD
                <br />
                SOMETHING EPIC
              </em>
            </div>
            <p className="cp rv">
              Open to freelance, contract and full-time opportunities. Tell me about your idea and
              I&apos;ll get back to you.
            </p>
            <a className="mail rv" href={`mailto:${email}`}>
              {email}
            </a>
            <div className="soc rv">
              {contact.whatsappUrl && (
                <a href={contact.whatsappUrl} target="_blank" rel="noreferrer" className="btn s">
                  WhatsApp
                </a>
              )}
              {Object.entries(hero.socials || {}).map(([k, u], i) =>
                u && k !== 'whatsapp' ? (
                  <a
                    key={k}
                    href={u}
                    target="_blank"
                    rel="noreferrer"
                    className={`btn ${i % 2 === 0 ? 'p' : 's'}`}
                  >
                    {k}
                  </a>
                ) : null
              )}
            </div>
          </div>
          <div className="cfloor">
            <div className="sun"></div>
            <div className="floor">
              <i></i>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot">
          <span>© {new Date().getFullYear()} Vishal Bansal</span>
          <span className="mono">Senior UI &amp; UI/UX Developer · Game over? Never.</span>
        </div>
      </footer>

      <div className="tools">
        <button type="button" onClick={cyclePalette} title="Change palette">
          ◐ Palette: {PALETTES[palIdx]}
        </button>
        <button
          type="button"
          className={crtOn ? 'on' : ''}
          onClick={() => setCrtOn((v) => !v)}
          title="Toggle scanlines"
        >
          {crtOn ? 'CRT on' : 'CRT off'}
        </button>
      </div>
    </>
  );
}
