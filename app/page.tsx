import PortfolioHeader from "./components/PortfolioHeader";
import ScrollEffects from "./components/ScrollEffects";
import Image from "next/image";

const projects = [
  {
    number: "01",
    name: "ProptIQ",
    type: "AI real estate platform",
    description:
      "An AI-powered property experience that helps buyers and investors evaluate Australian real estate by budget, preferences and long-term goals.",
    technologies: ["Angular", "TypeScript", "SSR", "RxJS"],
    image: "/images/logo/ProptIQ.svg",
    url: "https://dev.proptiq.com.au",
    tone: "forest",
  },
  {
    number: "02",
    name: "TalaeShow",
    type: "Precious metals trading",
    description:
      "A gold and silver trading platform engineered from the ground up with a scalable React architecture and a clear, responsive trading experience.",
    technologies: ["React", "Redux", "TypeScript", "REST APIs"],
    image: "/images/logo/TalaeiShow.svg",
    url: "https://talaeshow.com",
    tone: "bronze",
  },
  {
    number: "03",
    name: "Ergo Raffle",
    type: "Crowdfunding & raffle",
    description:
      "A modern crowdfunding and raffle product with responsive interfaces, real-time workflows and reliable backend integrations.",
    technologies: ["React", "JavaScript", "SCSS", "REST APIs"],
    image: "/images/logo/ErgoRaffle.png",
    url: "https://ergoraffle.com",
    tone: "slate",
  },
];

const experience = [
  {
    period: "Dec 2020 — Jul 2026",
    role: "Senior Frontend Engineer",
    company: "Informatics Services Corporation",
    location: "Tehran, Iran",
    summary:
      "Delivered enterprise products for banking, clearing, recruitment and internal operations across multiple frontend stacks.",
    achievements: [
      "Architected the Asian Clearing Union’s public, B2B and administration experiences with React, TypeScript, Tailwind CSS, Redux, Zustand and Ant Design.",
      "Modernized HR, payroll and back-office systems with Angular, Vue and Node.js while creating reusable foundations shared across product teams.",
      "Built a full recruitment platform with React, Sass, Node.js and Express, contributed to React Native products and mentored engineers through reviews and technical guidance.",
    ],
    technologies: [
      "React",
      "Angular",
      "Vue",
      "TypeScript",
      "Node.js",
      "React Native",
    ],
  },
  {
    period: "Nov 2019 — Nov 2020",
    role: "Senior Frontend Engineer",
    company: "Sheypoor",
    location: "Tehran, Iran",
    summary:
      "Worked on a large-scale marketplace serving millions of users, with a focus on trusted transactions and frontend performance.",
    achievements: [
      "Built the secure payment workflow using JavaScript, jQuery and Knockout.js, translating sensitive transaction steps into a clear user journey.",
      "Improved production performance by optimizing bundle sizes and assets and introducing reliable minification and delivery practices.",
      "Maintained and refactored legacy modules while collaborating with product, backend and QA teams on high-traffic releases.",
    ],
    technologies: [
      "JavaScript",
      "jQuery",
      "Knockout.js",
      "SCSS",
      "Performance",
    ],
  },
  {
    period: "Sep 2018 — Sep 2019",
    role: "Senior Angular / React / Vue Developer",
    company: "Pooya Co.",
    location: "Tehran, Iran",
    summary:
      "Helped a startup team turn a localized social-product concept into a responsive, map-enabled platform.",
    achievements: [
      "Architected a localized social platform with Angular and built real-time interactive modules using Google Maps APIs.",
      "Developed a Vue-based administration dashboard for searching, editing and moderating multiple content types.",
      "Created reusable interface patterns across React, Angular, Vue and Nuxt while working closely with design and backend teams.",
    ],
    technologies: ["Angular", "React", "Vue", "Nuxt", "Google Maps", "RxJS"],
  },
  {
    period: "Apr 2018 — Sep 2018",
    role: "React Developer",
    company: "Digikala",
    location: "Tehran, Iran",
    summary:
      "Contributed to internal products for the Middle East’s largest e-commerce company.",
    achievements: [
      "Helped the frontend team rewrite search experiences used across a large and complex e-commerce ecosystem.",
      "Built a React financial dashboard that converted large spreadsheet workflows into a structured digital process.",
      "Created reusable class-based React components and worked with product owners and backend engineers in an Agile delivery cycle.",
    ],
    technologies: ["React", "Redux", "JavaScript", "SCSS", "Agile"],
  },
  {
    period: "Jan 2016 — Jul 2018",
    role: "Angular Developer",
    company: "Telewebion",
    location: "Tehran, Iran",
    summary:
      "Built and evolved video-on-demand experiences for a high-traffic media platform.",
    achievements: [
      "Developed recommendation streams, featured-video sliders and reusable VOD modules with AngularJS.",
      "Migrated legacy AngularJS experiences to Angular with server-side rendering, improving SEO, maintainability and perceived performance.",
      "Delivered multiple streaming products, including child-focused VOD platforms, with responsive and cross-browser behavior.",
    ],
    technologies: ["Angular", "AngularJS", "TypeScript", "SSR", "RxJS", "VOD"],
  },
  {
    period: "Jan 2015 — Jan 2016",
    role: "JavaScript Developer",
    company: "GSM",
    location: "Tehran, Iran",
    summary:
      "Rebuilt a deprecated publication website into a modern, maintainable frontend.",
    achievements: [
      "Converted the legacy website into a new responsive experience using JavaScript, jQuery, HTML5 and CSS3.",
      "Created reusable interface elements and integrated frontend pages with existing content and backend services.",
      "Improved browser consistency, usability and maintainability through systematic refactoring.",
    ],
    technologies: ["JavaScript", "jQuery", "HTML5", "CSS3", "SCSS"],
  },
];

