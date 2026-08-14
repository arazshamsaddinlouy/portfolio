import { metrics, profile } from "../../data/portfolio";
import ArrowIcon from "../common/ArrowIcon";
import CodeTyping from "../common/CodeTyping";

export default function HeroSection() {
  const heroSocialLinks = profile.socialLinks.filter(
    (link) => link.label === "LinkedIn" || link.label === "GitHub",
  );

  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <span className="hero-glow" aria-hidden="true" />
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="status-dot" /> Hello, I&apos;m {profile.name}
        </p>
        <h1 id="hero-title">
          I make complex products feel <em>simple.</em>
        </h1>
        <p className="hero-headline">
          Senior Frontend Engineer · React, Next.js, Angular &amp; Vue · TypeScript
          &amp; Web Architecture
        </p>
        <p className="hero-lede">
          For 11+ years, I&apos;ve turned complex product requirements into clear,
          accessible and maintainable digital experiences for high-traffic and
          enterprise products.
        </p>
        <CodeTyping />
        <div className="hero-actions">
          <a className="button button-primary" href="#experience">
            Explore my experience <ArrowIcon />
          </a>
          <div className="hero-socials" aria-label="Social profiles">
            {heroSocialLinks.map((link) => (
              <a
                className="text-link"
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.label} <ArrowIcon diagonal />
              </a>
            ))}
          </div>
        </div>
        <dl className="metrics" aria-label="Professional highlights">
          {metrics.map((metric) => (
            <div key={metric.value}>
              <dt>{metric.value}</dt>
              <dd>
                {metric.lines.map((line, index) => (
                  <span key={line}>
                    {line}
                    {index < metric.lines.length - 1 && <br />}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div
        className="portrait-composition"
        aria-label={`Portrait of ${profile.name}`}
        data-portrait-scene
      >
        <div className="portrait-orbit portrait-orbit-one" />
        <div className="portrait-orbit portrait-orbit-two" />
        <div className="portrait-frame">
          <img
            src={profile.portrait}
            alt={`Stylized professional portrait of ${profile.name}`}
          />
        </div>
        <span className="portrait-label">React · Angular · Vue</span>
        <span className="availability">
          <i /> Open to opportunities
        </span>
      </div>
    </section>
  );
}
