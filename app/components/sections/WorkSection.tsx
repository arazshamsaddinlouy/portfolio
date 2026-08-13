import Image from "next/image";
import { projects } from "../../data/portfolio";
import ArrowIcon from "../common/ArrowIcon";

export default function WorkSection() {
  return (
    <section className="work shell section" id="work" aria-labelledby="work-title">
      <div className="section-heading" data-reveal>
        <p className="kicker">Selected work</p>
        <h2 id="work-title">Products made for real people and real scale.</h2>
        <p>From AI-powered property discovery to high-trust financial experiences.</p>
      </div>
      <div className="project-list">
        {projects.map((project) => (
          <article className="project" key={project.name} data-reveal>
            <div className={`project-visual ${project.tone}`}>
              <span className="project-number">{project.number}</span>
              <Image
                src={project.image}
                alt=""
                width={190}
                height={90}
                className="project-logo"
              />
              <span className="project-type">{project.type}</span>
            </div>
            <div className="project-copy">
              <div>
                <p className="kicker">{project.type}</p>
                <h3>{project.name}</h3>
              </div>
              <p>{project.description}</p>
              <ul aria-label={`${project.name} technologies`}>
                {project.technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${project.name} website`}
              >
                View live project <ArrowIcon diagonal />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
