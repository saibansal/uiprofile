export default function Footer({ settings, socials }) {
  const iconMap = {
    linkedin: 'fab fa-linkedin-in',
    whatsapp: 'fab fa-whatsapp',
    github: 'fab fa-github',
    globe: 'fas fa-globe',
    twitter: 'fab fa-twitter',
    instagram: 'fab fa-instagram',
    dribbble: 'fab fa-dribbble',
    behance: 'fab fa-behance',
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className="container">
        <div className="footer-left">
          <span>&copy; {currentYear} Vishal Bansal</span>
          <div className="socials" style={{ marginTop: 0 }}>
            {Object.entries(socials || {}).map(([key, url]) => {
              if (!url) return null;
              return (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={key}
                  style={{ padding: '6px 11px' }}
                >
                  <i className={iconMap[key] || 'fas fa-link'}></i>
                </a>
              );
            })}
          </div>
        </div>
        <a className="to-top" href="#home">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
