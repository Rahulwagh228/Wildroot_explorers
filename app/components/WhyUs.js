const reasons = [
  { num: '01', title: 'Small Groups', desc: 'We cap our trips so every traveller gets attention and space to breathe.' },
  { num: '02', title: 'Local Guides', desc: 'People who grew up around the trails — stories you won&apos;t find on Google.' },
  { num: '03', title: 'Safety First', desc: 'Briefings, gear checks and trained leads on every single trail.' },
  { num: '04', title: 'Honest Pricing', desc: 'No hidden costs. Transparent breakdown for every trip we run.' },
  { num: '05', title: 'Solo Friendly', desc: 'Travelling alone? You&apos;ll leave with a group of new friends.' },
  { num: '06', title: 'Eco Conscious', desc: 'Leave-no-trace ethics on every trip — we love the wild as much as you do.' },
];

export default function WhyUs() {
  return (
    <section className="why" id="why">
      <div className="container">
        <span className="section-tag reveal">Why WildRoot</span>
        <h2 className="section-title reveal reveal-delay-1">
          A travel group that <span className="accent">actually gets it.</span>
        </h2>
        <p className="section-sub reveal reveal-delay-2">
          We&apos;re explorers first, organisers second. That changes everything about how we plan a trip.
        </p>

        <div className="why-grid">
          {reasons.map((r, i) => (
            <div key={r.num} className={`why-item reveal reveal-delay-${(i % 4) + 1}`}>
              <div className="why-num">{r.num}</div>
              <h4>{r.title}</h4>
              <p dangerouslySetInnerHTML={{ __html: r.desc }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
