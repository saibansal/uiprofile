'use client';

import { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { href: '#expertise', label: 'Expertise' },
  { href: '#work', label: 'Work' },
  { href: '#process', label: 'Process' },
  { href: '#experience', label: 'Experience' },
];

const THEME_STORAGE_KEY = 'uiprofile-theme';

export default function Navbar({ settings, resumeUrl }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('expertise');
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark';
      document.documentElement.dataset.theme = saved;
      setTheme(saved);
    } catch {
      document.documentElement.dataset.theme = 'dark';
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const sections = document.querySelectorAll('main section[id]');
      let current = 'expertise';
      sections.forEach((sec) => {
        if (sec.getBoundingClientRect().top < window.innerHeight * 0.42) {
          current = sec.id;
        }
      });
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  const logoName = settings?.logoName || 'Vishal.';
  const logoPrefix = logoName.endsWith('.') ? logoName.slice(0, -1) : logoName;
  const hasDot = logoName.includes('.');

  return (
    <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
      <nav className="site-nav" aria-label="Primary navigation">
        <a href="#home" className="logo" onClick={() => setIsMobileMenuOpen(false)}>
          {logoPrefix}
          {hasDot && <b>.</b>}
        </a>

        <div className={`links ${isMobileMenuOpen ? 'open' : ''}`} id="links">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={activeSection === item.href.slice(1) ? 'active' : ''}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={resumeUrl || '/Vishal_Bansal_Resume.pdf'}
            download="Vishal_Bansal_Resume.pdf"
            className="nav-resume-link"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <i className="fas fa-download"></i> Resume
          </a>
        </div>

        <div className="nav-right">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <i className={`fas ${theme === 'dark' ? 'fa-moon' : 'fa-sun'}`} aria-hidden="true"></i>
            <span className="theme-toggle-label">{theme === 'dark' ? 'Dark' : 'Light'}</span>
          </button>
          <a
            href="#contact"
            className="btn btn-primary btn-sm magnet"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Let&apos;s talk
          </a>
          <button
            type="button"
            className="icon-btn menu-btn"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>
      </nav>
    </header>
  );
}
