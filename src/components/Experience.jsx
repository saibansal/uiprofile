export default function Experience({ experience, hero }) {
  const jobs = experience?.jobs || [];
  const education = experience?.education || [];
  const certifications = experience?.certifications || [];
  const volunteering = experience?.volunteering || [];
  const declaration = experience?.declaration;

  return (
    <section id="experience">
      <div className="container">
        <div className="sec-head">
          <span className="eyebrow reveal">04 — Career Journey</span>
          <h2 className="sec-title reveal" style={{ '--d': '0.1s' }}>
            Professional <span className="grad">experience</span>
          </h2>
          <p className="sec-sub reveal" style={{ '--d': '0.2s' }}>
            10+ years of building responsive web applications and user-centered experiences.
          </p>
        </div>

        {hero?.professionalSummary && (
          <div className="spot objective-banner reveal">
            <div className="objective-banner-head">
              <h3>
                <i className="fas fa-user-check grad"></i> Professional Summary
              </h3>
              <a
                href={hero.resumeUrl || '/Vishal_Bansal_Resume.pdf'}
                download="Vishal_Bansal_Resume.pdf"
                className="btn btn-primary btn-sm magnet"
              >
                <i className="fas fa-file-pdf"></i> Download Resume
              </a>
            </div>
            <p>{hero.professionalSummary}</p>
          </div>
        )}

        <div className="experience-list">
          {jobs.map((job) => (
            <div key={job.id} className="spot experience-item reveal">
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

        <div className="sec-head" style={{ marginBottom: '36px' }}>
          <h2 className="sec-title reveal" style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>
            Education &amp; <span className="grad">activities</span>
          </h2>
        </div>

        <div className="edu-grid">
          <div className="spot edu-card reveal">
            <div className="ico">
              <i className="fas fa-graduation-cap"></i>
            </div>
            <h3>Education</h3>
            <div>
              {education.map((edu) => (
                <div key={edu.id} className="edu-item">
                  <div className="edu-item-header">
                    <p className="edu-title">{edu.title}</p>
                    {edu.year && <span className="edu-badge">{edu.year}</span>}
                  </div>
                  <p className="edu-school">{edu.school}</p>
                </div>
              ))}
            </div>

            {certifications.length > 0 && (
              <>
                <h3 style={{ marginTop: '24px' }}>Certifications</h3>
                <ul className="service-list">
                  {certifications.map((cert) => (
                    <li key={cert.id}>
                      <i className="fas fa-certificate"></i>
                      <span>{cert.title}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <div className="spot edu-card reveal" style={{ '--d': '0.1s' }}>
            <div className="ico">
              <i className="fas fa-hands-helping"></i>
            </div>
            <h3>Additional Activities</h3>
            {volunteering.map((vol) => (
              <div key={vol.id}>
                <p style={{ fontWeight: 700, color: 'var(--text)', margin: 0 }}>{vol.title}</p>
                <p style={{ color: 'var(--muted)', margin: '4px 0 0', fontSize: '14px' }}>
                  {vol.organization}
                </p>
                {vol.bullets && vol.bullets.length > 0 && (
                  <ul className="service-list" style={{ marginTop: '18px' }}>
                    {vol.bullets.map((b, idx) => (
                      <li key={idx}>
                        <i className="fas fa-heart"></i>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        {declaration && (
          <div className="spot personal-card reveal">
            <div className="declaration-box">
              <span>
                <strong>Declaration:</strong> {declaration}
              </span>
              <span className="declaration-sign">— Vishal Bansal</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
