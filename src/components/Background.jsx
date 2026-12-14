export default function Background() {
  return (
    <div className="ambient-bg" aria-hidden="true">
      <div className="bg-parallax-image" data-parallax="-0.14" data-parallax-mode="global"></div>
      <div className="bg-scroll-gradient" data-parallax="-0.07" data-parallax-mode="global"></div>
      <div className="bg-grid-pattern" data-parallax="-0.04" data-parallax-mode="global"></div>

      <div className="parallax-layer" data-parallax="-0.18" data-parallax-mode="global">
        <div className="blob blob-1"></div>
        <span className="tech-glyph tech-glyph-1"><i className="fas fa-desktop"></i> 1440px</span>
        <span className="tech-glyph tech-glyph-2"><i className="fas fa-mobile-alt"></i> 375px</span>
      </div>

      <div className="parallax-layer" data-parallax="0.14" data-parallax-mode="global">
        <div className="blob blob-2"></div>
        <span className="tech-glyph tech-glyph-3">{'{ UI / UX }'}</span>
        <span className="tech-glyph tech-glyph-4">&lt;App /&gt;</span>
      </div>

      <div className="parallax-layer" data-parallax="-0.1" data-parallax-mode="global">
        <div className="blob blob-3"></div>
        <div className="parallax-ring parallax-ring-1"></div>
      </div>

      <div className="parallax-layer" data-parallax="0.16" data-parallax-mode="global">
        <div className="blob blob-4"></div>
        <div className="parallax-ring parallax-ring-2"></div>
      </div>
    </div>
  );
}
