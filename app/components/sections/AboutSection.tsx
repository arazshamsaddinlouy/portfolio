import { principles } from "../../data/portfolio";

export default function AboutSection() {
  return (
    <section className="about-preview section" id="about" aria-labelledby="about-title">
      <div className="shell about-grid" data-reveal>
        <p className="kicker">How I work</p>
        <div>
          <h2 id="about-title">Engineering with product sense.</h2>
          <p className="about-intro">
            I care about the part users see and the systems teams rely on. That
            means thoughtful interfaces, pragmatic architecture and a codebase
            that remains easy to change.
          </p>
          <div className="principles">
            {principles.map((principle) => (
              <div key={principle.number}>
                <span>{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
