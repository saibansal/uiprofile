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
      animateElements.forEach(el => el.classList.add('active'));
      return;
    }

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -24px 0px',
      threshold: 0.06
    };

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          obs.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animateElements.forEach((el, index) => {
      el.style.transitionDelay = `${(index % 4) * 0.09}s`;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94) {
        el.classList.add('active');
      } else {
        observer.observe(el);
      }
    });

    // Zero-jank compositor-friendly parallax (native wheel untouched; smooth rAF anchor click)
    const parallaxNodes = Array.from(document.querySelectorAll('[data-parallax]'));
    let parallaxRafId = null;
    let anchorAnimId = null;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const updateParallax = () => {
      parallaxRafId = null;
      const scrollY = window.scrollY || window.pageYOffset;
      const maxScroll = getMaxScroll();
      const progress = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;
      document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4));

      const viewportCenter = window.innerHeight * 0.5;
      const isMobile = window.innerWidth <= 768;

      for (let i = 0; i < parallaxNodes.length; i++) {
        const node = parallaxNodes[i];
        const speed = parseFloat(node.getAttribute('data-parallax') || '0');
        const mode = node.getAttribute('data-parallax-mode') || 'viewport';
        const effectiveSpeed = isMobile ? speed * 0.4 : speed;

        if (mode === 'global') {
          const offsetY = Math.max(Math.min(scrollY * effectiveSpeed, 280), -280);
          node.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0)`;
        } else {
          const rect = node.getBoundingClientRect();
          const elementCenter = rect.top + rect.height * 0.5;
          const deltaFromCenter = elementCenter - viewportCenter;
          const offsetY = Math.max(Math.min(deltaFromCenter * effectiveSpeed, 48), -48);
          node.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0)`;
        }
      }
    };

    const onScroll = () => {
      if (parallaxRafId === null) {
        parallaxRafId = window.requestAnimationFrame(updateParallax);
      }
    };

    const easeInOutCubic = (t) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const onAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const targetEl = document.querySelector(href);
      if (!targetEl) return;

      e.preventDefault();
      if (anchorAnimId !== null) window.cancelAnimationFrame(anchorAnimId);

      const startY = window.scrollY || window.pageYOffset;
      const offset = href === '#home' ? 0 : 72;
      const destY = Math.max(
        0,
        Math.min(targetEl.getBoundingClientRect().top + startY - offset, getMaxScroll())
      );
      const distance = destY - startY;
      const duration = 950;
      const startTime = performance.now();

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeInOutCubic(progress);
        window.scrollTo({ top: startY + distance * eased, behavior: 'instant' });

        if (progress < 1) {
          anchorAnimId = window.requestAnimationFrame(step);
        } else {
          anchorAnimId = null;
        }
      };

      anchorAnimId = window.requestAnimationFrame(step);
    };

    const cancelAnchorScroll = () => {
      if (anchorAnimId !== null) {
        window.cancelAnimationFrame(anchorAnimId);
        anchorAnimId = null;
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('wheel', cancelAnchorScroll, { passive: true });
    window.addEventListener('touchstart', cancelAnchorScroll, { passive: true });
    document.addEventListener('click', onAnchorClick);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('wheel', cancelAnchorScroll);
      window.removeEventListener('touchstart', cancelAnchorScroll);
      document.removeEventListener('click', onAnchorClick);
      if (parallaxRafId !== null) window.cancelAnimationFrame(parallaxRafId);
      if (anchorAnimId !== null) window.cancelAnimationFrame(anchorAnimId);
    };
  }, [trigger]);
}
