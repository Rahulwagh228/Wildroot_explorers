const items = [
  {
    icon: '🏔️',
    title: 'Weekend Treks',
    desc: 'Curated 1–2 day treks to hidden ridges, waterfalls and viewpoints near you.',
  },
  {
    icon: '🏕️',
    title: 'Camping Nights',
    desc: 'Tents, bonfires, music and starlit conversations — disconnect to reconnect.',
  },
  {
    icon: '🚌',
    title: 'Group Road Trips',
    desc: 'Pre-planned routes, comfortable rides and pit stops that turn into memories.',
  },
  {
    icon: '🗺️',
    title: 'Offbeat Escapes',
    desc: 'Lesser-known villages, monsoon trails and places no map app shows you.',
  },
  {
    icon: '📸',
    title: 'Photo Walks',
    desc: 'Slow-travel walks led by local guides — perfect for storytellers and photographers.',
  },
  {
    icon: '🤝',
    title: 'Custom Trips',
    desc: 'Planning something for your friends, college batch or office team? We design it for you.',
  },
];

export default function Offerings() {
  return (
    <section className="offerings" id="offerings">
      <div className="container">
        <span className="section-tag reveal">What We Do</span>
        <h2 className="section-title reveal reveal-delay-1">
          Adventures, your <span className="accent">weekends deserve.</span>
        </h2>
        <p className="section-sub reveal reveal-delay-2">
          From sunrise summits to sleepy hill villages — pick a vibe and we&apos;ll handle the rest.
        </p>

        <div className="cards-grid">
          {items.map((it, i) => (
            <div
              key={it.title}
              className={`card reveal reveal-delay-${(i % 4) + 1}`}
            >
              <div className="card-icon" aria-hidden="true">{it.icon}</div>
              <h3>{it.title}</h3>
              <p>{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
