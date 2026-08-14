"use client";

import { useEffect, useState } from "react";

const snippets = [
  "const craft = clarity + scale;",
  "ship({ fast: true, accessible: true });",
  "architecture.holds(product.grows);",
];

export default function CodeTyping() {
  const [snippetIndex, setSnippetIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(snippets[0]);
  const [deleting, setDeleting] = useState(false);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce), (max-width: 740px)",
    );

    const updateMotion = () => {
      setAnimated(!mediaQuery.matches);
      if (mediaQuery.matches) {
        setSnippetIndex(0);
        setDisplayedText(snippets[0]);
        setDeleting(false);
      }
    };

    updateMotion();
    mediaQuery.addEventListener("change", updateMotion);

    return () => mediaQuery.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    if (!animated) return;

    const target = snippets[snippetIndex];
    let delay = deleting ? 22 : 42;

    if (!deleting && displayedText === target) delay = 1800;
    if (deleting && displayedText === "") delay = 260;

    const timer = window.setTimeout(() => {
      if (!deleting && displayedText === target) {
        setDeleting(true);
        return;
      }

      if (deleting && displayedText === "") {
        setDeleting(false);
        setSnippetIndex((current) => (current + 1) % snippets.length);
        return;
      }

      setDisplayedText(
        deleting
          ? target.slice(0, Math.max(0, displayedText.length - 1))
          : target.slice(0, displayedText.length + 1),
      );
    }, delay);

    return () => window.clearTimeout(timer);
  }, [animated, deleting, displayedText, snippetIndex]);

  return (
    <div
      className="code-typing"
      role="img"
      aria-label="Code principles: clarity, performance and scalable architecture"
    >
      <span className="code-prompt" aria-hidden="true">
        ›
      </span>
      <code aria-hidden="true">{displayedText}</code>
      <span className="typing-caret" aria-hidden="true" />
    </div>
  );
}
