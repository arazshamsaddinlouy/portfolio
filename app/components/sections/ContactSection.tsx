import { profile } from "../../data/portfolio";
import ArrowIcon from "../common/ArrowIcon";
import WhatsAppIcon from "../common/WhatsAppIcon";

export default function ContactSection() {
  return (
    <section className="contact-wrap shell" id="contact" aria-labelledby="contact-title">
      <div className="contact-panel" data-reveal>
        <div className="contact-orb contact-orb-one" aria-hidden="true" /><div className="contact-orb contact-orb-two" aria-hidden="true" />
        <div className="contact-copy">
          <p className="kicker"><span className="status-dot" /> OPEN TO THE RIGHT OPPORTUNITY</p>
          <h2 id="contact-title">Have a challenge<br />worth <em>building?</em></h2>
          <p>I&apos;m based in Antalya, Türkiye and interested in Senior Frontend, Frontend Lead and frontend-focused software engineering opportunities. Let&apos;s talk about your team and your product.</p>
          <div className="contact-actions">
            <a className="button contact-button" href={`mailto:${profile.email}`}>Email me <ArrowIcon diagonal /></a>
            <a className="button whatsapp-contact" href="https://wa.me/905825517897" target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={20} /> WhatsApp · +90 582 551 7897 <ArrowIcon diagonal /></a>
          </div>
          <div className="contact-meta"><span>{profile.location} · {profile.timezone}</span><div>{profile.socialLinks.filter(l=>l.label!=="Portfolio").map((link)=><a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>)}</div></div>
        </div>
      </div>
    </section>
  );
}
