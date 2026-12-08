"use client";

import Image from "next/image";
import { motion, useReducedMotion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { PointerEvent } from "react";
import { profile } from "../../data/portfolio";
import ArrowIcon from "../common/ArrowIcon";

function PhotoEngineeringScene() {
  const reduced = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const x = useSpring(mouseX, { stiffness: 90, damping: 24, mass: 0.55 });
  const y = useSpring(mouseY, { stiffness: 90, damping: 24, mass: 0.55 });
  const photoX = useTransform(x, [-1, 1], [-11, 11]);
  const photoY = useTransform(y, [-1, 1], [-9, 9]);
  const rotateY = useTransform(x, [-1, 1], [-5, 5]);
  const rotateX = useTransform(y, [-1, 1], [4, -4]);
  const nearX = useTransform(x, [-1, 1], [-22, 22]);
  const nearY = useTransform(y, [-1, 1], [-16, 16]);
  const farX = useTransform(x, [-1, 1], [14, -14]);
  const farY = useTransform(y, [-1, 1], [10, -10]);

  const pointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1)));
    mouseY.set(Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1)));
  };
  const reset = () => { mouseX.set(0); mouseY.set(0); };

  return (
    <div className="portrait-tech-stage" onPointerMove={pointerMove} onPointerLeave={reset} onPointerCancel={reset} aria-label="Portrait of Araz Shamsaddinlouy with an animated engineering interface and technology labels">
      <div className="portrait-backplane" aria-hidden="true"><span className="backplane-beam"/><span className="backplane-beam backplane-beam-two" /></div>
      <motion.div className="portrait-visual-frame" style={reduced ? undefined : {x:photoX,y:photoY,rotateX,rotateY}}>
        <div className="portrait-image-crop">
          <Image src="/images/araz-portrait.webp" alt="Araz Shamsaddinlouy" fill priority sizes="(max-width: 800px) 340px, 450px" className="portrait-hero-image" />
          <div className="portrait-image-shade" aria-hidden="true" />
        </div>
        <div className="portrait-frame-footer"><span>ARAZ SHAMSADDINLOUY</span><span>ENGINEER / BUILDER</span></div>
      </motion.div>
      <motion.div className="engineering-window" style={reduced ? undefined : {x:nearX,y:nearY}} aria-hidden="true">
        <div className="engineering-window-title"><span>architecture.ts</span><span>↗</span></div>
        <div className="engineering-code"><span className="code-purple">const</span> engineer = {'{'}<br/>  <span className="code-blue">focus</span>: <span className="code-green">&apos;product&apos;</span>,<br/>  <span className="code-blue">craft</span>: <span className="code-green">&apos;precision&apos;</span>,<br/>  <span className="code-blue">mindset</span>: <span className="code-green">&apos;scale&apos;</span><br/>{'}'};</div>
      </motion.div>
      <motion.div className="engineering-stack" style={reduced ? undefined : {x:farX,y:farY}} aria-label="Technologies: Next.js, Angular, Vue.js, Node.js">
        <span className="engineering-stack-label">BUILDING WITH</span>
        <div className="engineering-stack-rows"><span>Next.js</span><span>Angular</span><span>Vue.js</span><span>Node.js</span></div>
      </motion.div>
      <div className="portrait-side-index" aria-hidden="true">01 / ENGINEERING IN MOTION</div>
      <div className="portrait-corner-line" aria-hidden="true" />
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="hero shell hero-photo-edition" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">ARAZ SHAMSADDINLOUY <span className="hero-inline-separator">/</span> SOFTWARE ENGINEER</p>
        <h1 id="hero-title">Building digital<br />things with <em>intent.</em></h1>
        <p className="hero-headline">Senior Software Engineer <span className="hero-headline-separator">—</span> Frontend-focused</p>
        <p className="hero-lede">I turn complex product ideas into distinctive, fast and accessible interfaces. 11+ years across fintech, e-commerce, enterprise software and cross-platform experiences.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">Explore projects <ArrowIcon /></a>
          <a className="button button-secondary" href={`mailto:${profile.email}`}>Get in touch <ArrowIcon diagonal /></a>
        </div>
        <div className="hero-footnotes"><span><b>11+</b> YEARS EXPERIENCE</span><span><b>04</b> FRONTEND ECOSYSTEMS</span><span><b>TR</b> ANTALYA / REMOTE</span></div>
      </div>
      <PhotoEngineeringScene />
      <div className="hero-bottom-marker">SCROLL TO EXPLORE <span>↓</span></div>
    </section>
  );
}
