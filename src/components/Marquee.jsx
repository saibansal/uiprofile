const STACK_ITEMS = [
  'ReactJS',
  'Next.js',
  'AngularJS',
  'Ionic 4',
  'WordPress',
  'HTML5 & CSS3',
  'JavaScript',
  'Figma',
  'Adobe XD',
  'UI/UX Design',
  'E-Commerce',
  'Responsive UI',
];

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">
        {STACK_ITEMS.map((item) => (
          <span key={`a-${item}`}>{item}</span>
        ))}
        {STACK_ITEMS.map((item) => (
          <span key={`b-${item}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}
