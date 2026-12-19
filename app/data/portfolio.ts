import type { Education, ExperienceItem, Metric, NavigationItem, OpenSourceProject, PortfolioProfile, Project, SkillGroup } from "../types/portfolio";

export const profile: PortfolioProfile = {
  name: "Araz Shamsaddinlouy",
  role: "Senior Frontend Engineer",
  location: "Antalya, Türkiye",
  timezone: "UTC+3",
  email: "araz.shamsaddin@gmail.com",
  portrait: "/images/araz-portrait.webp",
  socialLinks: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/araz-shams/" },
    { label: "GitHub", href: "https://github.com/arazshamsaddinlouy" },
    { label: "Portfolio", href: "https://arazshams.vercel.app" },
  ],
};

export const navigationItems: NavigationItem[] = [
  { id: "work", label: "Selected work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Expertise" },
  { id: "open-source", label: "Open source" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const metrics: Metric[] = [
  { value: "11+", lines: ["Years of", "engineering"] },
  { value: "30+", lines: ["Dealy business", "modules"] },
  { value: "100+", lines: ["Dealy API", "endpoints"] },
];

export const skillGroups: SkillGroup[] = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Angular 19", "Vue 3", "Nuxt 4", "React Native"] },
  { title: "Architecture & state", items: ["Frontend architecture", "Feature-based design", "Redux", "Zustand", "TanStack Query", "RxJS", "NgRx", "SSR", "RBAC"] },
  { title: "Quality & delivery", items: ["Vitest", "React Testing Library", "Jest", "CI/CD", "Docker", "TFS / YAML", "Orval", "Web performance"] },
  { title: "Backend & collaboration", items: ["Node.js", "Express.js", "Sequelize", "MySQL", "REST APIs", "Code review", "Mentoring", "Technical leadership"] },
];

export const experiences: ExperienceItem[] = [
  {
    period: "Sep 2026 — Present", role: "Senior Frontend Engineer", company: "Niwan", logo: "/images/companies/niwan.png", location: "Remote · Full-time",
    summary: "Modernizing financial management, payment and wallet interfaces across React and mobile products.",
    achievements: [
      "Refactored an existing financial administration platform into reusable React, TypeScript and Tailwind CSS modules, improving consistency across devices.",
      "Implemented authentication, RBAC, KYC and financial workflows with standardized API handling, Vitest and React Testing Library coverage.",
      "Contributed to Flutter wallet flows while maintaining primary ownership of React-based frontend delivery.",
    ], technologies: ["React", "TypeScript", "Tailwind CSS", "Zustand", "Vitest", "Flutter"],
  },
  {
    period: "Aug 2026 — Present", role: "Frontend Lead", company: "Dealy.ir", logo: "/images/companies/dealy.png", location: "Remote · Full-time",
    summary: "Leading architecture across a React admin platform and a Next.js customer experience.",
    achievements: [
      "Designed scalable, feature-based architecture for 30+ business modules and integrated 100+ API endpoints through Orval-generated clients.",
      "Reduced loading time by over 3 seconds and JavaScript bundle size from 10 MB to below 3 MB with lazy loading and caching strategies.",
      "Established roughly 1,000 automated tests and Docker-based delivery checks; reviewed code and mentored two frontend engineers.",
    ], technologies: ["React", "Next.js", "TypeScript", "TanStack Query", "Orval", "Docker"],
  },
  {
    period: "Oct — Nov 2026", role: "Frontend Engineer · Contract", company: "A-GOS", logo: "/images/companies/agos.png", location: "Dubai · Remote",
    summary: "Short-term engagement on an AI-enabled maritime provisioning platform.",
    achievements: [
      "Built an SSE-powered chef assistant in Nuxt 4 and Vue 3 for real-time conversation and inventory-informed menu suggestions.",
      "Refactored oversized components into reusable modules, introduced a Figma-based theme and standardized API services using Orval.",
      "Delivered inventory validation, stock-count and weekly menu flows with Vitest-backed frontend improvements.",
    ], technologies: ["Nuxt 4", "Vue 3", "TypeScript", "SSE", "Orval", "Vitest"],
  },
  {
    period: "Oct — Nov 2026", role: "Frontend & Mobile Engineer · Freelance", company: "Kourosh Mall", logo: "/images/companies/kourosh.png", location: "Remote · Project engagement",
    summary: "Independent frontend and mobile delivery through an external development partner.",
    achievements: [
      "Owned architecture for a React/TypeScript administration platform and a React Native Android application.",
      "Built restaurant and cinema discovery, mall and entertainment information, media galleries and a visitor-assistance agent.",
      "Used Zustand and TanStack Query and delivered an APK for stakeholder testing; store release was not part of the engagement.",
    ], technologies: ["React", "React Native", "TypeScript", "Zustand", "TanStack Query"],
  },
  {
    period: "Dec 2020 — Jul 2026", role: "Senior Software Developer", company: "Informatics Services Corporation", logo: "/images/companies/isc.jpg", location: "Tehran · On-site",
    summary: "Architected enterprise, clearing, recruitment and internal systems in banking and financial technology.",
    achievements: [
      "Architected the Asian Clearing Union’s React/TypeScript member and administration portals, including confidential settlement reporting, document exchange, JWT/refresh-token flows and RBAC.",
      "Built the corporate website, careers portal and internal application hub, the latter serving approximately 1,000 daily unique users.",
      "Developed Node.js/Express services with Sequelize/MySQL, Windows authentication and TFS/YAML CI/CD pipelines for Linux and Windows deployments.",
    ], technologies: ["React", "TypeScript", "Redux", "Zustand", "Express", "MySQL", "CI/CD"],
  },
  {
    period: "Nov 2019 — Nov 2020", role: "Senior Frontend Engineer", company: "Sheypoor", logo: "/images/companies/sheypoor.png", location: "Tehran · On-site",
    summary: "Payment flows and frontend performance for a major classifieds marketplace.",
    achievements: ["Built secure payment workflows with JavaScript, jQuery and Knockout.js.", "Optimized production assets and JavaScript delivery for improved page performance."],
    technologies: ["JavaScript", "Knockout.js", "jQuery", "Performance"],
  },
  {
    period: "Sep 2018 — Sep 2019", role: "Senior Frontend Developer", company: "Pooya Co.", logo: "/images/companies/pooya.png", location: "Tehran · On-site",
    summary: "Localized social-networking and content management products.",
    achievements: ["Designed Angular interfaces with interactive Google Maps features.", "Built a Vue-based administrative dashboard for content management and search."],
    technologies: ["Angular", "Vue", "Google Maps", "JavaScript"],
  },
  {
    period: "Apr — Sep 2018", role: "React Developer", company: "Digikala", logo: "/images/companies/digikala.svg", location: "Tehran · On-site",
    summary: "Search and internal finance tools in a large e-commerce environment.",
    achievements: ["Helped rebuild the e-commerce search experience.", "Developed a React finance dashboard converting large spreadsheet workflows to structured digital records."],
    technologies: ["React", "JavaScript", "Frontend development"],
  },
  {
    period: "Jan 2016 — Mar 2018", role: "Angular Developer", company: "Telewebion", logo: "/images/companies/telewebion.svg", location: "Tehran · On-site",
    summary: "Video-on-demand frontend modernization and search visibility.",
    achievements: ["Built AngularJS video archive features and interactive homepage experiences.", "Helped migrate to Angular 4 with component architecture, RxJS and server-side rendering for SEO."],
    technologies: ["AngularJS", "Angular 4", "RxJS", "SSR"],
  },
  {
    period: "Jan 2015 — Jan 2016", role: "Frontend Developer", company: "GSM Group", logo: "/images/companies/gsm.png", location: "Tehran · On-site",
    summary: "Modernized a legacy publishing website.",
    achievements: ["Rebuilt frontend pages using JavaScript, jQuery, HTML5 and CSS3."],
    technologies: ["JavaScript", "HTML", "CSS", "jQuery"],
  },
];

export const projects: Project[] = [
  { number: "01", name: "Dealy.ir", type: "Marketplace · Frontend leadership", description: "Led React and Next.js architecture across 30+ modules and 100+ endpoints, with performance improvements, automated testing and engineering mentorship.", technologies: ["React", "Next.js", "TypeScript", "TanStack Query"], image: "/images/companies/dealy.png", url: "https://dealy.ir", tone: "coral", visualLabel: "LEADERSHIP / ARCHITECTURE" },
  { number: "02", name: "Asian Clearing Union", type: "Fintech · Member platform", description: "Architected confidential member and administration portals for financial reporting, settlement data, secure document exchange and role-based access.", technologies: ["React", "TypeScript", "Zustand", "RBAC"], image: "/images/companies/isc.jpg", tone: "blue", visualLabel: "BANKING / ENTERPRISE" },
  { number: "03", name: "Niwan", type: "Fintech · Payments & wallets", description: "Modernized financial administration workflows, reusable React interfaces and mobile wallet journeys with a focus on maintainability and testing.", technologies: ["React", "TypeScript", "Tailwind", "Flutter"], image: "/images/companies/niwan.png", tone: "violet", visualLabel: "PAYMENTS / FINTECH" },
  { number: "04", name: "A-GOS", type: "AI · Maritime operations", description: "Built an SSE-powered chef assistant and improved Nuxt service architecture, stock operations and menu-planning workflows in a two-month contract.", technologies: ["Nuxt 4", "Vue 3", "SSE", "Vitest"], image: "/images/companies/agos.png", url: "https://a-gos.com/", tone: "forest", visualLabel: "AI / OPERATIONS" },
  { number: "05", name: "Kourosh Mall", type: "Retail · React Native", description: "Architected a React admin system and delivered a React Native Android app for venue discovery, mall information and visitor assistance.", technologies: ["React", "React Native", "Zustand"], image: "/images/companies/kourosh.png", tone: "blue", visualLabel: "MOBILE / RETAIL" },
  { number: "06", name: "ProptIQ", type: "Proptech · AI real estate", description: "Built Angular 19 SSR property discovery and progressive multi-request reporting workflows, with RxJS and NgRx powering forecast dependencies.", technologies: ["Angular 19", "RxJS", "NgRx", "SSR"], image: "/images/logo/ProptIQ.svg", tone: "forest", visualLabel: "PROPERTY / INSIGHTS" },
  { number: "07", name: "TalaeShow", type: "Fintech · Precious metals", description: "Owned the frontend refactoring and architecture of a React/Redux gold and silver trading platform.", technologies: ["React", "Redux", "TypeScript"], image: "/images/logo/TalaeiShow.svg", tone: "bronze", visualLabel: "TRADING / FRONTEND" },
  { number: "08", name: "Ergo Raffle", type: "Web3 · Crowdfunding", description: "Built React-based interfaces for campaign discovery, contributions and campaign outcomes on the Ergo crowdfunding platform.", technologies: ["React", "JavaScript", "SCSS"], image: "/images/logo/ErgoRaffle.png", url: "https://ergoraffle.com", tone: "slate", visualLabel: "WEB3 / COMMUNITY" },
];

export const openSourceProjects: OpenSourceProject[] = [
  { name: "ngx-angular-datepicker", icon: "npm", category: "Angular · TypeScript", description: "A Persian (Jalali) datepicker with localization and custom themes.", links: [{ label: "GitHub", href: "https://github.com/arazshamsaddinlouy/ngx-persian-datepicker" }, { label: "npm", href: "https://www.npmjs.com/package/ngx-angular-datepicker" }] },
  { name: "ngx-music-audio-player", icon: "♫", category: "Angular · RxJS", description: "A reusable player with playlists and straightforward integration for Angular apps.", accent: true, links: [{ label: "GitHub", href: "https://github.com/arazshamsaddinlouy/audio-player" }, { label: "npm", href: "https://www.npmjs.com/package/ngx-music-audio-player" }] },
];

export const education: Education = { period: "2007 — 2009", degree: "Master of Engineering (MEng)", field: "Electronic & Electrical Engineering · Upper Second-Class Honours (2:1)", university: "University of Birmingham", logo: "/images/university-birmingham-logo.png", url: "https://www.birmingham.ac.uk" };

export const personSchema = {
  "@context": "https://schema.org", "@type": "Person", name: profile.name,
  url: "https://arazshams.vercel.app", image: "https://arazshams.vercel.app/images/araz-portrait.webp", jobTitle: profile.role,
  description: "Senior Frontend Engineer with 11+ years of experience in React, Next.js, Angular, Vue, frontend architecture and technical leadership.",
  address: { "@type": "PostalAddress", addressLocality: "Antalya", addressCountry: "TR" },
  sameAs: profile.socialLinks.map((link) => link.href),
  knowsAbout: ["React", "Next.js", "TypeScript", "Angular", "Vue", "Nuxt", "Frontend Architecture", "React Native", "CI/CD", "Technical Leadership"],
  alumniOf: { "@type": "CollegeOrUniversity", name: education.university },
};
