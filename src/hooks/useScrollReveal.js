'use client';

import { useEffect } from 'react';

export function useScrollReveal(trigger) {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animateElements = document.querySelectorAll('.reveal');

    if (prefersReducedMotion) {
      animateElements.forEach((el) => {
        el.classList.add('in');
        el.classList.add('active');
      });
    } else {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              entry.target.classList.add('active');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );

      animateElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.94) {
          el.classList.add('in');
          el.classList.add('active');
        } else {
          observer.observe(el);
        }
      });

      var cleanupObserver = () => observer.disconnect();
    }

    // Scroll progress bar
    const progressEl = document.getElementById('progress');
    const onScroll = () => {
      if (!progressEl) return;
      const h = document.documentElement;
      const denom = Math.max(1, h.scrollHeight - h.clientHeight);
      progressEl.style.width = `${Math.min(100, (h.scrollTop / denom) * 100)}%`;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Delegated spotlight glow on .spot cards
    const onPointerMove = (e) => {
      const card = e.target.closest?.('.spot');
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
    };
    document.addEventListener('pointermove', onPointerMove, { passive: true });

    // Magnetic buttons (hover devices only)
    const cleanups = [];
    if (!prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
      document.querySelectorAll('.magnet').forEach((btn) => {
        const handleMove = (e) => {
          const r = btn.getBoundingClientRect();
          const tx = (e.clientX - r.left - r.width / 2) * 0.22;
          const ty = (e.clientY - r.top - r.height / 2) * 0.3;
          btn.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px)`;
        };
        const handleLeave = () => {
          btn.style.transform = '';
        };
        btn.addEventListener('pointermove', handleMove);
        btn.addEventListener('pointerleave', handleLeave);
        cleanups.push(() => {
          btn.removeEventListener('pointermove', handleMove);
          btn.removeEventListener('pointerleave', handleLeave);
        });
      });
    }

    return () => {
      if (cleanupObserver) cleanupObserver();
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointermove', onPointerMove);
      cleanups.forEach((fn) => fn());
    };
  }, [trigger]);
}
