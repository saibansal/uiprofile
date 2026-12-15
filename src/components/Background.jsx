'use client';

import { useEffect, useRef } from 'react';

const PARTICLE_COLORS = [
  '79, 70, 229',   // Electric Indigo
  '6, 182, 212',   // Vivid Cyan
  '124, 58, 237',  // Neon Violet
  '16, 185, 129',  // Emerald Mint
];

const OCTAHEDRON_VERTS = [
  [0, -1.25, 0],
  [1, 0, 0],
  [0, 0, 1],
  [-1, 0, 0],
  [0, 0, -1],
  [0, 1.25, 0],
];

const OCTAHEDRON_EDGES = [
  [0, 1], [0, 2], [0, 3], [0, 4],
  [5, 1], [5, 2], [5, 3], [5, 4],
  [1, 2], [2, 3], [3, 4], [4, 1],
];

const CUBE_VERTS = [
  [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
  [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
];

const CUBE_EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];

function rotatePoint3D([x, y, z], ax, ay, az) {
  const cosX = Math.cos(ax);
  const sinX = Math.sin(ax);
  const y1 = y * cosX - z * sinX;
  const z1 = y * sinX + z * cosX;

  const cosY = Math.cos(ay);
  const sinY = Math.sin(ay);
  const x2 = x * cosY + z1 * sinY;
  const z2 = -x * sinY + z1 * cosY;

  const cosZ = Math.cos(az);
  const sinZ = Math.sin(az);
  const x3 = x2 * cosZ - y1 * sinZ;
  const y3 = x2 * sinZ + y1 * cosZ;

  return [x3, y3, z2];
}

export default function Background() {
  const canvasRef = useRef(null);
  const spotlightRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const spotlight = spotlightRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = null;

    const pointer = {
      x: width * 0.5,
      y: height * 0.35,
      targetX: width * 0.5,
      targetY: height * 0.35,
      active: false,
    };

    const ripples = [];

    const createParticles = () => {
      const isMobile = width <= 768;
      const count = isMobile ? 24 : 52;
      return Array.from({ length: count }, (_, idx) => {
        const color = PARTICLE_COLORS[idx % PARTICLE_COLORS.length];
        const radius = 1.6 + Math.random() * 2.4;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          radius,
          color,
          alpha: 0.36 + Math.random() * 0.38,
          pulseOffset: Math.random() * Math.PI * 2,
        };
      });
    };

    const createGridPulses = () =>
      Array.from({ length: 7 }, (_, idx) => ({
        lane: (idx - 3) * 0.28,
        progress: Math.random(),
        speed: 0.0022 + Math.random() * 0.0022,
        color: PARTICLE_COLORS[idx % PARTICLE_COLORS.length],
      }));

    let particles = createParticles();
    const gridPulses = createGridPulses();

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles();
    };

    resizeCanvas();

    const onPointerMove = (e) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
    };

    const onPointerDown = (e) => {
      if (prefersReducedMotion) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 8,
        maxRadius: 210,
        alpha: 0.45,
        color: PARTICLE_COLORS[ripples.length % PARTICLE_COLORS.length],
      });
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const drawPerspectiveGrid = (time, tiltX, tiltY) => {
      const horizonY = height * 0.56 + tiltY * 18;
      const centerX = width * 0.5 + tiltX * 36;
      const bottomY = height + 40;
      const cols = width <= 768 ? 10 : 18;

      ctx.save();
      // Converging radial depth lines
      for (let i = -cols; i <= cols; i += 1) {
        const spread = i / cols;
        const topX = centerX + spread * width * 0.22;
        const botX = centerX + spread * width * 1.35;
        const grad = ctx.createLinearGradient(topX, horizonY, botX, bottomY);
        grad.addColorStop(0, 'rgba(79, 70, 229, 0)');
        grad.addColorStop(0.35, 'rgba(79, 70, 229, 0.08)');
        grad.addColorStop(1, 'rgba(6, 182, 212, 0.14)');
        ctx.beginPath();
        ctx.moveTo(topX, horizonY);
        ctx.lineTo(botX, bottomY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = i === 0 ? 1.15 : 0.85;
        ctx.stroke();
      }

      // Scrolling horizontal perspective bands
      const rows = 9;
      const scrollPhase = prefersReducedMotion ? 0 : (time * 0.00025) % 1;
      for (let r = 0; r < rows; r += 1) {
        const t = ((r + scrollPhase) / rows);
        const eased = t * t * t;
        const y = horizonY + eased * (bottomY - horizonY);
        const alpha = Math.sin(t * Math.PI) * 0.13;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.strokeStyle = `rgba(99, 102, 241, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      // Glowing energy pulses traveling forward along grid lanes
      if (!prefersReducedMotion) {
        for (let i = 0; i < gridPulses.length; i += 1) {
          const pulse = gridPulses[i];
          pulse.progress += pulse.speed;
          if (pulse.progress > 1) pulse.progress = 0;

          const eased = pulse.progress * pulse.progress;
          const y = horizonY + eased * (bottomY - horizonY);
          const xStart = centerX + pulse.lane * width * 0.22;
          const xEnd = centerX + pulse.lane * width * 1.35;
          const x = xStart + (xEnd - xStart) * eased;
          const alpha = Math.sin(pulse.progress * Math.PI) * 0.65;

          ctx.beginPath();
          ctx.arc(x, y, 2.2 + eased * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${pulse.color}, ${alpha.toFixed(3)})`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(x, y, 8 + eased * 6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${pulse.color}, ${(alpha * 0.22).toFixed(3)})`;
          ctx.fill();
        }
      }
      ctx.restore();
    };

    const drawWireframeShape = ({
      verts,
      edges,
      cx,
      cy,
      size,
      ax,
      ay,
      az,
      strokeRgb,
      alpha,
    }) => {
      const fov = 4.2;
      const projected = verts.map((v) => {
        const [rx, ry, rz] = rotatePoint3D(v, ax, ay, az);
        const factor = fov / (fov + rz);
        return [cx + rx * size * factor, cy + ry * size * factor, rz];
      });

      ctx.save();
      ctx.lineWidth = 1.25;
      for (let i = 0; i < edges.length; i += 1) {
        const [a, b] = edges[i];
        const p1 = projected[a];
        const p2 = projected[b];
        const depthAlpha = Math.max(0.18, Math.min(1, 0.72 - (p1[2] + p2[2]) * 0.12));

        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.strokeStyle = `rgba(${strokeRgb}, ${(alpha * depthAlpha).toFixed(3)})`;
        ctx.stroke();
      }

      for (let i = 0; i < projected.length; i += 1) {
        const p = projected[i];
        ctx.beginPath();
        ctx.arc(p[0], p[1], 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${strokeRgb}, ${(alpha * 0.95).toFixed(3)})`;
        ctx.fill();
      }
      ctx.restore();
    };

    const drawFrame = (time) => {
      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;

      const normX = width > 0 ? (pointer.x / width - 0.5) * 2 : 0;
      const normY = height > 0 ? (pointer.y / height - 0.5) * 2 : 0;

      if (spotlight && !prefersReducedMotion) {
        spotlight.style.transform = `translate3d(${(pointer.x - 300).toFixed(1)}px, ${(pointer.y - 300).toFixed(1)}px, 0)`;
        spotlight.style.opacity = pointer.active ? '1' : '0.65';
      }

      // 1. 3D Perspective Kinetic Grid
      drawPerspectiveGrid(time, normX, normY);

      // 2. Floating 3D Wireframe Polyhedra
      const t = prefersReducedMotion ? 0.6 : time * 0.00055;
      const isCompact = width <= 768;

      drawWireframeShape({
        verts: OCTAHEDRON_VERTS,
        edges: OCTAHEDRON_EDGES,
        cx: width * (isCompact ? 0.86 : 0.89) + normX * -14,
        cy: height * 0.24 + normY * -10,
        size: isCompact ? 38 : 66,
        ax: t * 0.85 + normY * 0.25,
        ay: t * 1.15 + normX * 0.35,
        az: t * 0.35,
        strokeRgb: '6, 182, 212',
        alpha: isCompact ? 0.28 : 0.42,
      });

      drawWireframeShape({
        verts: CUBE_VERTS,
        edges: CUBE_EDGES,
        cx: width * (isCompact ? 0.12 : 0.085) + normX * 12,
        cy: height * 0.72 + normY * 12,
        size: isCompact ? 30 : 48,
        ax: -t * 0.7 + normY * 0.2,
        ay: t * 0.95 + normX * 0.3,
        az: t * 0.5,
        strokeRgb: '79, 70, 229',
        alpha: isCompact ? 0.24 : 0.36,
      });

      // 3. Interactive Constellation Network
      const maxDist = isCompact ? 120 : 168;
      const pointerDist = 200;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;

          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const d = Math.hypot(dx, dy);
            if (d > 18 && d < pointerDist) {
              const pull = ((pointerDist - d) / pointerDist) * 0.018;
              p.x += dx * pull;
              p.y += dy * pull;
            }
          }
        }

        const pulse = prefersReducedMotion
          ? 1
          : 0.84 + 0.28 * Math.sin(time * 0.002 + p.pulseOffset);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 3.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${(p.alpha * 0.18 * pulse).toFixed(3)})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${(p.alpha * pulse).toFixed(3)})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const strength = 1 - dist / maxDist;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(79, 70, 229, ${(strength * 0.18).toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        if (pointer.active && !prefersReducedMotion) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < pointerDist) {
            const strength = 1 - dist / pointerDist;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(6, 182, 212, ${(strength * 0.28).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // 4. Interactive Click Ripple Shockwaves
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const rp = ripples[i];
        rp.radius += 3.6;
        rp.alpha *= 0.962;

        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${rp.color}, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        if (rp.radius >= rp.maxRadius || rp.alpha <= 0.015) {
          ripples.splice(i, 1);
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    if (prefersReducedMotion) {
      drawFrame(0);
    } else {
      rafId = window.requestAnimationFrame(drawFrame);
    }

    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div className="ambient-bg" aria-hidden="true">
      <div className="bg-base-mesh"></div>
      <div className="bg-prism-beams" data-parallax="-0.04" data-parallax-mode="global">
        <span className="prism-beam prism-beam-1"></span>
        <span className="prism-beam prism-beam-2"></span>
        <span className="prism-beam prism-beam-3"></span>
      </div>
      <div className="bg-scroll-gradient" data-parallax="-0.06" data-parallax-mode="global"></div>

      <div className="bg-aurora-ribbons" data-parallax="-0.03" data-parallax-mode="global">
        <svg viewBox="0 0 1440 900" preserveAspectRatio="none" className="aurora-svg">
          <defs>
            <linearGradient id="ribbon-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.28" />
              <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.18" />
            </linearGradient>
            <linearGradient id="ribbon-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.26" />
              <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <path
            className="aurora-wave aurora-wave-1"
            d="M-120,240 C240,90 480,390 820,220 C1120,70 1320,240 1580,130 L1580,450 C1280,510 1050,310 760,430 C440,560 190,330 -120,460 Z"
            fill="url(#ribbon-grad-1)"
          />
          <path
            className="aurora-wave aurora-wave-2"
            d="M-140,600 C220,470 520,740 880,560 C1180,410 1360,590 1580,490 L1580,780 C1260,830 980,650 680,770 C380,890 140,680 -140,800 Z"
            fill="url(#ribbon-grad-2)"
          />
        </svg>
      </div>

      <div className="bg-grid-pattern" data-parallax="-0.04" data-parallax-mode="global"></div>
      <canvas ref={canvasRef} className="bg-constellation-canvas"></canvas>
      <div ref={spotlightRef} className="bg-cursor-glow"></div>
      <div className="bg-noise-overlay"></div>

      <div className="parallax-layer" data-parallax="-0.18" data-parallax-mode="global">
        <div className="blob blob-1"></div>
        <span className="tech-glyph tech-glyph-1">
          <span className="glyph-dot glyph-dot-indigo"></span>
          <i className="fas fa-desktop"></i> 1440px
        </span>
        <span className="tech-glyph tech-glyph-2">
          <span className="glyph-dot glyph-dot-emerald"></span>
          <i className="fas fa-mobile-alt"></i> 375px
        </span>
      </div>

      <div className="parallax-layer" data-parallax="0.14" data-parallax-mode="global">
        <div className="blob blob-2"></div>
        <span className="tech-glyph tech-glyph-3">
          <span className="glyph-dot glyph-dot-sky"></span>
          {'{ UI / UX }'}
        </span>
        <span className="tech-glyph tech-glyph-4">
          <span className="glyph-dot glyph-dot-violet"></span>
          &lt;App /&gt;
        </span>
      </div>

      <div className="parallax-layer" data-parallax="-0.1" data-parallax-mode="global">
        <div className="blob blob-3"></div>
        <div className="parallax-ring parallax-ring-1"></div>
      </div>

      <div className="parallax-layer" data-parallax="0.16" data-parallax-mode="global">
        <div className="blob blob-4"></div>
        <div className="parallax-ring parallax-ring-2"></div>
      </div>
    </div>
  );
}
