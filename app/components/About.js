export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-text">
            <span className="section-tag reveal">Our Story</span>
            <h2 className="section-title reveal reveal-delay-1">
              Born from a love for the <span className="accent">unbeaten path.</span>
            </h2>
            <p className="reveal reveal-delay-2">
              WildRoot Explorers started in 2024 with one simple idea — that the best stories
              are written far away from screens, on muddy trails and around crackling fires.
              We are a community of weekend wanderers turning every Friday evening into an adventure.
            </p>
            <p className="reveal reveal-delay-3">
              Whether it&apos;s a sunrise from a misty ridge, a midnight conversation under
              the Milky Way or a quiet riverside breakfast — we craft trips that pull you out
              of your routine and root you back to nature.
            </p>
            <p className="reveal reveal-delay-4">
              No tourist traps. No rushed itineraries. Just small groups, local guides,
              and the wild — exactly how it was meant to be experienced.
            </p>
          </div>

          <div className="about-visual reveal reveal-delay-2">
            <div className="about-logo-frame">
              <img src="/logo.png" alt="WildRoot Explorers crest" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
