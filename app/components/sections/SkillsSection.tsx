import { skillGroups } from "../../data/portfolio";

export default function SkillsSection() {
  return (
    <section className="expertise section" id="skills" aria-labelledby="skills-title">
      <div className="shell">
        <div className="expertise-intro" data-reveal>
          <p className="kicker">Skills</p>
          <h2 id="skills-title">Broad enough to see the system. Deep where it matters.</h2>
        </div>
        <div className="skill-groups">
          {skillGroups.map((group, index) => (
            <article className="skill-group" key={group.title} data-reveal>
              <span>0{index + 1}</span>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
