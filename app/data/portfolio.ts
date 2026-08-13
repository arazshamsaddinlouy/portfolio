import type {
  Education,
  ExperienceItem,
  Metric,
  NavigationItem,
  OpenSourceProject,
  PortfolioProfile,
  Principle,
  Project,
  Signal,
  SkillGroup,
} from "../types/portfolio";

export const profile: PortfolioProfile = {
  name: "Araz Shamsaddinlouy",
  role: "Senior Frontend Engineer",
  location: "Antalya, Türkiye",
  timezone: "UTC+3",
  email: "araz.shamsaddin@gmail.com",
  portrait: "/images/profile.jpg",
  socialLinks: [
    { label: "LinkedIn", href: "https://linkedin.com/in/araz-shams" },
    { label: "GitHub", href: "https://github.com/arazshamsaddinlouy" },
    {
      label: "Stack Overflow",
      href: "https://stackoverflow.com/users/4877606/araz-shamsaddinlouy",
    },
  ],
};

export const navigationItems: NavigationItem[] = [
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "open-source", label: "Open source" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const metrics: Metric[] = [
  { value: "11+", lines: ["Years building", "digital products"] },
  { value: "6", lines: ["Product teams", "and industries"] },
  { value: "2", lines: ["Open-source", "Angular packages"] },
];

export const signals: Signal[] = [
  { label: "Experience", value: "11+ years" },
  { label: "Core stack", value: "React · Angular · Vue" },
  { label: "Focus", value: "Architecture & performance" },
  { label: "Based in", value: "Türkiye · UTC+3" },
  { label: "Availability", value: "Remote & relocation" },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend engineering",
    items: ["React", "Next.js", "Angular", "Vue", "Nuxt", "TypeScript", "React Native"],
  },
  {
    title: "State & interface",
    items: ["Redux", "Zustand", "NgRx", "Pinia", "RxJS", "Tailwind CSS", "Ant Design"],
  },
  {
    title: "Architecture & quality",
    items: ["SSR / SSG", "Design systems", "Core Web Vitals", "WCAG", "Jest", "Vitest", "Cypress"],
  },
  {
    title: "Backend & delivery",
    items: ["Node.js", "Express", "NestJS", "PostgreSQL", "Docker", "Azure", "CI/CD"],
  },
];

export const experiences: ExperienceItem[] = [
  {
    period: "Dec 2020 — Jul 2026",
    role: "Senior Frontend Engineer",
    company: "Informatics Services Corporation",
    location: "Tehran, Iran",
    summary:
      "Delivered enterprise products for banking, clearing, recruitment and internal operations across multiple frontend stacks.",
    achievements: [
      "Architected the Asian Clearing Union’s public, B2B and administration experiences with React, TypeScript, Tailwind CSS, Redux, Zustand and Ant Design.",
      "Modernized HR, payroll and back-office systems with Angular, Vue and Node.js while creating reusable foundations shared across product teams.",
      "Built a full recruitment platform with React, Sass, Node.js and Express, contributed to React Native products and mentored engineers through reviews and technical guidance.",
    ],
    technologies: ["React", "Angular", "Vue", "TypeScript", "Node.js", "React Native"],
  },
  {
    period: "Nov 2019 — Nov 2020",
    role: "Senior Frontend Engineer",
    company: "Sheypoor",
    location: "Tehran, Iran",
    summary:
      "Worked on a large-scale marketplace serving millions of users, with a focus on trusted transactions and frontend performance.",
    achievements: [
      "Built the secure payment workflow using JavaScript, jQuery and Knockout.js, translating sensitive transaction steps into a clear user journey.",
      "Improved production performance by optimizing bundle sizes and assets and introducing reliable minification and delivery practices.",
      "Maintained and refactored legacy modules while collaborating with product, backend and QA teams on high-traffic releases.",
    ],
    technologies: ["JavaScript", "jQuery", "Knockout.js", "SCSS", "Performance"],
  },
  {
    period: "Sep 2018 — Sep 2019",
    role: "Senior Angular / React / Vue Developer",
    company: "Pooya Co.",
    location: "Tehran, Iran",
    summary:
      "Helped a startup team turn a localized social-product concept into a responsive, map-enabled platform.",
    achievements: [
      "Architected a localized social platform with Angular and built real-time interactive modules using Google Maps APIs.",
      "Developed a Vue-based administration dashboard for searching, editing and moderating multiple content types.",
      "Created reusable interface patterns across React, Angular, Vue and Nuxt while working closely with design and backend teams.",
    ],
    technologies: ["Angular", "React", "Vue", "Nuxt", "Google Maps", "RxJS"],
  },
  {
    period: "Apr 2018 — Sep 2018",
    role: "React Developer",
    company: "Digikala",
    location: "Tehran, Iran",
    summary: "Contributed to internal products for the Middle East’s largest e-commerce company.",
    achievements: [
      "Helped the frontend team rewrite search experiences used across a large and complex e-commerce ecosystem.",
      "Built a React financial dashboard that converted large spreadsheet workflows into a structured digital process.",
      "Created reusable class-based React components and worked with product owners and backend engineers in an Agile delivery cycle.",
    ],
    technologies: ["React", "Redux", "JavaScript", "SCSS", "Agile"],
  },
  {
    period: "Jan 2016 — Jul 2018",
    role: "Angular Developer",
    company: "Telewebion",
    location: "Tehran, Iran",
    summary: "Built and evolved video-on-demand experiences for a high-traffic media platform.",
    achievements: [
      "Developed recommendation streams, featured-video sliders and reusable VOD modules with AngularJS.",
      "Migrated legacy AngularJS experiences to Angular with server-side rendering, improving SEO, maintainability and perceived performance.",
      "Delivered multiple streaming products, including child-focused VOD platforms, with responsive and cross-browser behavior.",
    ],
    technologies: ["Angular", "AngularJS", "TypeScript", "SSR", "RxJS", "VOD"],
  },
  {
    period: "Jan 2015 — Jan 2016",
    role: "JavaScript Developer",
    company: "GSM",
    location: "Tehran, Iran",
    summary: "Rebuilt a deprecated publication website into a modern, maintainable frontend.",
    achievements: [
      "Converted the legacy website into a new responsive experience using JavaScript, jQuery, HTML5 and CSS3.",
      "Created reusable interface elements and integrated frontend pages with existing content and backend services.",
      "Improved browser consistency, usability and maintainability through systematic refactoring.",
    ],
    technologies: ["JavaScript", "jQuery", "HTML5", "CSS3", "SCSS"],
  },
];

