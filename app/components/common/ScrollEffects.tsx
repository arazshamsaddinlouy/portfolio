"use client";

import { useEffect } from "react";

export default function ScrollEffects() {
  useEffect(() => {
    const motionQuery = window.matchMedia(
      "(max-width: 740px), (prefers-reduced-motion: reduce)",
    );

    if (motionQuery.matches) return;

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    const parallaxElements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax-speed]"),
    );
    const progress = document.querySelector<HTMLElement>("[data-scroll-progress]");
    const portrait = document.querySelector<HTMLElement>("[data-portrait-scene]");
    const portraitFrame = portrait?.querySelector<HTMLElement>(".portrait-frame");
    const orbitOne = portrait?.querySelector<HTMLElement>(".portrait-orbit-one");
    const orbitTwo = portrait?.querySelector<HTMLElement>(".portrait-orbit-two");
    const portraitLabel = portrait?.querySelector<HTMLElement>(".portrait-label");
    const availability = portrait?.querySelector<HTMLElement>(".availability");
    let scrollFrame = 0;
    let pointerFrame = 0;

    document.body.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      {
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.08,
      },
    );

    elements.forEach((element) => observer.observe(element));

    const updateScrollEffects = () => {
      scrollFrame = 0;
      const scrollRange = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const scrollProgress = Math.min(1, Math.max(0, window.scrollY / scrollRange));

      if (progress) {
        progress.style.transform = `scaleY(${scrollProgress})`;
      }

      for (const element of parallaxElements) {
        const speed = Number(element.dataset.parallaxSpeed ?? 0);
        const offset = Math.max(-120, Math.min(120, window.scrollY * speed));
        element.style.setProperty("--parallax-y", `${offset.toFixed(2)}px`);
      }
    };

    const queueScrollEffects = () => {
      if (!scrollFrame) {
        scrollFrame = window.requestAnimationFrame(updateScrollEffects);
      }
    };

    const updatePortrait = (event: PointerEvent) => {
      if (!portrait) return;
      if (pointerFrame) window.cancelAnimationFrame(pointerFrame);

      pointerFrame = window.requestAnimationFrame(() => {
        pointerFrame = 0;
        const bounds = portrait.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        const frameX = x * 7.5;
        const frameY = y * 5.8;

        if (portraitFrame) {
          portraitFrame.style.translate = `${frameX.toFixed(2)}px ${(frameY - 7).toFixed(2)}px`;
          portraitFrame.style.transform = `rotate(${(x * .85).toFixed(2)}deg)`;
        }
        if (orbitOne) {
          orbitOne.style.translate = `${(-x * 5).toFixed(2)}px ${(-y * 4).toFixed(2)}px`;
        }
        if (orbitTwo) {
          orbitTwo.style.translate = `${(x * 3.8).toFixed(2)}px ${(y * 3.2).toFixed(2)}px`;
        }
        if (portraitLabel) {
          portraitLabel.style.translate = `${(x * 9).toFixed(2)}px ${(y * 7).toFixed(2)}px`;
        }
        if (availability) {
          availability.style.translate = `${(-x * 5.5).toFixed(2)}px ${(-y * 4.5).toFixed(2)}px`;
        }
      });
    };

    const resetPortrait = () => {
      if (!portrait) return;
      for (const element of [
        portraitFrame,
        orbitOne,
        orbitTwo,
        portraitLabel,
        availability,
      ]) {
        element?.style.removeProperty("translate");
      }
      portraitFrame?.style.removeProperty("transform");
    };

    window.addEventListener("scroll", queueScrollEffects, { passive: true });
    portrait?.addEventListener("pointermove", updatePortrait, { passive: true });
    portrait?.addEventListener("pointerleave", resetPortrait);
    updateScrollEffects();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", queueScrollEffects);
      portrait?.removeEventListener("pointermove", updatePortrait);
      portrait?.removeEventListener("pointerleave", resetPortrait);
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
      if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
      document.body.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
