import { waLink } from '../config';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true">
        <div className="stars"></div>
        <div className="moon"></div>
        <div className="cloud cloud-1"></div>
        <div className="cloud cloud-2"></div>
        <div className="cloud cloud-3"></div>
        <div className="mountains">
          <div className="mountain mountain-1">
            <div className="snow-cap"></div>
          </div>
          <div className="mountain mountain-2">
            <div className="snow-cap"></div>
          </div>
          <div className="mountain mountain-3">
            <div className="snow-cap"></div>
          </div>
        </div>
        <div className="leaves">
          <div className="leaf"></div>
          <div className="leaf"></div>
          <div className="leaf"></div>
          <div className="leaf"></div>
          <div className="leaf"></div>
        </div>
        <div className="ground"></div>
      </div>

      <div className="hero-content">
        <img src="/logo.png" alt="WildRoot Explorers" className="hero-logo" />
        <div className="hero-eyebrow">Est. 2024 · Weekend Wilderness Trips</div>
        <h1 className="hero-title">
          Wander Wild,<br />
          <span className="gradient-text">Root Deep.</span>
        </h1>
        <p className="hero-sub">
          We are <strong>WildRoot Explorers</strong> — a travel community for the curious,
          the restless and the outdoors-at-heart. Weekend treks, hidden trails and
          campfires under a sky full of stars.
        </p>
        <div className="hero-actions">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Plan Your Trip
            <span aria-hidden="true">→</span>
          </a>
          <a href="#offerings" className="btn btn-ghost">Explore What We Do</a>
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-num">20+</div>
            <div className="hero-stat-lbl">Trails Explored</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">500+</div>
            <div className="hero-stat-lbl">Happy Explorers</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-num">100%</div>
            <div className="hero-stat-lbl">Wild at Heart</div>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll down">
        <span>Scroll</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  );
}
