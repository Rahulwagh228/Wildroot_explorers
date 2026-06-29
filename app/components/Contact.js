import { SITE, waLink } from '../config';

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <span className="section-tag reveal">Get In Touch</span>
        <h2 className="section-title reveal reveal-delay-1">
          Ready to <span className="accent">disappear into the wild?</span>
        </h2>
        <p className="section-sub reveal reveal-delay-2" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
          Tell us where your heart wants to wander. We&apos;ll help you find the trail.
        </p>

        <div className="contact-card reveal reveal-delay-3">
          <div className="contact-card-inner">
            <h3 style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)', marginBottom: '12px' }}>
              Drop us a message — we reply fast.
            </h3>
            <p style={{ color: 'rgba(253, 248, 238, 0.7)' }}>
              Got a question, a custom-trip idea or just want to say hi?
              WhatsApp works best — we hang out there.
            </p>

            <div className="contact-actions">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                💬 WhatsApp Us
              </a>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                📷 DM on Instagram
              </a>
            </div>

            <div className="contact-channels">
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">
                <span>📷</span> @wildroot_explorer
              </a>
              <a href={`mailto:${SITE.email}`}>
                <span>✉️</span> {SITE.email}
              </a>
              <span>
                <span>📍</span> Based in {SITE.location}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
