"use client";

import { useEffect, useState } from "react";
import { navigationItems, profile } from "../../data/portfolio";
import ArrowIcon from "../common/ArrowIcon";

export default function PortfolioHeader() {
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const marker = window.scrollY + 190;
        let current = "";

        for (const section of navigationItems) {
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

  const headerSocialLinks = profile.socialLinks.filter(
    (link) => link.label === "LinkedIn" || link.label === "GitHub",
  );
  const activeLabel =
    navigationItems.find((section) => section.id === activeSection)?.label ??
    "Portfolio";

  return (
    <header className="site-header">
      <div className="mobile-nav-bar">
        <span>{activeLabel}</span>
        <button
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? "Close" : "Menu"}
          <span className="menu-icon" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>

      <nav
        id="primary-navigation"
        aria-label="Primary navigation"
        className={menuOpen ? "is-open" : undefined}
      >
        <div className="nav-sections">
          {navigationItems.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={activeSection === section.id ? "active" : undefined}
              aria-current={activeSection === section.id ? "location" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <span>{section.label}</span>
            </a>
          ))}
        </div>

        <span className="nav-divider" aria-hidden="true" />

        <div className="nav-socials" aria-label="Social profiles">
          {headerSocialLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              {link.label} <ArrowIcon diagonal />
            </a>
          ))}
        </div>
      </nav>

      <a className="header-contact" href={`mailto:${profile.email}`}>
        Let&apos;s talk <ArrowIcon diagonal />
      </a>
    </header>
  );
}
