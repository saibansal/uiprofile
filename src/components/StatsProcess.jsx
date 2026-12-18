const STEPS = [
  {
    no: '01',
    title: 'Discover',
    desc: 'Goals, users and constraints first — before a single pixel.',
  },
  {
    no: '02',
    title: 'Design',
    desc: 'Wireframes and UI concepts refined with your feedback.',
  },
  {
    no: '03',
    title: 'Develop',
    desc: 'Clean, tested, responsive code built to scale.',
  },
  {
    no: '04',
    title: 'Deliver',
    desc: 'Launch, handoff and support to keep improving.',
  },
];

export default function StatsProcess() {
  return (
    <section id="process">
      <div className="wrap">
        <div className="sec-head rv">
          <h2>
            How we&apos;ll <mark>work</mark>
          </h2>
          <span className="mono">04 / Process</span>
        </div>

        <div className="proc">
          {STEPS.map((step) => (
            <div key={step.no} className="box rv">
              <big>{step.no}</big>
              <div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
