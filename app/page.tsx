import WhatsAppFloating from "./components/common/WhatsAppFloating";
import ScrollEffects from "./components/common/ScrollEffects";
import PortfolioFooter from "./components/layout/PortfolioFooter";
import PortfolioHeader from "./components/layout/PortfolioHeader";
import ContactSection from "./components/sections/ContactSection";
import EducationSection from "./components/sections/EducationSection";
import ExperienceSection from "./components/sections/ExperienceSection";
import HeroSection from "./components/sections/HeroSection";
import ImpactSection from "./components/sections/ImpactSection";
import OpenSourceSection from "./components/sections/OpenSourceSection";
import SkillsSection from "./components/sections/SkillsSection";
import WorkSection from "./components/sections/WorkSection";
import { personSchema } from "./data/portfolio";

export default function Home() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
    <ScrollEffects /><PortfolioHeader />
    <main id="top">
      <HeroSection />
      <div id="impact"><ImpactSection /></div>
      <WorkSection />
      <ExperienceSection />
      <SkillsSection />
      <OpenSourceSection />
      <EducationSection />
      <ContactSection />
    </main>
    <PortfolioFooter /><WhatsAppFloating />
  </>;
}
