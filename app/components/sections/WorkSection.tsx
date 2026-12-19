"use client";

import Image from "next/image";

import { motion, useReducedMotion } from "motion/react";
import { projects } from "../../data/portfolio";
import ArrowIcon from "../common/ArrowIcon";

export default function WorkSection() {
  const reduced = useReducedMotion();
  return (
    <section className="work section shell" id="work" aria-labelledby="work-title">
      <div className="section-heading work-heading" data-reveal>
        <div><p className="kicker">02 / SELECTED WORK</p><h2 id="work-title">A few things<br />I helped <em>shape.</em></h2></div>
        <p>Selected products and platforms, from payment infrastructure and enterprise applications to cross-platform experiences.</p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <motion.article className={`project-card project-card--${project.tone}`} key={project.name}
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .08 }} transition={{ duration: .5, delay: index % 2 * .07 }}>
            <div className="project-art">
              <div className="project-art-grid" />
              <div className="project-art-topline"><span>SELECTED / {project.number}</span><span>2026 EDITION</span></div>
              <div className="project-art-center">
                {project.image ? <Image src={project.image} alt={`${project.name} brand mark`} width={320} height={320} sizes="(max-width: 700px) 180px, 240px" unoptimized /> : <strong className="project-monogram">{project.monogram}</strong>}
              </div>
              <div className="project-art-decoration" aria-hidden="true"><span /><span /><span /></div>
              <div className="project-art-bottomline"><span>{project.visualLabel}</span><span>↗</span></div>
            </div>
            <div className="project-details">
              <div className="project-title-row"><div><p className="project-category">{project.type}</p><h3>{project.name}</h3></div><span className="project-detail-number">/{project.number}</span></div>
              <p className="project-description">{project.description}</p>
              <div className="project-bottom-row"><ul className="project-stack" aria-label={`${project.name} technologies`}>{project.technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul>
                {project.url ? <a className="project-visit" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.name}`}><ArrowIcon diagonal /></a> : <span className="project-private">CASE STUDY · PRIVATE WORK</span>}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      <p className="projects-privacy-note">Selected descriptions cover my engineering contributions. Private source code, internal financial information and client data are intentionally not published.</p>
    </section>
  );
}
