import Image from "next/image";
import { metrics, profile } from "../../data/portfolio";
import ArrowIcon from "../common/ArrowIcon";

export default function HeroSection() {
  const github = profile.socialLinks.find((link) => link.label === "GitHub");

  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="status-dot" /> {profile.role} · Türkiye
        </p>
        <h1 id="hero-title">
          Frontends built to stay <em>fast</em> as products grow.
        </h1>
        <p className="hero-lede">
          I turn complex product requirements into clear, accessible and
          maintainable digital experiences—across React, Next.js, Angular and Vue.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#experience">
            Explore my experience <ArrowIcon />
          </a>
          {github && (
            <a className="text-link" href={github.href} target="_blank" rel="noreferrer">
              {github.label} <ArrowIcon diagonal />
            </a>
          )}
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

      <div className="portrait-composition" aria-label={`Portrait of ${profile.name}`}>
        <div className="portrait-orbit portrait-orbit-one" />
        <div className="portrait-orbit portrait-orbit-two" />
        <div className="portrait-frame">
          <Image
            src={profile.portrait}
            alt={`Illustrated portrait of ${profile.name}`}
            fill
            priority
            sizes="(max-width: 1000px) 74vw, 390px"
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
