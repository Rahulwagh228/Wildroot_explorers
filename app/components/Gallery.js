const vibes = [
  { cls: 'vibe-1', emoji: '🌲', title: 'Forest Trails', desc: 'Where moss meets memory' },
  { cls: 'vibe-2', emoji: '🔥', title: 'Bonfire Nights', desc: 'Stories under stars' },
  { cls: 'vibe-3', emoji: '🌌', title: 'Camp & Sky', desc: 'Sleep where signals don\'t reach' },
  { cls: 'vibe-4', emoji: '🥾', title: 'Sunrise Climbs', desc: 'First light, fresh legs' },
];

export default function Gallery() {
  return (
    <section className="gallery" id="vibes">
      <div className="container">
        <span className="section-tag reveal">The Vibe</span>
        <h2 className="section-title reveal reveal-delay-1">
          A taste of <span className="accent">what awaits.</span>
        </h2>
        <p className="section-sub reveal reveal-delay-2">
          Real moments from real trips. Add yourself to the next chapter.
        </p>

        <div className="vibe-grid">
          {vibes.map((v, i) => (
            <div key={v.title} className={`vibe ${v.cls} reveal reveal-delay-${(i % 4) + 1}`}>
              <span className="vibe-emoji" aria-hidden="true">{v.emoji}</span>
              <div className="vibe-content">
                <h4>{v.title}</h4>
                <p>{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