export const projects: Project[] = [
  {
    number: "01",
    name: "ProptIQ",
    type: "AI real estate platform",
    description:
      "An AI-powered property experience that helps buyers and investors evaluate Australian real estate by budget, preferences and long-term goals.",
    technologies: ["Angular", "TypeScript", "SSR", "RxJS"],
    image: "/images/logo/ProptIQ.svg",
    url: "https://dev.proptiq.com.au",
    tone: "forest",
  },
  {
    number: "02",
    name: "TalaeShow",
    type: "Precious metals trading",
    description:
      "A gold and silver trading platform engineered from the ground up with a scalable React architecture and a clear, responsive trading experience.",
    technologies: ["React", "Redux", "TypeScript", "REST APIs"],
    image: "/images/logo/TalaeiShow.svg",
    url: "https://talaeshow.ir",
    tone: "bronze",
  },
  {
    number: "03",
    name: "Ergo Raffle",
    type: "Crowdfunding & raffle",
    description:
      "A modern crowdfunding and raffle product with responsive interfaces, real-time workflows and reliable backend integrations.",
    technologies: ["React", "JavaScript", "SCSS", "REST APIs"],
    image: "/images/logo/ErgoRaffle.png",
    url: "https://ergoraffle.com",
    tone: "slate",
  },
];

export const principles: Principle[] = [
  {
    number: "01",
    title: "Clarity first",
    description: "Make complex workflows feel obvious without hiding their power.",
  },
  {
    number: "02",
    title: "Built to evolve",
    description: "Create reusable foundations that support products as they grow.",
  },
  {
    number: "03",
    title: "Measured quality",
    description: "Balance performance, accessibility and maintainability from day one.",
  },
];

export const openSourceProjects: OpenSourceProject[] = [
  {
    name: "ngx-angular-datepicker",
    icon: "npm",
    category: "Angular · TypeScript",
    description:
      "A modern Persian (Jalali) datepicker with localization, theme customization and a clean Angular API.",
    links: [
      { label: "GitHub", href: "https://github.com/arazshamsaddinlouy/ngx-persian-datepicker" },
      { label: "npm", href: "https://www.npmjs.com/package/ngx-angular-datepicker" },
    ],
  },
  {
    name: "ngx-music-audio-player",
    icon: "♪",
    category: "Angular · RxJS",
    description:
      "A responsive audio player with playlists, familiar playback controls and a straightforward integration surface.",
    accent: true,
    links: [
      { label: "GitHub", href: "https://github.com/arazshamsaddinlouy/audio-player" },
      { label: "npm", href: "https://www.npmjs.com/package/ngx-music-audio-player" },
    ],
  },
];

export const education: Education = {
  period: "2004 — 2009",
  degree: "Master of Engineering",
  field: "Electronic & Electrical Engineering",
  university: "University of Birmingham",
  url: "https://www.birmingham.ac.uk",
};

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: "https://araz-portfolio.arazshamsaddinlouy.chatgpt.site",
  image: "https://araz-portfolio.arazshamsaddinlouy.chatgpt.site/images/profile.jpg",
  jobTitle: profile.role,
  description:
    "Senior Frontend Engineer with more than 11 years of experience building scalable web products.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Antalya",
    addressCountry: "TR",
  },
  sameAs: profile.socialLinks.map((link) => link.href),
  knowsAbout: [
    "React",
    "Next.js",
    "Angular",
    "Vue.js",
    "TypeScript",
    "Frontend Architecture",
    "Web Performance",
    "Design Systems",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: education.university,
  },
};
