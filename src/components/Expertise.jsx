const SERVICES = [
  {
    slot: 's1',
    icon: '💻',
    title: 'Front-End Development',
    description:
      'Pixel-perfect, semantic and fast interfaces with React, Angular and modern CSS.',
  },
  {
    slot: 's2',
    icon: '🎨',
    title: 'UI/UX Design',
    description:
      'Flows, wireframes and high-fidelity UI balancing business goals with user needs.',
  },
  {
    slot: 's3',
    icon: '📱',
    title: 'Mobile Apps',
    description: 'Cross-platform Ionic apps from one codebase.',
  },
  {
    slot: 's4',
    icon: '🌐',
    title: 'WordPress',
    description: 'Custom themes & plugins that are easy to manage.',
  },
  {
    slot: 's5',
    icon: '🧩',
    title: 'Design Systems',
    description: 'Reusable components that keep products consistent.',
  },
  {
    slot: 's6',
    icon: '⚡',
    title: 'Responsive, accessible & fast',
    description:
      'Every build adapts to every screen and follows accessibility best practices.',
    inlineHeading: true,
  },
];

export default function Expertise() {
  return (
    <section id="services">
      <div className="wrap">
        <div className="sec-head rv">
          <h2>
            What I <mark>do best</mark>
          </h2>
          <span className="mono">02 / Services</span>
        </div>

        <div className="svc">
          {SERVICES.map((svc) => (
            <div key={svc.slot} className={`box ${svc.slot} rv`}>
              <em aria-hidden="true">{svc.icon}</em>
              <div>
                <h3 style={svc.inlineHeading ? { margin: '0 0 4px' } : undefined}>
                  {svc.title}
                </h3>
                <p>{svc.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
