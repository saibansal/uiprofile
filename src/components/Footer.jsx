export default function Footer({ settings, socials }) {
  const iconMap = {
      linkedin: 'fab fa-linkedin-in',
      github: 'fab fa-github',
      globe: 'fas fa-globe',
      twitter: 'fab fa-twitter',
      instagram: 'fab fa-instagram',
      dribbble: 'fab fa-dribbble',
      behance: 'fab fa-behance'
  };

  return (
    <footer>
        <div className="container footer-container">
            <div className="footer-brand">
                <div className="footer-logo" dangerouslySetInnerHTML={{__html: settings.logoName.replace('.', '<span>.</span>')}}></div>
                <span className="footer-tagline">Senior UI &amp; UI/UX Developer · Mohali, Punjab</span>
            </div>
            <p className="footer-copy">&copy; 2026 Vishal Bansal. Crafted with precision.</p>
            <div className="social-links">
                {Object.entries(socials || {}).map(([key, url]) => {
                    if (url) {
                        return <a key={key} href={url} target="_blank" rel="noreferrer" aria-label={key}><i className={iconMap[key] || 'fas fa-link'}></i></a>;
                    }
                    return null;
                })}
            </div>
        </div>
    </footer>
  );
}
