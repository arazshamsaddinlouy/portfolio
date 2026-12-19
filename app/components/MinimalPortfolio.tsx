"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  education,
  experiences,
  openSourceProjects,
  profile,
  projects,
  skillGroups,
} from "../data/portfolio";

const WHATSAPP = "https://wa.me/905825517897";
const LINKEDIN = "https://www.linkedin.com/in/araz-shams/";
const GITHUB = "https://github.com/arazshamsaddinlouy";

type SectionId = "work" | "experience" | "expertise" | "open" | "contact";
const NAV_LINKS: { id: SectionId; label: string; shortLabel: string; selector: string }[] = [
  { id: "work", label: "Work", shortLabel: "Work", selector: ".work-section" },
  { id: "experience", label: "Experience", shortLabel: "Experience", selector: ".experience-section" },
  { id: "expertise", label: "Capabilities", shortLabel: "Skills", selector: ".expertise-section" },
  { id: "open", label: "Open source", shortLabel: "Open", selector: ".open-section" },
  { id: "contact", label: "Contact", shortLabel: "Contact", selector: ".bottom-grid" },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span className="arrow" aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.div className={className}
      style={reduced ? undefined : { transformPerspective: 1300, transformOrigin: "50% 75%" }}
      initial={reduced ? false : { opacity: 0, y: 24, rotateX: 6, scale: 0.988 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12, margin: "0px 0px -26px 0px" }}
      transition={{ duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}

/** Subtle scroll-linked 3D movement; disabled for reduced-motion users. */
function DepthTrack({ children, direction = 1 }: { children: ReactNode; direction?: 1 | -1 }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [14, 0, -14]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [2.2, 0, -2.2]);
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [direction * -1.8, 0, direction * 1.8]);
  return (
    <motion.div ref={ref} className="depth-track" style={reduced ? undefined : { y, rotateX, rotateY, transformPerspective: 1400 }}>
      {children}
    </motion.div>
  );
}

function SectionHeading({ id, index, title, detail }: { id: string; index: string; title: string; detail?: string }) {
  return (
    <div className="section-header" id={id}>
      <div className="section-header-main"><span className="section-index">{index} /</span><h2 id={`${id}-title`}>{title}</h2></div>
      {detail ? <span className="section-aside">{detail}</span> : null}
    </div>
  );
}

