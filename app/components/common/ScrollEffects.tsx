"use client";
import { useEffect } from "react";

/** Progressive enhancement: content is visible without JavaScript. */
export default function ScrollEffects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 740px)").matches) return;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!targets.length || !('IntersectionObserver' in window)) return;
    // Add the class only after the observer exists, to avoid flash/hidden content.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    }, { rootMargin: "0px 0px -6% 0px", threshold: .05 });
    targets.forEach(element => observer.observe(element));
    document.body.classList.add("reveal-ready");
    return () => { observer.disconnect(); document.body.classList.remove("reveal-ready"); };
  }, []);
  return null;
}
