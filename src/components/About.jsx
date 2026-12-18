export default function About({ hero = {} }) {
  return (
    <section id="about">
      <div className="wrap">
        <div className="sec-head rv">
          <h2>
            A bit <mark>about me</mark>
          </h2>
          <span className="mono">01 / Who</span>
        </div>
        <div className="about">
          <div className="box l rv">
            <p>
              I&apos;m a <b>Senior UI &amp; UI/UX Developer</b> who loves the place where design
              meets code. Over 10+ years, I&apos;ve built interfaces that look sharp, feel
              effortless and scale cleanly.
            </p>
            <p>
              {hero.professionalSummary ||
                'From ReactJS and AngularJS web apps to Ionic mobile experiences and bespoke WordPress sites — I sweat the details: spacing, motion, accessibility and performance.'}
            </p>
            <div className="about-actions">
              <a href="#contact" className="btn dark">
                Work with me →
              </a>
              <a
                href={hero.resumeUrl || '/Vishal_Bansal_Resume.pdf'}
                download="Vishal_Bansal_Resume.pdf"
                className="btn"
              >
                <i className="fas fa-file-pdf" aria-hidden="true"></i> Download Resume
              </a>
            </div>
          </div>

          <div className="box r rv">
            <div className="skill">
              <b>Re</b>ReactJS &amp; modern JavaScript
            </div>
            <div className="skill">
              <b>Ng</b>AngularJS applications
            </div>
            <div className="skill">
              <b>Io</b>Ionic hybrid mobile apps
            </div>
            <div className="skill">
              <b>Wp</b>WordPress themes &amp; plugins
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
