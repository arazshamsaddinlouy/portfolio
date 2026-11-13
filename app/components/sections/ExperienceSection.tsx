import { experiences } from "../../data/portfolio";

export default function ExperienceSection() {
  return (
    <section className="experience section shell" id="experience" aria-labelledby="experience-title">
      <div className="section-heading experience-heading" data-reveal>
        <p className="kicker">Experience</p>
        <h2 id="experience-title">The experience behind the pixels.</h2>
        <p>
          Detailed product work across fintech, marketplaces, media, real estate
          and enterprise systems.
        </p>
      </div>
      <div className="experience-list">
        {experiences.map((item) => (
          <article className="experience-item" key={`${item.company}-${item.period}`} data-reveal>
            <aside>
              <time>{item.period}</time>
              <span>{item.location}</span>
            </aside>
            <div className="experience-role">
              <div className="company-lockup">
                <span className="company-logo">
                  {item.logo ? (
                    <img src={item.logo} alt={`${item.company} logo`} loading="lazy" />
                  ) : (
                    <span className="company-logo-fallback" aria-hidden="true">AG</span>
                  )}
                </span>
                {item.company === "A-GOS" ? <a className="company-name company-link" href="https://a-gos.com/" target="_blank" rel="noopener noreferrer">A·GOS ↗</a> : <p className="company-name">{item.company}</p>}
              </div>
              <h3>{item.role}</h3>
              <p className="experience-summary">{item.summary}</p>
              <ul>
                {item.achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
              <div className="technology-list" aria-label={`${item.company} technologies`}>
                {item.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
