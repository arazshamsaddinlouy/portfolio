"use client";

import { motion, useReducedMotion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { MouseEvent } from "react";
import { profile } from "../../data/portfolio";
import ArrowIcon from "../common/ArrowIcon";

function DimensionalArtifact() {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 85, damping: 23 });
  const springY = useSpring(y, { stiffness: 85, damping: 23 });
  const rotateY = useTransform(springX, [-1, 1], [-13, 13]);
  const rotateX = useTransform(springY, [-1, 1], [12, -12]);
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width - .5) * 2);
    y.set(((e.clientY - r.top) / r.height - .5) * 2);
  };
  return (
    <div className="artifact-stage" onMouseMove={onMove} onMouseLeave={() => { x.set(0); y.set(0); }} aria-label="Interactive three dimensional abstract engineering sculpture">
      <div className="artifact-halo" />
      <div className="artifact-grid" />
      <motion.div className="artifact-object" style={reduced ? undefined : { rotateX, rotateY }}>
        <div className="artifact-ring ring-outer" />
        <div className="artifact-ring ring-inner" />
        <div className="artifact-ring ring-tilt" />
        <div className="artifact-cube">
          <div className="cube-face face-front"><span>FE</span><small>ENGINEERING</small></div>
          <div className="cube-face face-back"><span>UI</span></div>
          <div className="cube-face face-right"><span>01</span></div>
          <div className="cube-face face-left"><span>TS</span></div>
          <div className="cube-face face-top" />
          <div className="cube-face face-bottom" />
        </div>
        <span className="artifact-satellite satellite-a" /><span className="artifact-satellite satellite-b" />
      </motion.div>
      <div className="artifact-floating-label label-top"><span className="indicator" /> SYSTEMS / INTERFACES</div>
      <div className="artifact-floating-label label-bottom"><span>✳</span> CRAFTED IN CODE</div>
      <div className="artifact-caption">INTERACTIVE OBJECT / MOVE YOUR CURSOR</div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot" /> ARAZ SHAMSADDINLOUY <span className="hero-inline-separator">/</span> SOFTWARE ENGINEER</p>
        <h1 id="hero-title">Building digital<br />things with <em>intent.</em></h1>
        <p className="hero-headline">Senior Software Engineer <span className="hero-headline-separator">—</span> Frontend-focused</p>
        <p className="hero-lede">I turn complex product ideas into distinctive, fast and accessible interfaces. 11+ years across fintech, e-commerce, enterprise software and cross-platform experiences.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">Explore projects <ArrowIcon /></a>
          <a className="button button-secondary" href={`mailto:${profile.email}`}>Get in touch <ArrowIcon diagonal /></a>
        </div>
        <div className="hero-footnotes"><span><b>11+</b> YEARS EXPERIENCE</span><span><b>04</b> FRONTEND ECOSYSTEMS</span><span><b>TR</b> ANTALYA / REMOTE</span></div>
      </div>
      <DimensionalArtifact />
      <div className="hero-bottom-marker">SCROLL TO EXPLORE <span>↓</span></div>
    </section>
  );
}
