'use client';
import { useState, useEffect } from 'react';

export default function Navbar({ settings, resumeUrl }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
            <div className="nav-shell">
                <a href="#home" className="logo" dangerouslySetInnerHTML={{__html: settings.logoName.replace('.', '<span>.</span>')}}></a>
                <ul className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
                    <li><a href="#home" onClick={closeMenu}>Home</a></li>
                    <li><a href="#expertise" onClick={closeMenu}>Expertise</a></li>
                    <li><a href="#experience" onClick={closeMenu}>Experience</a></li>
                    <li><a href="#work" onClick={closeMenu}>Projects</a></li>
                    <li>
                      <a
                        href={resumeUrl || '/Vishal_Bansal_Resume.pdf'}
                        download="Vishal_Bansal_Resume.pdf"
                        className="nav-resume-link"
                        onClick={closeMenu}
                      >
                        <i className="fas fa-download"></i> Resume
                      </a>
                    </li>
                    <li><a href="#contact" className="btn btn-nav-cta" onClick={closeMenu}>Let&apos;s Talk <i className="fas fa-arrow-right"></i></a></li>
                </ul>
                <button
                  type="button"
                  className="menu-toggle"
                  onClick={toggleMenu}
                  aria-label="Toggle navigation"
                >
                    <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
                </button>
            </div>
        </div>
    </nav>
  );
}
