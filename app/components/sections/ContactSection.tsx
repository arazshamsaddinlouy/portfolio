import { profile } from "../../data/portfolio";
import ArrowIcon from "../common/ArrowIcon";
import WhatsAppIcon from "../common/WhatsAppIcon";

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
        <div className="contact-actions">
        <a className="button contact-button" href={`mailto:${profile.email}`}>
          Email me <ArrowIcon diagonal />
        </a>
        <a className="button whatsapp-contact" href="https://wa.me/905825517897" target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={21} /> Chat on WhatsApp <ArrowIcon diagonal /></a>
        </div>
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
