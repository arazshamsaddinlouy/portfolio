import { openSourceProjects } from "../../data/portfolio";
import ArrowIcon from "../common/ArrowIcon";

export default function OpenSourceSection() {
  return (
    <section className="open-source section shell" id="open-source" aria-labelledby="oss-title">
      <div className="oss-heading" data-reveal>
        <div>
          <p className="kicker">Open source</p>
          <h2 id="oss-title">Small tools, built to be useful.</h2>
        </div>
        <p>Packages created from real frontend needs and maintained for the Angular community.</p>
      </div>
      <div className="oss-grid">
        {openSourceProjects.map((project) => (
          <article
            className={`oss-card${project.accent ? " accent" : ""}`}
            key={project.name}
            data-reveal
          >
            <span className="package-icon">{project.icon}</span>
            <p className="kicker">{project.category}</p>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div>
              {project.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                  {link.label} <ArrowIcon diagonal />
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
