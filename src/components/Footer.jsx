const LABEL_MAP = {
  linkedin: 'LinkedIn',
  whatsapp: 'WhatsApp',
  github: 'GitHub',
  globe: 'Website',
  twitter: 'Twitter',
  instagram: 'Instagram',
  dribbble: 'Dribbble',
  behance: 'Behance',
};

export default function Footer({ socials = {} }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className="wrap foot">
        <span>© {currentYear} Vishal Bansal</span>
        <div className="foot-links">
          {Object.entries(socials || {}).map(([key, url]) => {
            if (!url) return null;
            return (
              <a key={key} href={url} target="_blank" rel="noreferrer">
                {LABEL_MAP[key] || key}
              </a>
            );
          })}
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