const skillGroups = [
  {
    title: "Frontend engineering",
    items: [
      "React",
      "Next.js",
      "Angular",
      "Vue",
      "Nuxt",
      "TypeScript",
      "React Native",
    ],
  },
  {
    title: "State & interface",
    items: [
      "Redux",
      "Zustand",
      "NgRx",
      "Pinia",
      "RxJS",
      "Tailwind CSS",
      "Ant Design",
    ],
  },
  {
    title: "Architecture & quality",
    items: [
      "SSR / SSG",
      "Design systems",
      "Core Web Vitals",
      "WCAG",
      "Jest",
      "Vitest",
      "Cypress",
    ],
  },
  {
    title: "Backend & delivery",
    items: [
      "Node.js",
      "Express",
      "NestJS",
      "PostgreSQL",
      "Docker",
      "Azure",
      "CI/CD",
    ],
  },
];

const signals = [
  { label: "Experience", value: "11+ years" },
  { label: "Core stack", value: "React · Angular · Vue" },
  { label: "Focus", value: "Architecture & performance" },
  { label: "Based in", value: "Türkiye · UTC+3" },
  { label: "Availability", value: "Remote & relocation" },
];

const Arrow = ({ diagonal = false }: { diagonal?: boolean }) => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    {diagonal ? (
      <path d="M5 15 15 5m-8 0h8v8" />
    ) : (
      <path d="M3 10h14m-5-5 5 5-5 5" />
    )}
  </svg>
);

