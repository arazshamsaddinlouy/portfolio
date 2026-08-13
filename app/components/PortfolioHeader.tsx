"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "open-source", label: "Open source" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const ExternalArrow = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M5 15 15 5m-8 0h8v8" />
  </svg>
);

export default function PortfolioHeader() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const marker = window.scrollY + 190;
        let current = "";

        for (const section of sections) {
          const element = document.getElementById(section.id);
          if (element && element.offsetTop <= marker) current = section.id;
        }

        if (
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 80
        ) {
          current = "contact";
        }

        setActiveSection(current);
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <header className="site-header">
      <nav aria-label="Primary navigation">
        <div className="nav-sections">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={activeSection === section.id ? "active" : undefined}
              aria-current={
                activeSection === section.id ? "location" : undefined
              }
            >
              <span>{section.label}</span>
            </a>
          ))}
        </div>

        <span className="nav-divider" aria-hidden="true" />

        <div className="nav-socials" aria-label="Social profiles">
          <a
            href="https://linkedin.com/in/araz-shams"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <ExternalArrow />
          </a>
          <a
            href="https://github.com/arazshamsaddinlouy"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <ExternalArrow />
          </a>
        </div>
      </nav>

      <a className="header-contact" href="mailto:araz.shamsaddin@gmail.com">
        Let&apos;s talk <ExternalArrow />
      </a>
    </header>
  );
}
