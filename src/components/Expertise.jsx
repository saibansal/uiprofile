export default function Expertise({ expertise = [] }) {
  const mainCards = expertise.slice(0, 3);
  const slotClasses = ['b1', 'b2', 'b3'];

  return (
    <section id="expertise">
      <div className="container">
        <div className="sec-head">
          <span className="eyebrow reveal">01 — Capabilities</span>
          <h2 className="sec-title reveal" style={{ '--d': '0.1s' }}>
            Everything you need to <span className="grad">design &amp; ship</span>
          </h2>
          <p className="sec-sub reveal" style={{ '--d': '0.2s' }}>
            A modern multidisciplinary stack spanning UI/UX design, front-end engineering, and WordPress solutions.
          </p>
        </div>

        <div className="bento">
          {mainCards.map((exp, idx) => (
            <div
              key={exp.id}
              className={`spot ${slotClasses[idx] || 'b2'} reveal`}
              style={idx > 0 ? { '--d': `${idx * 0.1}s` } : undefined}
            >
              <div>
                <div className="ico">
                  <i className={exp.icon}></i>
                </div>
                <h3>{exp.title}</h3>
                <p>{exp.description}</p>
                <div className="tags">
                  {(exp.skills || []).map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>

              {idx === 0 ? (
                <div className="big-demo" aria-hidden="true">
                  <div className="bars">
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                    <i></i>
                  </div>
                </div>
              ) : (
                <span className="num">
                  {(exp.skills || []).slice(0, 3).join(' · ')}
                </span>
              )}
            </div>
          ))}

          <div className="spot b4 reveal">
            <div>
              <div className="ico">
                <i className="fas fa-shopping-bag"></i>
              </div>
              <h3>E-Commerce</h3>
              <p>High-converting WooCommerce &amp; custom storefronts.</p>
            </div>
          </div>

          <div className="spot b5 reveal" style={{ '--d': '0.1s' }}>
            <div>
              <div className="ico">
                <i className="fas fa-mobile-alt"></i>
              </div>
              <h3>Responsive UI</h3>
              <p>Pixel-accurate layouts across desktop, tablet, and mobile.</p>
            </div>
          </div>

          <div className="spot b6 reveal" style={{ '--d': '0.2s' }}>
            <div>
              <div className="ico">
                <i className="fas fa-bolt"></i>
              </div>
              <h3>Speed &amp; SEO</h3>
              <p>Clean semantic markup, fast loads, and cross-browser QA.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
