'use client';

import { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#process', label: 'Process' },
  { href: '#experience', label: 'Experience' },
];

export default function Navbar({ settings, resumeUrl }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('main section[id]');
      let current = 'about';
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

  const logoText =
    settings?.logoName && settings.logoName !== 'Vishal.'
      ? settings.logoName
      : 'Vishal Bansal';

  return (
    <header>
      <div className="nav">
        <a
          href="#top"
          className="logo"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <i aria-hidden="true"></i>
          {logoText}
        </a>

        <nav
          id="nav"
          className={isMobileMenuOpen ? 'open' : ''}
          aria-label="Main"
        >
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={activeSection === item.href.slice(1) ? 'active' : ''}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <a
            href={resumeUrl || '/Vishal_Bansal_Resume.pdf'}
            download="Vishal_Bansal_Resume.pdf"
            className="pill-outline"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <i className="fas fa-download" aria-hidden="true"></i> Resume
          </a>
          <a
            href="#contact"
            className="pill"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Say hello ↗
          </a>
          <button
            type="button"
            className="menu"
            id="menu"
            aria-label="Menu"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
}
