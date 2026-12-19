import Image from "next/image";
import { education } from "../../data/portfolio";
import ArrowIcon from "../common/ArrowIcon";

export default function EducationSection() {
  return (
    <section
      className="education shell"
      id="education"
      aria-labelledby="education-title"
      data-reveal
    >
      <div className="education-brand">
        <p className="kicker">Education</p>
        <Image
          src={education.logo}
          alt={`${education.university} logo`}
          width="540"
          height="126"
        />
      </div>
      <div className="education-content">
        <p className="education-date">{education.period}</p>
        <h2 id="education-title">{education.degree}</h2>
        <p>
          {education.field} · {education.university}
        </p>
      </div>
      <a
        className="education-link"
        href={education.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`Visit ${education.university} website`}
      >
        <ArrowIcon diagonal />
      </a>
    </section>
  );
}
