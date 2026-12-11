export default function Expertise({ expertise }) {
  return (
    <section id="expertise" className="expertise section">
        <div className="container">
            <div className="section-parallax-head" data-parallax="-0.035">
              <div className="section-header reveal">
                  <span className="section-eyebrow">01 / Capabilities</span>
                  <h2 className="section-title">Core <span className="text-gradient">Expertise</span></h2>
                  <p className="section-subtitle">A modern multidisciplinary stack spanning UI/UX design, front-end engineering, and WordPress solutions.</p>
              </div>
            </div>
            <div className="services-grid">
                {expertise.map(exp => (
                  <div key={exp.id} className="service-card glass-card reveal">
                      <div className="service-icon"><i className={exp.icon}></i></div>
                      <h3>{exp.title}</h3>
                      <p>{exp.description}</p>
                      <ul className="service-list">
                          {exp.skills.map((skill, index) => (
                              <li key={index}><i className="fas fa-check"></i> <span>{skill}</span></li>
                          ))}
                      </ul>
                  </div>
                ))}
            </div>
        </div>
    </section>
  );
}
