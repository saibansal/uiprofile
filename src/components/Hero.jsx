export default function Hero({ hero }) {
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

    const socials = hero.socials || {};

    return (
        <header id="home" className="hero">
            <div className="container hero-container">
                <div className="hero-parallax-text" data-parallax="0.06" data-parallax-mode="global">
                <div className="hero-content reveal">
                    <div className="hero-pill">
                        <span className="status-dot"></span>
                        <span>Available for UI/UX &amp; Front-End Roles · Mohali, Punjab</span>
                    </div>
                    <p className="subtitle">{hero.subtitle}</p>
                    <h1 className="title">
                        <span className="text-gradient">{hero.titlePrefix}</span><br />
                        {hero.titleSuffix}
                    </h1>
                    <p className="description">
                        {hero.description}
                    </p>
                    <div className="hero-cta">
                        <a href="#work" className="btn btn-primary">
                          View Projects <i className="fas fa-arrow-right"></i>
                        </a>
                        <a
                          href={hero.resumeUrl || '/Vishal_Bansal_Resume.pdf'}
                          download="Vishal_Bansal_Resume.pdf"
                          className="btn btn-resume"
                        >
                          <i className="fas fa-download"></i> Download Resume
                        </a>
                        <a href="#contact" className="btn btn-outline">
                          Contact Me
                        </a>
                        <div className="social-links">
                            {Object.entries(socials).map(([key, url]) => {
                                if (url) {
                                    return (
                                      <a
                                        key={key}
                                        href={url}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={key}
                                        title={key}
                                        className={`social-${key}`}
                                      >
                                        <i className={iconMap[key] || 'fas fa-link'}></i>
                                      </a>
                                    );
                                }
                                return null;
                            })}
                        </div>
                    </div>
                </div>
                </div>

                <div className="hero-visual" data-parallax="-0.09" data-parallax-mode="global">
                    <div className="glass-card profile-card reveal reveal-scale">
                        <div className="card-content">
                            <div className="badge-parallax badge-parallax-react" data-parallax="-0.15" data-parallax-mode="global">
                              <div className="skill-badge react" title="ReactJS"><i className="fab fa-react"></i></div>
                            </div>
                            <div className="badge-parallax badge-parallax-wp" data-parallax="-0.11" data-parallax-mode="global">
                              <div className="skill-badge wp" title="WordPress"><i className="fab fa-wordpress"></i></div>
                            </div>
                            <div className="badge-parallax badge-parallax-figma" data-parallax="-0.18" data-parallax-mode="global">
                              <div className="skill-badge figma" title="Figma"><i className="fab fa-figma"></i></div>
                            </div>
                            <div className="profile-image-placeholder">
                                {hero.profileImage ? (
                                    <img
                                      src={hero.profileImage}
                                      alt="Vishal Bansal"
                                      className="profile-avatar-img"
                                    />
                                ) : (
                                    <i className="fas fa-user-tie"></i>
                                )}
                            </div>
                            <h3>{hero.cardTitle || 'Senior UI / UX Dev'}</h3>
                            <p className="profile-exp-tag">{hero.yearsExperience} Years Experience</p>

                            <div className="bento-mini-stats">
                                <div className="bento-mini-stat">
                                    <strong>{hero.yearsExperience}</strong>
                                    <span>Years Exp</span>
                                </div>
                                <div className="bento-mini-stat">
                                    <strong>UI / UX</strong>
                                    <span>Figma · XD</span>
                                </div>
                                <div className="bento-mini-stat">
                                    <strong>Web Dev</strong>
                                    <span>React · WP</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
