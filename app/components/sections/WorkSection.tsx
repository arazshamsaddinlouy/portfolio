"use client";

import { motion, useReducedMotion } from "motion/react";
import { projects } from "../../data/portfolio";
import ArrowIcon from "../common/ArrowIcon";

export default function WorkSection() {
  const reduced = useReducedMotion();
  return (
    <section className="work shell section" id="work" aria-labelledby="work-title">
      <div className="section-heading work-heading" data-reveal>
        <div><p className="kicker">01 / THE PORTFOLIO</p><h2 id="work-title">Selected <em>work.</em></h2></div>
        <p>A look at the platforms, products and interfaces I help bring to life.</p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <motion.article className={`project-card project-card--${project.tone}`} key={project.name}
            initial={reduced ? false : { opacity: 0, y: 34 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .12 }} transition={{ duration: .65, delay: Math.min(index % 2, 1) * .08 }}>
            <div className="project-art" aria-hidden="true">
              <div className="project-art-grid" />
              <div className="project-art-orbit project-art-orbit-a" />
              <div className="project-art-orbit project-art-orbit-b" />
              <div className="project-art-topline"><span>CASE / {project.number}</span><span>↗</span></div>
              <div className="project-art-center">
                {project.image ? <img src={project.image} alt="" /> : <span className={`project-monogram ${project.name === "A-GOS" ? "agos-wordmark" : ""}`}>{project.monogram}</span>}
              </div>
              <div className="project-art-bottomline"><span>{project.visualLabel}</span><span>© 2026</span></div>
            </div>
            <div className="project-details">
              <div className="project-title-row"><div><p className="project-category">{project.type}</p><h3>{project.name}</h3></div><span className="project-detail-number">{project.number} / {String(projects.length).padStart(2,"0")}</span></div>
              <p className="project-description">{project.description}</p>
              <div className="project-bottom-row"><ul className="project-stack" aria-label={`${project.name} technologies`}>{project.technologies.map(t => <li key={t}>{t}</li>)}</ul>
              {project.url ? <a className="project-visit" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.name}`}><ArrowIcon diagonal /></a> : <span className="project-private">Private project</span>}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
