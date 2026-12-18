const STACK_ITEMS = [
  'UI Design',
  'Front-End',
  'React',
  'Angular',
  'Ionic',
  'WordPress',
];

export default function Marquee() {
  return (
    <div className="ribbon" aria-hidden="true">
      <div className="tr">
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
