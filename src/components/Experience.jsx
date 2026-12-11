export default function Experience({ experience, hero }) {
  const jobs = experience?.jobs || [];
  const education = experience?.education || [];
  const certifications = experience?.certifications || [];
  const volunteering = experience?.volunteering || [];
  const declaration = experience?.declaration;

  return (
    <section id="experience" className="section">
        <div className="container">
            <div className="section-parallax-head" data-parallax="-0.035">
              <div className="section-header reveal">
                  <span className="section-eyebrow">02 / Career Journey</span>
                  <h2 className="section-title">Professional <span className="text-gradient">Experience</span></h2>
                  <p className="section-subtitle">10+ years of building responsive web applications and user-centered experiences.</p>
              </div>
            </div>

            {hero?.professionalSummary && (
              <div className="objective-banner glass-card reveal">
                  <div className="objective-banner-head">
                    <h3><i className="fas fa-user-check text-gradient"></i> Professional Summary</h3>
                    <a
                      href={hero.resumeUrl || '/Vishal_Bansal_Resume.pdf'}
                      download="Vishal_Bansal_Resume.pdf"
                      className="btn-compact"
                    >
                      <i className="fas fa-file-pdf"></i> Download Resume
                    </a>
                  </div>
                  <p>{hero.professionalSummary}</p>
              </div>
            )}

            <div className="experience-list">
                {jobs.map(job => (
                  <div key={job.id} className="experience-item glass-card reveal">
                      <div className="experience-header">
                          <h3>{job.title}</h3>
                          <span className="experience-date">{job.date}</span>
                      </div>
                      <h4>{job.company}</h4>
                      {job.bullets && job.bullets.length > 0 && (
                        <ul>
                            {job.bullets.map((bullet, idx) => (
                                <li key={idx}>{bullet}</li>
                            ))}
                        </ul>
                      )}
                  </div>
                ))}
            </div>

            <div className="section-header reveal" style={{marginTop: '5rem'}}>
                <h2 className="section-title">Education & <span className="text-gradient">Activities</span></h2>
            </div>

            <div className="services-grid" style={{marginBottom: '2.5rem'}}>
                <div className="service-card glass-card reveal">
                    <div className="service-icon"><i className="fas fa-graduation-cap"></i></div>
                    <h3>Education</h3>
                    <div>
                      {education.map(edu => (
                        <div key={edu.id} className="edu-item">
                          <div className="edu-item-header">
                            <p className="edu-title">{edu.title}</p>
                            {edu.year && (
                              <div className="edu-meta">
                                <span className="edu-badge">{edu.year}</span>
                              </div>
                            )}
                          </div>
                          <p className="edu-school">{edu.school}</p>
                        </div>
                      ))}
                    </div>

                    {certifications.length > 0 && (
                      <>
                        <h3 style={{marginTop: '2rem'}}>Certifications</h3>
                        <ul className="service-list">
                          {certifications.map(cert => (
                            <li key={cert.id}><i className="fas fa-certificate"></i> <span>{cert.title}</span></li>
                          ))}
                        </ul>
                      </>
                    )}
                </div>

                <div className="service-card glass-card reveal">
                    <div className="service-icon"><i className="fas fa-hands-helping"></i></div>
                    <h3>Additional Activities</h3>
                    {volunteering.map(vol => (
                      <div key={vol.id}>
                        <p style={{fontWeight: 600, color: 'var(--text-primary)', margin: 0}}>{vol.title}</p>
                        <p style={{margin: '0.25rem 0 0'}}>{vol.organization}</p>
                        {vol.bullets && vol.bullets.length > 0 && (
                          <ul className="service-list" style={{marginTop: '1.5rem'}}>
                              {vol.bullets.map((b, idx) => (
                                <li key={idx}><i className="fas fa-heart" style={{fontSize: '0.8rem'}}></i> <span>{b}</span></li>
                              ))}
                          </ul>
                        )}
                      </div>
                    ))}
                </div>
            </div>

            {declaration && (
              <div className="personal-card glass-card reveal" style={{padding: '2rem 3rem'}}>
                  <div className="declaration-box" style={{marginTop: 0, paddingTop: 0, borderTop: 'none'}}>
                      <span><strong>Declaration:</strong> {declaration}</span>
                      <span className="declaration-sign">— Vishal Bansal</span>
                  </div>
              </div>
            )}
        </div>
    </section>
  );
}
