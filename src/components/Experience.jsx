export default function Experience({ experience = {} }) {
  const jobs = experience?.jobs || [];
  const education = experience?.education || [];
  const certifications = experience?.certifications || [];
  const volunteering = experience?.volunteering || [];

  return (
    <section id="experience">
      <div className="wrap">
        <div className="sec-head rv">
          <h2>
            Career <mark>journey</mark>
          </h2>
          <span className="mono">05 / Experience</span>
        </div>

        <div className="exp-list">
          {jobs.map((job) => (
            <article key={job.id} className="box exp-card rv">
              <div className="exp-top">
                <h3>{job.title}</h3>
                {job.date && <span className="exp-date">{job.date}</span>}
              </div>
              <div className="exp-company">{job.company}</div>
              {job.bullets && job.bullets.length > 0 && (
                <ul className="exp-bullets">
                  {job.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>

        <div className="edu-grid">
          <div className="box edu-box rv">
            <h3>Education &amp; Certifications</h3>
            <div className="edu-list">
              {education.map((edu) => (
                <div key={edu.id} className="edu-row">
                  <div>
                    <strong>{edu.title}</strong>
                    <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>{edu.school}</div>
                  </div>
                  {edu.year && <span className="exp-date">{edu.year}</span>}
                </div>
              ))}
              {certifications.map((cert) => (
                <div key={`cert-${cert.id}`} className="edu-row">
                  <div>
                    <strong>{cert.title}</strong>
                  </div>
                  <span className="exp-date">Certified</span>
                </div>
              ))}
            </div>
          </div>

          <div className="box edu-box rv">
            <h3>Community &amp; Volunteering</h3>
            <div className="edu-list">
              {volunteering.map((vol) => (
                <div key={vol.id} className="edu-row" style={{ alignItems: 'flex-start', flexDirection: 'column' }}>
                  <div>
                    <strong>{vol.title}</strong>
                    <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>{vol.organization}</div>
                  </div>
                  {vol.bullets && vol.bullets.length > 0 && (
                    <ul className="exp-bullets" style={{ marginTop: '6px' }}>
                      {vol.bullets.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