export default function Home() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Araz Shamsaddinlouy",
    url: "https://araz-portfolio.arazshamsaddinlouy.chatgpt.site",
    image:
      "https://araz-portfolio.arazshamsaddinlouy.chatgpt.site/images/profile.jpg",
    jobTitle: "Senior Frontend Engineer",
    description:
      "Senior Frontend Engineer with more than 11 years of experience building scalable web products.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Antalya",
      addressCountry: "TR",
    },
    sameAs: [
      "https://linkedin.com/in/araz-shams",
      "https://github.com/arazshamsaddinlouy",
      "https://stackoverflow.com/users/4877606/araz-shamsaddinlouy",
    ],
    knowsAbout: [
      "React",
      "Next.js",
      "Angular",
      "Vue.js",
      "TypeScript",
      "Frontend Architecture",
      "Web Performance",
      "Design Systems",
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Birmingham",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <ScrollEffects />
      <PortfolioHeader />

      <main id="top">
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" /> Senior Frontend Engineer · Türkiye
            </p>
            <h1 id="hero-title">
              Frontends built to stay <em>fast</em> as products grow.
            </h1>
            <p className="hero-lede">
              I turn complex product requirements into clear, accessible and
              maintainable digital experiences—across React, Next.js, Angular
              and Vue.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#experience">
                Explore my experience <Arrow />
              </a>
              <a
                className="text-link"
                href="https://github.com/arazshamsaddinlouy"
                target="_blank"
                rel="noreferrer"
              >
                GitHub <Arrow diagonal />
              </a>
            </div>
            <dl className="metrics" aria-label="Professional highlights">
              <div>
                <dt>11+</dt>
                <dd>
                  Years building
                  <br />
                  digital products
                </dd>
              </div>
              <div>
                <dt>6</dt>
                <dd>
                  Product teams
                  <br />
                  and industries
                </dd>
              </div>
              <div>
                <dt>2</dt>
                <dd>
                  Open-source
                  <br />
                  Angular packages
                </dd>
              </div>
            </dl>
          </div>

          <div
            className="portrait-composition"
            aria-label="Portrait of Araz Shamsaddinlouy"
          >
            <div className="portrait-orbit portrait-orbit-one" />
            <div className="portrait-orbit portrait-orbit-two" />
            <div className="portrait-frame">
              <Image
                src="/images/profile.jpg"
                alt="Illustrated portrait of Araz Shamsaddinlouy"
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

        <section className="signal-rail" aria-label="Professional highlights">
          <div className="signal-track">
            {[...signals, ...signals].map((signal, index) => (
              <article
                className="signal-card"
                key={`${signal.label}-${index}`}
                aria-hidden={index >= signals.length}
              >
                <span className="signal-pulse" />
                <div>
                  <small>{signal.label}</small>
                  <strong>{signal.value}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="expertise section"
          id="skills"
          aria-labelledby="skills-title"
        >
          <div className="shell">
            <div className="expertise-intro" data-reveal>
              <p className="kicker">Skills</p>
              <h2 id="skills-title">
                Broad enough to see the system. Deep where it matters.
              </h2>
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

        <section
          className="experience section shell"
          id="experience"
          aria-labelledby="experience-title"
        >
          <div className="section-heading experience-heading" data-reveal>
            <p className="kicker">Experience</p>
            <h2 id="experience-title">
              A decade of shipping, learning and leading.
            </h2>
            <p>
              Detailed product work across fintech, marketplaces, media, real
              estate and enterprise systems.
            </p>
          </div>
          <div className="experience-list">
            {experience.map((item) => (
              <article
                className="experience-item"
                key={`${item.company}-${item.period}`}
                data-reveal
              >
                <aside>
                  <time>{item.period}</time>
                  <span>{item.location}</span>
                </aside>
                <div className="experience-role">
                  <p>{item.company}</p>
                  <h3>{item.role}</h3>
                  <p>{item.summary}</p>
                  <ul>
                    {item.achievements.map((achievement) => (
                      <li key={achievement}>{achievement}</li>
                    ))}
                  </ul>
                  <div
                    className="technology-list"
                    aria-label={`${item.company} technologies`}
                  >
                    {item.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="work shell section"
          id="work"
          aria-labelledby="work-title"
        >
          <div className="section-heading" data-reveal>
            <p className="kicker">Selected work</p>
            <h2 id="work-title">
              Products made for real people and real scale.
            </h2>
            <p>
              From AI-powered property discovery to high-trust financial
              experiences.
            </p>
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
                    View live project <Arrow diagonal />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="about-preview section"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="shell about-grid" data-reveal>
            <p className="kicker">How I work</p>
            <div>
              <h2 id="about-title">Engineering with product sense.</h2>
              <p className="about-intro">
                I care about the part users see and the systems teams rely on.
                That means thoughtful interfaces, pragmatic architecture and a
                codebase that remains easy to change.
              </p>
              <div className="principles">
                <div>
                  <span>01</span>
                  <h3>Clarity first</h3>
                  <p>
                    Make complex workflows feel obvious without hiding their
                    power.
                  </p>
                </div>
                <div>
                  <span>02</span>
                  <h3>Built to evolve</h3>
                  <p>
                    Create reusable foundations that support products as they
                    grow.
                  </p>
                </div>
                <div>
                  <span>03</span>
                  <h3>Measured quality</h3>
                  <p>
                    Balance performance, accessibility and maintainability from
                    day one.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="open-source section shell"
          id="open-source"
          aria-labelledby="oss-title"
        >
          <div className="oss-heading" data-reveal>
            <div>
              <p className="kicker">Open source</p>
              <h2 id="oss-title">Small tools, built to be useful.</h2>
            </div>
            <p>
              Packages created from real frontend needs and maintained for the
              Angular community.
            </p>
          </div>
          <div className="oss-grid">
            <article className="oss-card" data-reveal>
              <span className="package-icon">npm</span>
              <p className="kicker">Angular · TypeScript</p>
              <h3>ngx-angular-datepicker</h3>
              <p>
                A modern Persian (Jalali) datepicker with localization, theme
                customization and a clean Angular API.
              </p>
              <div>
                <a
                  href="https://github.com/arazshamsaddinlouy/ngx-persian-datepicker"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <Arrow diagonal />
                </a>
                <a
                  href="https://www.npmjs.com/package/ngx-angular-datepicker"
                  target="_blank"
                  rel="noreferrer"
                >
                  npm <Arrow diagonal />
                </a>
              </div>
            </article>
            <article className="oss-card accent" data-reveal>
              <span className="package-icon">♪</span>
              <p className="kicker">Angular · RxJS</p>
              <h3>ngx-music-audio-player</h3>
              <p>
                A responsive audio player with playlists, familiar playback
                controls and a straightforward integration surface.
              </p>
              <div>
                <a
                  href="https://github.com/arazshamsaddinlouy/audio-player"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub <Arrow diagonal />
                </a>
                <a
                  href="https://www.npmjs.com/package/ngx-music-audio-player"
                  target="_blank"
                  rel="noreferrer"
                >
                  npm <Arrow diagonal />
                </a>
              </div>
            </article>
          </div>
        </section>

        <section
          className="education shell"
          id="education"
          aria-labelledby="education-title"
          data-reveal
        >
          <p className="kicker">Education</p>
          <div>
            <p className="education-date">2004 — 2009</p>
            <h2 id="education-title">Master of Engineering</h2>
            <p>
              Electronic &amp; Electrical Engineering · University of Birmingham
            </p>
          </div>
          <a
            href="https://www.birmingham.ac.uk"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit University of Birmingham website"
          >
            <Arrow diagonal />
          </a>
        </section>

        <section
          className="contact-wrap shell"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="contact-panel" data-reveal>
            <p className="kicker">Start a conversation</p>
            <h2 id="contact-title">Have a complex frontend problem?</h2>
            <p>
              I’m based in Türkiye and open to senior frontend roles, remote
              collaborations and products worth caring about.
            </p>
            <a
              className="button contact-button"
              href="mailto:araz.shamsaddin@gmail.com"
            >
              araz.shamsaddin@gmail.com <Arrow diagonal />
            </a>
            <div className="contact-meta">
              <span>Antalya, Türkiye · UTC+3</span>
              <div>
                <a
                  href="https://linkedin.com/in/araz-shams"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/arazshamsaddinlouy"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
                <a
                  href="https://stackoverflow.com/users/4877606/araz-shamsaddinlouy"
                  target="_blank"
                  rel="noreferrer"
                >
                  Stack Overflow
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer shell">
        <p>© 2026 Araz Shamsaddinlouy</p>
        <p>Designed with intent. Built for speed.</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}
