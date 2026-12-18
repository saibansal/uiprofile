'use client';

import { useEffect } from 'react';

export function useScrollReveal(trigger) {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Stagger reveal delays on grid items
    document.querySelectorAll('.bento .rv, .svc .rv, .proc .rv').forEach((el, i) => {
      el.style.transitionDelay = `${(i % 7) * 80}ms`;
    });

    const animateElements = document.querySelectorAll('.rv');
    const cleanups = [];

    const runCounter = (container) => {
      container.querySelectorAll('[data-count]').forEach((c) => {
        if (c.dataset.counted === '1') return;
        c.dataset.counted = '1';
        const to = Number(c.dataset.count || 0);
        const suf = c.dataset.suf || '';

        if (prefersReducedMotion || to <= 0) {
          c.textContent = `${to}${suf}`;
          return;
        }

        let n = 0;
        const stepMs = Math.max(40, Math.round(900 / to));
        const t = window.setInterval(() => {
          n += 1;
          c.textContent = `${n}${n >= to ? suf : ''}`;
          if (n >= to) {
            window.clearInterval(t);
          }
        }, stepMs);
        cleanups.push(() => window.clearInterval(t));
      });
    };

    let observer = null;
    if (prefersReducedMotion) {
      animateElements.forEach((el) => {
        el.classList.add('in');
        runCounter(el);
      });
    } else {
      observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('in');
            runCounter(entry.target);
            obs.unobserve(entry.target);
          });
        },
        { threshold: 0.12 }
      );

      animateElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.94) {
          el.classList.add('in');
          runCounter(el);
        } else {
          observer.observe(el);
        }
      });
    }

    // Scroll progress bar
    const progressEl = document.getElementById('scroll-progress');
    const onScroll = () => {
      if (!progressEl) return;
      const h = document.documentElement;
      const denom = Math.max(1, h.scrollHeight - h.clientHeight);
      progressEl.style.width = `${Math.min(100, (h.scrollTop / denom) * 100)}%`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Subtle 3D tilt on bento boxes (desktop)
    if (!prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
      document.querySelectorAll('.bento .box').forEach((box) => {
        const onMove = (e) => {
          const r = box.getBoundingClientRect();
          const rx = ((e.clientY - r.top) / r.height - 0.5) * -4;
          const ry = ((e.clientX - r.left) / r.width - 0.5) * 5;
          box.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
        };
        const onLeave = () => {
          box.style.transform = '';
        };
        box.addEventListener('mousemove', onMove);
        box.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          box.removeEventListener('mousemove', onMove);
          box.removeEventListener('mouseleave', onLeave);
        });
      });
    }

    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      cleanups.forEach((fn) => fn());
    };
  }, [trigger]);
}
