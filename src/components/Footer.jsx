export default function Footer({ settings, socials }) {
  const iconMap = {
      linkedin: 'fab fa-linkedin-in',
      whatsapp: 'fab fa-whatsapp',
      github: 'fab fa-github',
      globe: 'fas fa-globe',
      twitter: 'fab fa-twitter',
      instagram: 'fab fa-instagram',
      dribbble: 'fab fa-dribbble',
      behance: 'fab fa-behance'
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer>
        <div className="container footer-container">
            <div className="footer-brand">
                <div className="footer-logo" dangerouslySetInnerHTML={{__html: settings.logoName.replace('.', '<span>.</span>')}}></div>
                <span className="footer-tagline">Senior UI &amp; UI/UX Developer · Mohali, Punjab</span>
            </div>
            <p className="footer-copy">&copy; {currentYear} Vishal Bansal</p>
            <div className="social-links">
                {Object.entries(socials || {}).map(([key, url]) => {
                    if (url) {
                        return <a key={key} href={url} target="_blank" rel="noreferrer" aria-label={key} className={`social-${key}`}><i className={iconMap[key] || 'fas fa-link'}></i></a>;
                    }
                    return null;
                })}
            </div>
        </div>
    </footer>
  );
}
