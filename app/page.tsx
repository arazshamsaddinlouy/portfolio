import AmbientElements from "./components/common/AmbientElements";
import ScrollEffects from "./components/common/ScrollEffects";
import PortfolioFooter from "./components/layout/PortfolioFooter";
import PortfolioHeader from "./components/layout/PortfolioHeader";
import AboutSection from "./components/sections/AboutSection";
import ContactSection from "./components/sections/ContactSection";
import EducationSection from "./components/sections/EducationSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import HeroSection from "./components/sections/HeroSection";
import OpenSourceSection from "./components/sections/OpenSourceSection";
import SignalRail from "./components/sections/SignalRail";
import SkillsSection from "./components/sections/SkillsSection";
import WorkSection from "./components/sections/WorkSection";
import { personSchema } from "./data/portfolio";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <ScrollEffects />
      <PortfolioHeader />
      <AmbientElements />

      <main id="top">
        <HeroSection />
        <SignalRail />
        <SkillsSection />
        <ExperienceSection />
        <WorkSection />
        <AboutSection />
        <OpenSourceSection />
        <EducationSection />
        <ContactSection />
      </main>

      <PortfolioFooter />
    </>
  );
}
