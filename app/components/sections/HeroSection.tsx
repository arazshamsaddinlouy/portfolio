"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { PointerEvent } from "react";
import { profile } from "../../data/portfolio";
import ArrowIcon from "../common/ArrowIcon";

function PortraitScene() {
  const reducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 95, damping: 24 });
  const y = useSpring(pointerY, { stiffness: 95, damping: 24 });
  const rotateX = useTransform(y, [-1, 1], [3, -3]);
  const rotateY = useTransform(x, [-1, 1], [-4, 4]);
  const translateX = useTransform(x, [-1, 1], [-11, 11]);
  const translateY = useTransform(y, [-1, 1], [-8, 8]);
  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width * 2 - 1);
    pointerY.set((event.clientY - bounds.top) / bounds.height * 2 - 1);
  };
  const reset = () => { pointerX.set(0); pointerY.set(0); };
  return (
    <div className="hero-visual" onPointerMove={handleMove} onPointerLeave={reset} aria-label="Professional portrait of Araz Shamsaddinlouy">
      <div className="hero-visual-glow" aria-hidden="true" />
      <div className="hero-visual-ring" aria-hidden="true" />
      <motion.div className="hero-portrait-panel" style={reducedMotion ? undefined : { x: translateX, y: translateY, rotateX, rotateY }}>
        <div className="hero-portrait-mask"><Image src="/images/araz-portrait.webp" alt="Araz Shamsaddinlouy" fill priority sizes="(max-width: 760px) 380px, 490px" /></div>
        <div className="portrait-caption"><span>ARAZ / SHAMS</span><span>EST. 2015 — PRESENT</span></div>
      </motion.div>
      <div className="hero-floating-card hero-floating-card--top" aria-hidden="true">
        <span className="floating-card-label"><i /> ACTIVE STACK</span>
        <strong>React <span>·</span> Next.js <span>·</span> TypeScript</strong>
      </div>
      <div className="hero-floating-card hero-floating-card--bottom" aria-hidden="true">
        <span className="floating-card-label">ENGINEERING MINDSET</span>
        <div className="floating-code"><span>const</span> approach = {'{'}<br />&nbsp;&nbsp;quality: <em>true</em>,<br />&nbsp;&nbsp;scale: <em>&apos;built-in&apos;</em><br />{'}'};</div>
      </div>
      <span className="hero-visual-index" aria-hidden="true">/ BUILDING WHAT&apos;S NEXT</span>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="hero shell hero-reimagined" aria-labelledby="hero-title">
      <div className="hero-backdrop-grid" aria-hidden="true" />
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> FRONTEND ARCHITECTURE · TECHNICAL LEADERSHIP</p>
        <h1 id="hero-title">Engineering<br /><span>digital products</span><br /><em>that last.</em></h1>
        <p className="hero-headline">Senior Frontend Engineer <span>—</span> React · Next.js · TypeScript</p>
        <p className="hero-lede">I architect thoughtful, high-performance interfaces and build the engineering foundations behind them. 11+ years across fintech, enterprise platforms, marketplaces and AI-enabled products.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">Explore selected work <ArrowIcon /></a>
          <a className="button button-secondary" href={`mailto:${profile.email}`}>Let&apos;s connect <ArrowIcon diagonal /></a>
        </div>
        <div className="hero-footnotes"><span><b>Antalya, Türkiye</b> REMOTE / RELOCATION</span><span><b>Lead · Architect · Build</b> FROM IDEA TO DELIVERY</span></div>
      </div>
      <PortraitScene />
      <a className="hero-bottom-marker" href="#impact">SCROLL TO EXPLORE <span>↓</span></a>
    </section>
  );
}