export default function MinimalPortfolio() {
  const [showAllWork, setShowAllWork] = useState(false);
  const [showOldRoles, setShowOldRoles] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const navRef = useRef<HTMLElement>(null);
  // The newest role starts expanded so the entire row reads as an interactive accordion.
  const [expandedRole, setExpandedRole] = useState<string | null>(() => {
    const first = experiences[0];
    return first ? `${first.company}${first.period}` : null;
  });
  const reduced = useReducedMotion();
  const { scrollYProgress, scrollY } = useScroll();

  // Section headings animate inside Reveal. Track their stable parent sections,
  // not the transformed headings: this prevents a one-section lag while scrolling.
  useEffect(() => {
    let frame = 0;
    const updateActiveSection = () => {
      frame = 0;
      const headerHeight = document.querySelector<HTMLElement>(".topbar")?.getBoundingClientRect().height ?? 70;
      // A reading line one-third down the viewport activates the next
      // section as its content becomes the user's main focus.
      const readingLine = Math.max(headerHeight + 46, window.innerHeight * 0.36);
      let current: SectionId | null = null;

      for (const { id, selector } of NAV_LINKS) {
        const section = document.querySelector<HTMLElement>(selector);
        if (section && section.getBoundingClientRect().top <= readingLine) {
          current = id;
        }
      }

      // The footer is short; without this the last section may never reach
      // the reading line even though the user is at the bottom of the page.
      const distanceFromBottom = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      if (distanceFromBottom <= 20) current = "contact";
      setActiveSection((previous) => previous === current ? previous : current);
    };

    const scheduleUpdate = () => {
      if (frame === 0) frame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    // Role accordions and "View all" buttons change document height without
    // necessarily causing scroll events. Keep the indicator accurate then, too.
    const main = document.querySelector("main");
    const resizeObserver = main && typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(scheduleUpdate)
      : null;
    if (main) resizeObserver?.observe(main);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
      resizeObserver?.disconnect();
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Keep the active item visible when the five-link navigation overflows on a
  // narrow phone. Scroll only the nav rail; never jump the whole page.
  useEffect(() => {
    if (!activeSection || !navRef.current) return;
    const rail = navRef.current;
    const item = rail.querySelector<HTMLAnchorElement>(`a[href="#${activeSection}"]`);
    if (!item) return;
    const railRect = rail.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    const delta = itemRect.left < railRect.left + 6
      ? itemRect.left - railRect.left - 8
      : itemRect.right > railRect.right - 6
        ? itemRect.right - railRect.right + 8
        : 0;
    if (delta !== 0) rail.scrollBy({ left: delta, behavior: reduced ? "auto" : "smooth" });
  }, [activeSection, reduced]);
  // Give the sticky navigation a compact, elevated state after the first scroll.
  // The two thresholds prevent flicker when scrolling near the top.
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled((previous) => latest > 32 ? true : latest < 18 ? false : previous);
  });
  const photoLift = useTransform(scrollY, [0, 650], [0, -55]);
  const photoTurn = useTransform(scrollY, [0, 650], [0, 7]);
  const auraDrift = useTransform(scrollY, [0, 650], [0, -22]);
  const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 32, restDelta: 0.001 });
  const displayedWork = showAllWork ? projects : projects.slice(0, 6);
  const displayedRoles = showOldRoles ? experiences : experiences.slice(0, 5);

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <header className={`topbar${isScrolled ? " is-scrolled" : ""}`} id="top">
        <motion.div className="container topbar-inner"
          initial={reduced ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
          <a className="wordmark" href="#top" aria-label="Araz Shamsaddinlouy home"><span className="brand-symbol">a<span>.</span></span><span className="brand-full">ARAZ SHAMS</span></a>
          <nav ref={navRef} aria-label="Main navigation" className="main-nav">
            {NAV_LINKS.map(({ id, label, shortLabel }) => (
              <a
                key={id}
                href={`#${id}`}
                className={activeSection === id ? "is-active" : undefined}
                aria-label={label}
                aria-current={activeSection === id ? "location" : undefined}
              >
                {activeSection === id && (
                  <motion.span
                    className="nav-active-indicator"
                    layoutId="active-nav-section"
                    transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 410, damping: 34 }}
                    aria-hidden="true"
                  />
                )}
                <span className="nav-link-label nav-label-full">{label}</span>
                <span className="nav-link-label nav-label-small">{shortLabel}</span>
              </a>
            ))}
          </nav>
          <a className="topbar-email" href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`}>Let&apos;s talk <Arrow diagonal /></a>
        </motion.div>
      </header>

      <main>
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero-copy">
            <Reveal><p className="eyebrow"><span className="availability-dot"/> Open to remote &amp; relocation roles <span className="hero-location">· Antalya, Türkiye</span></p></Reveal>
            <Reveal delay={0.06}><p className="hero-intro">Hello, I&apos;m Araz Shamsaddinlouy.</p></Reveal>
            <Reveal delay={0.11}><h1 id="hero-title">Engineering interfaces<span className="hero-accent"> with intention.</span></h1></Reveal>
            <Reveal delay={0.16}><p className="hero-description">Senior Frontend Engineer &amp; Frontend Lead with <strong>11+ years</strong> building reliable fintech, enterprise and commerce products. I turn complex systems into fast, maintainable experiences.</p></Reveal>
            <Reveal delay={0.22} className="hero-cta">
              <a className="link-cta primary-cta" href="#work">Selected work <Arrow /></a>
              <a className="link-cta" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow diagonal /></a>
              <a className="link-cta" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub <Arrow diagonal /></a>
              <a className="link-cta" href={`mailto:${profile.email}`}>Email <Arrow diagonal /></a>
              <a className="link-cta" href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp <Arrow diagonal /></a>
            </Reveal>
          </div>
          <Reveal delay={0.10} className="hero-portrait-wrap">
            <motion.div className="portrait-3d-stage" style={reduced ? undefined : { y: photoLift, rotateY: photoTurn, transformPerspective: 1200 }}>
              <motion.div className="portrait-aura" style={reduced ? undefined : { y: auraDrift }} aria-hidden="true" />
              <div className="portrait-orbit portrait-orbit-one" aria-hidden="true" />
              <div className="portrait-orbit portrait-orbit-two" aria-hidden="true" />
              <motion.div className="portrait-frame"
                whileHover={reduced ? undefined : { y: -7, rotateY: -5, rotateX: 3 }}
                transition={{ type: "spring", stiffness: 170, damping: 21 }}>
                <div className="portrait-light" aria-hidden="true" />
                <Image className="portrait-photo" src="/images/araz-minimal.webp" alt="Portrait of Araz Shamsaddinlouy" width={540} height={540} quality={90} priority sizes="(max-width: 650px) 116px, (max-width: 1000px) 218px, 258px" />
                <span className="portrait-signature">Araz Shams<span className="signature-star">✳</span></span>
              </motion.div>
              <span className="portrait-caption" aria-hidden="true">DESIGN / ENGINEERING / INTENT</span>
            </motion.div>
          </Reveal>
        </section>

        <Reveal className="container stats-band">
          <div><b>11+</b><span>years of experience</span></div>
          <div><b>30+</b><span>Dealy modules</span></div>
          <div><b>100+</b><span>API endpoints</span></div>
          <div><b>~1,000</b><span>automated tests</span></div>
        </Reveal>

        <section className="content-section container work-section" aria-labelledby="work-title">
          <Reveal><SectionHeading id="work" index="01" title="Selected work" detail="A few things I've built and led" /></Reveal>
          <div className="projects-grid">
            {displayedWork.map((project, i) => (
              <Reveal key={project.number} delay={(i % 2) * 0.06}>
                <DepthTrack direction={i % 2 === 0 ? 1 : -1}>
                  {(() => {
                    const card = (
                      <motion.article className={`work-item${project.url ? " has-link" : ""}`}
                        style={reduced ? undefined : { transformPerspective: 1200 }}
                        whileHover={reduced ? undefined : { rotateX: -2, rotateY: i % 2 === 0 ? 2 : -2, y: -3 }}
                        transition={{ type: "spring", stiffness: 210, damping: 23 }}>
                        <div className="work-image" aria-hidden="true"><Image src={project.image} alt="" width={58} height={58} sizes="58px" unoptimized /></div>
                        <div className="work-content">
                          <div className="work-titleline"><h3>{project.name}</h3><span className="work-number">{project.number}</span></div>
                          <p className="work-type">{project.type}</p>
                          <p className="work-description">{project.description}</p>
                          <div className="work-bottom">
                            <span>{project.technologies.slice(0, 3).join("  ·  ")}</span>
                            {project.url ? <span className="work-visit" aria-hidden="true"><Arrow diagonal /></span> : <span className="private-label">Private work</span>}
                          </div>
                        </div>
                      </motion.article>
                    );
                    return project.url ? (
                      <a className="work-card-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.name} (opens in a new tab)`}>
                        {card}
                      </a>
                    ) : card;
                  })()}
                </DepthTrack>
              </Reveal>
            ))}
          </div>
          <div className="section-end"><span>Commercial repositories are private; descriptions refer to my own work.</span>
            <button type="button" className="text-button" onClick={() => setShowAllWork(!showAllWork)} aria-expanded={showAllWork}>{showAllWork ? "Show fewer projects" : `View all ${projects.length} projects`} <Arrow diagonal /></button>
          </div>
        </section>

        <section className="content-section container experience-section" aria-labelledby="experience-title">
          <Reveal><SectionHeading id="experience" index="02" title="Experience" detail="Select a role to see details" /></Reveal>
          <p className="experience-hint"><span className="hint-dot" aria-hidden="true" /> Click or tap a role to explore its responsibilities and impact.</p>
          <div className="experience-list">
            {displayedRoles.map((job, i) => {
              const key = `${job.company}${job.period}`;
              const opened = expandedRole === key;
              return (
                <Reveal key={key} delay={Math.min(i, 3) * 0.025}>
                  <div className={`role-entry${opened ? " expanded" : ""}`}>
                    <button type="button" className="role-toggle" onClick={() => setExpandedRole(opened ? null : key)} aria-expanded={opened} aria-controls={`role-detail-${i}`}>
                      <span className="role-logo"><Image src={job.logo} alt="" width={44} height={44} unoptimized sizes="44px" /></span>
                      <span className="role-main"><strong>{job.role}</strong><span>{job.company} <span className="role-divider">/</span> {job.location}</span></span>
                      <span className="role-period">{job.period}</span>
                      <span className="role-chevron" aria-hidden="true">{opened ? "−" : "+"}</span>
                    </button>
                    <AnimatePresence initial={false}>
                      {opened && (
                        <motion.div id={`role-detail-${i}`} className="role-detail" initial={reduced ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.27, ease: "easeInOut" }}>
                          <p>{job.summary}</p>
                          <ul>{job.achievements.map(point => <li key={point}>{point}</li>)}</ul>
                          <span className="role-tech">{job.technologies.join(" · ")}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <div className="section-end"><span>Earlier roles at Sheypoor, Pooya, Digikala, Telewebion &amp; GSM.</span>
            <button type="button" className="text-button" onClick={() => { setShowOldRoles(!showOldRoles); setExpandedRole(null); }} aria-expanded={showOldRoles}>{showOldRoles ? "Show recent roles" : "Show full career history"} <Arrow diagonal /></button>
          </div>
        </section>

        <section className="content-section container expertise-section" aria-labelledby="expertise-title">
          <Reveal><SectionHeading id="expertise" index="03" title="Capabilities" detail="Focused on the details that scale" /></Reveal>
          <div className="expertise-list">
            {skillGroups.map((group, i) => (
              <Reveal key={group.title} delay={i * 0.045}>
                <div className="expertise-row"><h3>{group.title}</h3><p>{group.items.join("  ·  ")}</p></div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="content-section container open-section" aria-labelledby="open-title">
          <Reveal><SectionHeading id="open" index="04" title="Open source" detail="Useful, reusable, published" /></Reveal>
          <div className="open-grid">
            {openSourceProjects.map((project, index) => (
              <Reveal key={project.name} delay={index * 0.06}>
                <DepthTrack direction={index === 0 ? 1 : -1}><div className="open-row"><span className="open-logo" aria-hidden="true">{index === 0 ? "◷" : "♫"}</span>
                  <div><span className="micro-label">{project.category}</span><h3>{project.name}</h3><p>{project.description}</p>
                    <div className="open-links">{project.links.map(link=><a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label} <Arrow diagonal /></a>)}</div>
                  </div>
                </div></DepthTrack>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="container bottom-grid">
          <Reveal className="education-column"><span className="micro-label">05 / EDUCATION</span><h2>{education.degree}</h2><p>{education.field}</p><a href={education.url} target="_blank" rel="noopener noreferrer">{education.university}, UK <Arrow diagonal /></a><span className="education-year">{education.period} · English fluent · Persian native · Turkish basic</span></Reveal>
          <Reveal className="contact-column"><span className="micro-label">06 / GET IN TOUCH</span><h2 id="contact">Let&apos;s make something good.</h2><p>Based in Antalya. Open to international remote work and relocation with sponsorship.</p>
            <a className="contact-primary" href={`mailto:${profile.email}`}>{profile.email} <Arrow diagonal /></a>
            <div className="contact-links"><a href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp · +90 582 551 7897 <Arrow diagonal /></a><a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow diagonal /></a><a href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub <Arrow diagonal /></a></div>
          </Reveal>
        </section>
      </main>
      <footer className="site-footer"><div className="container footer-inner"><span>© {new Date().getFullYear()} Araz Shamsaddinlouy</span><span>Built with Next.js &amp; a little attention to detail.</span><a href="#top">Back to top ↑</a></div></footer>
      <a className="floating-contact" href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Message Araz on WhatsApp"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 11.5a8.8 8.8 0 0 1-1.1 4.3 9 9 0 0 1-8 4.7 8.8 8.8 0 0 1-4.3-1.1L2 21l1.6-5.6a8.8 8.8 0 0 1-1.1-4.3 9 9 0 0 1 4.7-8A8.8 8.8 0 0 1 11.5 2H12a9 9 0 0 1 9 9v.5Z"/><path d="M8.4 8.7c.5 2.5 2.4 4.5 5 5.1.7.1 1.2-.6 1.5-1.1l1.8 1c-.6 1.4-1.6 2.2-3.1 1.9-3.9-.7-6.8-3.6-7.3-7.4-.1-1.2.7-2.2 1.6-2.7l1 1.8Z"/></svg><span>Let&apos;s talk</span></a>
    </>
  );
}
