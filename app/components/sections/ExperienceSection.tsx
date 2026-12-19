import Image from "next/image";
import { experiences } from "../../data/portfolio";

export default function ExperienceSection() {
  return (
    <section className="experience section shell" id="experience" aria-labelledby="experience-title">
      <div className="section-heading experience-heading" data-reveal>
        <div><p className="kicker">03 / THE JOURNEY</p><h2 id="experience-title">Experience with<br /><em>ownership.</em></h2></div>
        <p>Hands-on engineering leadership, long-running enterprise work, and focused project engagements.</p>
      </div>
      <div className="experience-list">
        {experiences.map((item, index) => (
          <article className="experience-item" key={`${item.company}-${item.period}`} data-reveal>
            <aside><span className="experience-item-index">{String(index + 1).padStart(2,"0")}</span><time>{item.period}</time><span>{item.location}</span></aside>
            <div className="experience-role">
              <div className="company-lockup"><span className="company-logo">
                {item.logo ? <Image src={item.logo} alt={`${item.company} logo`} width={96} height={96} sizes="96px" unoptimized /> : <span className="company-logo-fallback">{item.company.slice(0,2)}</span>}
              </span><span className="company-name">{item.company}</span></div>
              <h3>{item.role}</h3>
              <p className="experience-summary">{item.summary}</p>
              <ul>{item.achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul>
              <div className="technology-list" aria-label={`${item.company} technologies`}>{item.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
