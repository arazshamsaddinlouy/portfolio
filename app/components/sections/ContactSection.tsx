import { profile } from "../../data/portfolio";
import ArrowIcon from "../common/ArrowIcon";

export default function ContactSection() {
  return (
    <section className="contact-wrap shell" id="contact" aria-labelledby="contact-title">
      <div className="contact-panel" data-reveal>
        <p className="kicker">Start a conversation</p>
        <h2 id="contact-title">Let’s build something remarkable.</h2>
        <p>
          I’m based in Türkiye and open to senior frontend roles, remote
          collaborations and products worth caring about.
        </p>
        <a className="button contact-button" href={`mailto:${profile.email}`}>
          {profile.email} <ArrowIcon diagonal />
        </a>
        <div className="contact-meta">
          <span>
            {profile.location} · {profile.timezone}
          </span>
          <div>
            {profile.socialLinks.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
