export const FRIDAY_CSS = `
:root {
  --paper: #fff6e5;
  --ink: #14110f;
  --yellow: #ffd23f;
  --blue: #4d7cff;
  --pink: #ff6b9d;
  --green: #2ee6a6;
  --orange: #ff8a3d;
  --lilac: #b79cff;
  --bw: 2.5px;
  --sh: 6px 6px 0 var(--ink);
  --r: 26px;
  --maxw: 1200px;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  background: var(--paper);
  color: var(--ink);
  font-family: 'DM Sans', system-ui, sans-serif;
  line-height: 1.6;
  overflow-x: hidden;
  overflow-x: clip;
  background-image: radial-gradient(#14110f18 1.2px, transparent 1.2px);
  background-size: 26px 26px;
}

a {
  color: inherit;
  text-decoration: none;
}

.wrap {
  max-width: var(--maxw);
  margin: 0 auto;
  padding: 0 22px;
}

h1, h2, h3, h4 {
  font-family: 'Bricolage Grotesque', sans-serif;
  line-height: 1;
  letter-spacing: -0.035em;
  font-weight: 800;
}

.mono {
  font-family: 'Space Mono', monospace;
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-weight: 700;
}

.box {
  border: var(--bw) solid var(--ink);
  border-radius: var(--r);
  box-shadow: var(--sh);
  position: relative;
  overflow: hidden;
}

.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  height: 4px;
  width: 0;
  background: linear-gradient(90deg, var(--pink), var(--yellow), var(--blue), var(--green));
  z-index: 100;
  transition: width 0.08s linear;
}

header {
  position: sticky;
  top: 14px;
  z-index: 50;
  padding: 0 22px;
}

.nav {
  max-width: var(--maxw);
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: #fff;
  border: var(--bw) solid var(--ink);
  border-radius: 999px;
  padding: 8px 8px 8px 20px;
  box-shadow: 4px 4px 0 var(--ink);
}

.logo {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 800;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
}

.logo i {
  width: 14px;
  height: 14px;
  background: var(--pink);
  border: 2px solid var(--ink);
  border-radius: 50%;
  display: inline-block;
  animation: morph 4s ease-in-out infinite;
}

@keyframes morph {
  50% {
    border-radius: 3px;
    transform: rotate(90deg);
    background: var(--yellow);
  }
}

nav ul {
  display: flex;
  list-style: none;
  gap: 4px;
  align-items: center;
}

nav a {
  padding: 9px 15px;
  border-radius: 999px;
  font-weight: 500;
  font-size: 0.92rem;
  transition: 0.2s;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

nav a:hover, nav a.active {
  background: var(--yellow);
}

.nav-actions {
  display: flex;
  gap: 8px;
  align-items: center;
}

.pill {
  background: var(--ink);
  color: #fff !important;
  padding: 11px 22px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.92rem;
  transition: transform 0.2s, background 0.2s;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.pill:hover {
  background: var(--blue);
  transform: rotate(-2deg) scale(1.04);
}

.pill-outline {
  background: var(--paper);
  color: var(--ink) !important;
  border: 2px solid var(--ink);
  padding: 9px 16px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.88rem;
  transition: transform 0.2s, background 0.2s;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.pill-outline:hover {
  background: var(--green);
  transform: translateY(-2px);
}

.menu {
  display: none;
  background: var(--yellow);
  border: var(--bw) solid var(--ink);
  border-radius: 50%;
  width: 42px;
  height: 42px;
  font-size: 1.1rem;
  cursor: pointer;
  place-items: center;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 24px;
  border: var(--bw) solid var(--ink);
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.96rem;
  font-family: inherit;
  background: #fff;
  color: var(--ink);
  box-shadow: 4px 4px 0 var(--ink);
  transition: transform 0.15s, box-shadow 0.15s, background 0.15s;
  cursor: pointer;
}

.btn:hover {
  transform: translate(-2px, -2px);
  box-shadow: 7px 7px 0 var(--ink);
}

.btn:active {
  transform: translate(3px, 3px);
  box-shadow: 1px 1px 0 var(--ink);
}

.btn.dark {
  background: var(--ink);
  color: #fff;
  box-shadow: 4px 4px 0 var(--pink);
}

.btn.dark:hover {
  box-shadow: 7px 7px 0 var(--pink);
}

.btn.sm {
  padding: 10px 18px;
  font-size: 0.86rem;
}

.hero {
  padding: 44px 0 70px;
}

.bento {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-auto-rows: minmax(108px, auto);
  gap: 18px;
}

.bento .box {
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.a {
  grid-column: 1 / 9;
  grid-row: 1 / 4;
  background: var(--yellow);
  padding: 28px 36px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.b {
  grid-column: 9 / 13;
  grid-row: 1 / 5;
  background: var(--blue);
}

.c {
  grid-column: 1 / 4;
  grid-row: 4 / 6;
  background: var(--pink);
  padding: 22px 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.d {
  grid-column: 4 / 9;
  grid-row: 4 / 6;
  background: var(--ink);
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0;
}

.e {
  grid-column: 9 / 13;
  grid-row: 5 / 8;
  background: var(--green);
  display: grid;
  place-items: center;
}

.f {
  grid-column: 1 / 5;
  grid-row: 6 / 8;
  background: var(--orange);
  padding: 24px 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.g {
  grid-column: 5 / 9;
  grid-row: 6 / 8;
  background: #fff;
  padding: 20px 24px;
}

.a h1 {
  font-size: clamp(2.2rem, 4.6vw, 4.25rem);
  margin: 14px 0 14px;
}

.a h1 u {
  text-decoration: none;
  position: relative;
  display: inline-block;
  white-space: nowrap;
  z-index: 1;
}

.a h1 u::after {
  content: '';
  position: absolute;
  left: -2%;
  right: -2%;
  bottom: 2px;
  height: 0.22em;
  background: var(--pink);
  z-index: -1;
  border-radius: 6px;
  transform-origin: left;
  animation: draw 1.2s 0.4s both cubic-bezier(0.2, 0.8, 0.2, 1);
}

@keyframes draw {
  from { transform: scaleX(0); }
}

.a p {
  max-width: 560px;
  font-size: 1.04rem;
  font-weight: 500;
}

.a .cta {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 22px;
}

.tagline {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #fff;
  border: 2px solid var(--ink);
  border-radius: 999px;
  padding: 6px 14px;
  width: fit-content;
}

.tagline i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #10c26e;
  display: inline-block;
  animation: pulse 1.8s infinite;
}

@keyframes pulse {
  0% { box-shadow: 0 0 0 0 #10c26e99; }
  80%, 100% { box-shadow: 0 0 0 9px transparent; }
}

.sticker {
  position: absolute;
  font-size: 2rem;
  animation: wig 3s ease-in-out infinite;
  user-select: none;
}

@keyframes wig {
  0%, 100% { transform: rotate(-8deg); }
  50% { transform: rotate(10deg) translateY(-6px); }
}

.a .sticker {
  right: 34px;
  top: 22px;
  font-size: 3.2rem;
}

.b svg.av {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 92%;
}

.b .blob {
  position: absolute;
  width: 300px;
  height: 300px;
  border-radius: 42% 58% 63% 37% / 45% 40% 60% 55%;
  background: var(--lilac);
  border: var(--bw) solid var(--ink);
  top: 12%;
  left: 50%;
  margin-left: -150px;
  animation: blob 9s ease-in-out infinite;
}

@keyframes blob {
  50% {
    border-radius: 58% 42% 38% 62% / 58% 60% 40% 42%;
    transform: rotate(14deg) scale(1.05);
  }
}

.b .photo-wrap {
  position: absolute;
  inset: 58px 22px 26px;
  border-radius: 22px;
  border: var(--bw) solid var(--ink);
  overflow: hidden;
  background: var(--lilac);
  box-shadow: 4px 4px 0 var(--ink);
  z-index: 2;
}

.b .photo-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
}

.b .cap {
  position: absolute;
  left: 14px;
  top: 14px;
  background: #fff;
  border: 2px solid var(--ink);
  border-radius: 999px;
  padding: 4px 12px;
  z-index: 3;
}

.b .note {
  position: absolute;
  right: 14px;
  bottom: 14px;
  background: var(--yellow);
  border: 2px solid var(--ink);
  border-radius: 14px;
  padding: 8px 14px;
  font-weight: 700;
  font-size: 0.85rem;
  transform: rotate(4deg);
  z-index: 3;
  box-shadow: 3px 3px 0 var(--ink);
}

.c big {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-size: 4.4rem;
  font-weight: 800;
  line-height: 0.9;
  letter-spacing: -0.05em;
}

.c span {
  font-weight: 700;
}

.d .rowm {
  overflow: hidden;
  padding: 7px 0;
}

.d .tr {
  display: flex;
  gap: 14px;
  width: max-content;
  animation: mq 22s linear infinite;
}

.d .rowm.rev .tr {
  animation-direction: reverse;
  animation-duration: 28s;
}

.d .tr b {
  padding: 9px 20px;
  border-radius: 999px;
  border: 2px solid #fff;
  font-family: 'Space Mono', monospace;
  font-size: 0.8rem;
  white-space: nowrap;
  font-weight: 700;
}

.d .tr b:nth-child(4n + 1) { background: var(--yellow); color: var(--ink); border-color: var(--yellow); }
.d .tr b:nth-child(4n + 2) { background: var(--pink); color: var(--ink); border-color: var(--pink); }
.d .tr b:nth-child(4n + 3) { background: var(--green); color: var(--ink); border-color: var(--green); }

@keyframes mq {
  to { transform: translateX(-50%); }
}

.e svg {
  width: 78%;
  animation: rot 18s linear infinite;
}

@keyframes rot {
  to { transform: rotate(360deg); }
}

.e .star {
  position: absolute;
  font-size: 3rem;
  animation: wig 4s ease-in-out infinite;
}

.f h3 {
  font-size: 1.9rem;
}

.f .arrow {
  align-self: flex-end;
  width: 50px;
  height: 50px;
  border: var(--bw) solid var(--ink);
  border-radius: 50%;
  background: #fff;
  display: grid;
  place-items: center;
  font-size: 1.4rem;
  transition: transform 0.3s, background 0.3s;
}

.f:hover .arrow {
  transform: rotate(45deg) scale(1.1);
  background: var(--yellow);
}

.g .wf {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 8px;
  margin-top: 10px;
  height: calc(100% - 28px);
}

.g .wf div {
  border: 2px dashed var(--ink);
  border-radius: 10px;
  animation: fill 3s infinite alternate;
}

.g .wf div:nth-child(1) { animation-delay: 0.2s; }
.g .wf div:nth-child(2) { animation-delay: 0.9s; border-style: solid; }

@keyframes fill {
  from { background: transparent; }
  to { background: var(--lilac); }
}

section {
  padding: 84px 0;
}

.sec-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
  margin-bottom: 46px;
}

.sec-head h2 {
  font-size: clamp(2.3rem, 6vw, 4.4rem);
  max-width: 760px;
}

.sec-head h2 mark {
  background: var(--yellow);
  padding: 0 0.15em;
  border: var(--bw) solid var(--ink);
  border-radius: 14px;
  display: inline-block;
  transform: rotate(-2deg);
}

.ribbon {
  background: var(--ink);
  color: #fff;
  overflow: hidden;
  padding: 18px 0;
  border-block: var(--bw) solid var(--ink);
  transform: rotate(-1.4deg);
  margin: 10px -20px;
}

.ribbon .tr {
  display: flex;
  gap: 40px;
  width: max-content;
  animation: mq 26s linear infinite;
}

.ribbon span {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-weight: 800;
  font-size: 2rem;
  white-space: nowrap;
  display: flex;
  gap: 40px;
  align-items: center;
}

.ribbon span::after {
  content: '✺';
  color: var(--yellow);
}

.about {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.about .box { padding: 34px; }
.about .l { background: #fff; }
.about .l p { font-size: 1.08rem; margin-bottom: 16px; font-weight: 500; }
.about-actions { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 12px; }

.about .r {
  background: var(--lilac);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 16px;
}

.skill {
  display: flex;
  align-items: center;
  gap: 14px;
  background: #fff;
  border: 2px solid var(--ink);
  border-radius: 18px;
  padding: 12px 16px;
  font-weight: 700;
  transition: transform 0.2s;
}

.skill:hover { transform: translateX(8px) rotate(-1deg); }

.skill b {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: 12px;
  border: 2px solid var(--ink);
  display: grid;
  place-items: center;
  font-family: 'Space Mono', monospace;
  font-size: 0.8rem;
}

.skill:nth-child(1) b { background: var(--blue); color: #fff; }
.skill:nth-child(2) b { background: var(--pink); }
.skill:nth-child(3) b { background: var(--green); }
.skill:nth-child(4) b { background: var(--yellow); }

.svc {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 18px;
}

.svc .box {
  padding: 30px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 250px;
  transition: transform 0.25s, box-shadow 0.25s;
}

.svc .box:hover {
  transform: translate(-4px, -6px) rotate(-0.8deg);
  box-shadow: 10px 12px 0 var(--ink);
}

.svc .s1 { grid-column: span 3; background: var(--blue); color: #fff; }
.svc .s2 { grid-column: span 3; background: var(--green); }
.svc .s3, .svc .s4, .svc .s5 { grid-column: span 2; }
.svc .s3 { background: var(--yellow); }
.svc .s4 { background: var(--pink); }
.svc .s5 { background: var(--orange); }
.svc .s6 { grid-column: span 6; background: #fff; flex-direction: row; align-items: center; min-height: auto; gap: 24px; }

.svc em {
  font-style: normal;
  font-size: 2.6rem;
  display: inline-block;
  transition: transform 0.4s;
}

.svc .box:hover em { transform: rotate(20deg) scale(1.2); }
.svc h3 { font-size: 1.8rem; margin: 26px 0 8px; }
.svc p { font-weight: 500; opacity: 0.92; }

.pwrap { display: grid; gap: 0; }

.pcard {
  position: sticky;
  top: calc(96px + var(--i) * 22px);
  margin-bottom: 46px;
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  min-height: 430px;
}

.pcard .t {
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
}

.pcard h3 { font-size: clamp(1.8rem, 3.6vw, 2.7rem); margin: 12px 0; }
.pcard p { font-weight: 500; max-width: 440px; }
.pcard-actions { display: flex; gap: 10px; flex-wrap: wrap; }

.tags { display: flex; gap: 8px; flex-wrap: wrap; }
.tags span {
  background: #fff;
  border: 2px solid var(--ink);
  border-radius: 999px;
  padding: 5px 13px;
  font-family: 'Space Mono', monospace;
  font-size: 0.72rem;
  font-weight: 700;
}

.pcard .v {
  border-left: var(--bw) solid var(--ink);
  position: relative;
  overflow: hidden;
  background: var(--vb, var(--blue));
}

.pcard .v.is-clickable { cursor: pointer; }
.pcard .v::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: repeating-linear-gradient(45deg, #fff3 0 2px, transparent 2px 16px);
  pointer-events: none;
}

.scr {
  position: absolute;
  left: 10%;
  right: 10%;
  top: 14%;
  bottom: -8%;
  background: #fff;
  border: var(--bw) solid var(--ink);
  border-radius: 18px 18px 0 0;
  padding: 14px;
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
  box-shadow: -8px 8px 0 var(--ink);
  display: flex;
  flex-direction: column;
}

.pcard:hover .scr { transform: translateY(-14px) rotate(-1deg); }
.scr .dots { display: flex; gap: 6px; margin-bottom: 12px; flex-shrink: 0; }
.scr .dots i { width: 10px; height: 10px; border-radius: 50%; border: 2px solid var(--ink); display: inline-block; }
.scr .dots i:nth-child(1) { background: var(--pink); }
.scr .dots i:nth-child(2) { background: var(--yellow); }
.scr .dots i:nth-child(3) { background: var(--green); }

.scr-shot { flex: 1; border: 2px solid var(--ink); border-radius: 10px; overflow: hidden; background: var(--paper); }
.scr-shot img { width: 100%; height: 100%; object-fit: cover; object-position: top center; display: block; }
.scr .h { height: 26px; width: 62%; background: var(--ink); border-radius: 8px; margin-bottom: 12px; }
.scr .ln { height: 10px; border-radius: 6px; background: #14110f22; margin-bottom: 8px; }
.scr .rw { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 14px; }
.scr .rw b { height: 70px; border: 2px solid var(--ink); border-radius: 12px; background: var(--c1, var(--yellow)); }
.scr .rw b:nth-child(2) { background: var(--c2, var(--pink)); }
.scr .rw b:nth-child(3) { background: var(--c3, var(--green)); }

.pnum {
  position: absolute;
  top: 16px;
  right: 18px;
  z-index: 3;
  background: #fff;
  border: 2px solid var(--ink);
  border-radius: 999px;
  padding: 3px 12px;
  font-family: 'Space Mono', monospace;
  font-weight: 700;
  font-size: 0.8rem;
}

.shot-pill {
  position: absolute;
  left: 16px;
  bottom: 16px;
  z-index: 4;
  background: var(--yellow);
  border: 2px solid var(--ink);
  border-radius: 999px;
  padding: 5px 12px;
  font-family: 'Space Mono', monospace;
  font-size: 0.72rem;
  font-weight: 700;
  box-shadow: 3px 3px 0 var(--ink);
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.2s, transform 0.2s;
}

.pcard .v:hover .shot-pill, .arch-shot:hover .shot-pill {
  opacity: 1;
  transform: translateY(0);
}

.archive-block { margin-top: 32px; }
.archive-bar {
  background: #fff;
  padding: 18px 22px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 24px;
}

.filters { display: flex; gap: 8px; flex-wrap: wrap; }
.filter {
  border: 2px solid var(--ink);
  background: var(--paper);
  color: var(--ink);
  border-radius: 999px;
  padding: 8px 16px;
  font-family: 'Space Mono', monospace;
  font-size: 0.75rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.15s, background 0.15s;
}
.filter:hover { background: var(--yellow); transform: translateY(-2px); }
.filter.active { background: var(--ink); color: #fff; }

.archive-controls { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.archive-search {
  border: 2px solid var(--ink);
  border-radius: 999px;
  padding: 8px 16px;
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 500;
  background: var(--paper);
  color: var(--ink);
  outline: none;
  min-width: 210px;
}
.archive-search:focus { background: #fff; box-shadow: 3px 3px 0 var(--ink); }

.archive-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.arch-card { background: #fff; display: flex; flex-direction: column; transition: transform 0.2s, box-shadow 0.2s; }
.arch-card:hover { transform: translate(-3px, -4px); box-shadow: 9px 10px 0 var(--ink); }
.arch-shot { position: relative; height: 195px; border-bottom: var(--bw) solid var(--ink); background: var(--lilac); overflow: hidden; }
.arch-shot.is-clickable { cursor: pointer; }
.arch-shot img { width: 100%; height: 100%; object-fit: cover; object-position: top center; display: block; }
.arch-fallback { height: 100%; display: grid; place-items: center; font-size: 2.5rem; }
.arch-body { padding: 20px; display: flex; flex-direction: column; gap: 10px; flex: 1; }
.arch-body h3 { font-size: 1.35rem; line-height: 1.15; }
.arch-body p { font-size: 0.92rem; font-weight: 500; opacity: 0.85; flex: 1; }
.arch-foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 6px; }
.arch-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border: 2px solid var(--ink);
  border-radius: 999px;
  background: var(--yellow);
  font-weight: 700;
  font-size: 0.82rem;
  white-space: nowrap;
  transition: transform 0.15s, background 0.15s;
}
.arch-link:hover { background: var(--green); transform: translate(-1px, -1px); }

.pagination { margin-top: 28px; display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap; }
.pagination-controls { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
.page-btn {
  border: 2px solid var(--ink);
  background: #fff;
  color: var(--ink);
  border-radius: 999px;
  padding: 7px 14px;
  font-family: 'Space Mono', monospace;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 3px 3px 0 var(--ink);
  transition: transform 0.15s, background 0.15s;
}
.page-btn:hover:not(:disabled) { background: var(--yellow); transform: translate(-1px, -1px); }
.page-btn.active { background: var(--ink); color: #fff; }
.page-btn:disabled { opacity: 0.45; cursor: not-allowed; box-shadow: none; }

.modal-backdrop { position: fixed; inset: 0; background: rgba(20, 17, 15, 0.78); display: grid; place-items: center; padding: 20px; z-index: 120; }
.modal-card { background: #fff; max-width: 920px; width: 100%; max-height: 90vh; display: flex; flex-direction: column; }
.modal-head { padding: 16px 22px; border-bottom: var(--bw) solid var(--ink); background: var(--yellow); display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.modal-head h4 { font-size: 1.35rem; }
.modal-close { width: 38px; height: 38px; border: 2px solid var(--ink); border-radius: 50%; background: #fff; cursor: pointer; font-size: 1.1rem; display: grid; place-items: center; }
.modal-body { padding: 18px; overflow: auto; background: var(--paper); text-align: center; }
.modal-body img { max-width: 100%; max-height: 62vh; border: 2px solid var(--ink); border-radius: 14px; box-shadow: 4px 4px 0 var(--ink); }
.modal-foot { padding: 14px 22px; border-top: var(--bw) solid var(--ink); display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }

.proc { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
.proc .box { padding: 28px; min-height: 260px; display: flex; flex-direction: column; justify-content: space-between; transition: transform 0.25s; }
.proc .box:hover { transform: translateY(-8px) rotate(1deg); }
.proc .box:nth-child(1) { background: var(--yellow); }
.proc .box:nth-child(2) { background: var(--green); }
.proc .box:nth-child(3) { background: var(--pink); }
.proc .box:nth-child(4) { background: var(--blue); color: #fff; }
.proc big { font-family: 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 4.6rem; line-height: 0.8; letter-spacing: -0.05em; -webkit-text-stroke: 2px var(--ink); color: transparent; }
.proc .box:nth-child(4) big { -webkit-text-stroke-color: #fff; }
.proc h3 { font-size: 1.7rem; margin-bottom: 6px; }
.proc p { font-weight: 500; font-size: 0.95rem; }

.exp-list { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-bottom: 24px; }
.exp-card { background: #fff; padding: 28px; display: flex; flex-direction: column; gap: 12px; }
.exp-card:nth-child(1) { background: var(--yellow); }
.exp-card:nth-child(2) { background: var(--lilac); }
.exp-card:nth-child(3) { background: var(--green); }
.exp-card:nth-child(4) { background: #fff; }
.exp-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; flex-wrap: wrap; }
.exp-top h3 { font-size: 1.55rem; }
.exp-date { background: #fff; border: 2px solid var(--ink); border-radius: 999px; padding: 4px 12px; font-family: 'Space Mono', monospace; font-size: 0.72rem; font-weight: 700; white-space: nowrap; }
.exp-company { font-weight: 700; font-size: 0.98rem; }
.exp-bullets { padding-left: 18px; display: grid; gap: 6px; font-size: 0.94rem; font-weight: 500; }

.edu-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.edu-box { background: #fff; padding: 28px; }
.edu-box h3 { font-size: 1.6rem; margin-bottom: 14px; }
.edu-list { display: grid; gap: 12px; }
.edu-row { background: var(--paper); border: 2px solid var(--ink); border-radius: 14px; padding: 12px 16px; display: flex; justify-content: space-between; align-items: center; gap: 10px; }

.contact { background: var(--ink); color: #fff; text-align: center; padding: 84px 30px; box-shadow: 8px 8px 0 var(--pink); }
.contact-inner { position: relative; z-index: 2; max-width: 820px; margin: 0 auto; }
.contact h2 { font-size: clamp(2.6rem, 8vw, 6rem); margin: 16px 0 22px; }
.contact h2 span { color: var(--yellow); display: inline-block; animation: wig 3.5s ease-in-out infinite; }
.contact p.lead { max-width: 500px; margin: 0 auto 24px; opacity: 0.88; }
.contact-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-bottom: 26px; }
.contact-chip { display: inline-flex; align-items: center; gap: 8px; background: rgba(255, 255, 255, 0.1); border: 2px solid rgba(255, 255, 255, 0.35); border-radius: 999px; padding: 8px 14px; font-size: 0.88rem; font-weight: 600; transition: background 0.15s, border-color 0.15s; }
.contact-chip:hover { background: rgba(255, 255, 255, 0.2); border-color: var(--yellow); }
.contact .btn.cta-mail { background: var(--yellow); color: var(--ink); box-shadow: 4px 4px 0 #fff; }

.contact .conf { position: absolute; inset: 0; pointer-events: none; z-index: 1; }
.contact .conf i { position: absolute; width: 16px; height: 16px; border: 2px solid #fff; border-radius: 4px; opacity: 0.45; animation: fall linear infinite; }
@keyframes fall { from { transform: translateY(-30px) rotate(0); } to { transform: translateY(640px) rotate(360deg); } }

footer { padding: 30px 0 50px; font-weight: 500; }
.foot { display: flex; justify-content: space-between; align-items: center; gap: 14px; flex-wrap: wrap; border-top: var(--bw) solid var(--ink); padding-top: 22px; }
.foot-links { display: flex; gap: 18px; flex-wrap: wrap; }
.foot a { font-weight: 700; }
.foot a:hover { color: var(--pink); }

.whatsapp-float {
  position: fixed;
  right: 22px;
  bottom: 22px;
  width: 54px;
  height: 54px;
  border-radius: 50%;
  background: var(--green);
  color: var(--ink);
  border: var(--bw) solid var(--ink);
  box-shadow: 4px 4px 0 var(--ink);
  display: grid;
  place-items: center;
  font-size: 1.55rem;
  z-index: 60;
  transition: transform 0.2s, background 0.2s;
}
.whatsapp-float:hover { transform: translate(-2px, -3px) rotate(6deg); background: var(--yellow); }

.rv { opacity: 0; transform: translateY(34px) rotate(1deg); transition: opacity 0.7s, transform 0.7s cubic-bezier(0.2, 0.9, 0.3, 1.2); }
.rv.in { opacity: 1; transform: none; }

@media (max-width: 980px) {
  .bento { grid-template-columns: 1fr 1fr; grid-auto-rows: auto; }
  .bento > * { grid-column: auto !important; grid-row: auto !important; }
  .a { grid-column: 1 / -1 !important; padding: 30px 26px; }
  .b { grid-column: 1 / -1 !important; min-height: 380px; }
  .d { grid-column: 1 / -1 !important; padding: 18px 0; }
  .e { min-height: 200px; }
  .f, .g { min-height: 170px; }
  .about, .exp-list, .edu-grid { grid-template-columns: 1fr; }
  .svc { grid-template-columns: 1fr 1fr; }
  .svc .s1, .svc .s2, .svc .s3, .svc .s4, .svc .s5, .svc .s6 { grid-column: span 2; }
  .archive-grid { grid-template-columns: 1fr 1fr; }
  .proc { grid-template-columns: 1fr 1fr; }
  .pcard { grid-template-columns: 1fr; position: relative; top: 0; }
  .pcard .v { border-left: 0; border-top: var(--bw) solid var(--ink); min-height: 300px; }
  nav { display: none; position: absolute; top: 66px; left: 22px; right: 22px; background: #fff; border: var(--bw) solid var(--ink); border-radius: 22px; padding: 12px; box-shadow: 4px 4px 0 var(--ink); }
  nav.open { display: block; }
  nav ul { flex-direction: column; align-items: stretch; }
  .menu { display: grid; }
  .pill, .pill-outline { display: none; }
}

@media (max-width: 560px) {
  .bento { grid-template-columns: 1fr; }
  .c, .e, .f, .g { grid-column: 1 / -1 !important; }
  .svc .box, .svc .s6 { grid-column: span 2; flex-direction: column; align-items: flex-start; }
  .archive-grid, .proc { grid-template-columns: 1fr; }
  .pcard .t { padding: 26px; }
  .contact { padding: 40px 22px; }
}

@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
  .rv { opacity: 1; transform: none; }
}
`;
