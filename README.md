<div align="center">

# Araz Shamsaddinlouy — Personal Portfolio

**Engineering digital products that last.**

A polished, responsive portfolio built with **Next.js 15, React 19, TypeScript, Tailwind CSS 4, and Motion**, showcasing my work in frontend architecture, product engineering, and technical leadership.

[**Live Portfolio**](https://arazshams.vercel.app) · [**LinkedIn**](https://www.linkedin.com/in/araz-shams/) · [**GitHub Profile**](https://github.com/arazshamsaddinlouy) · [**Contact**](mailto:araz.shamsaddin@gmail.com)

</div>

![Portfolio social preview — Araz Shamsaddinlouy](./public/og-cover.png)

## Overview

I'm a **Senior Frontend Engineer with 11+ years of experience** building enterprise platforms, fintech applications, marketplaces, and modern web experiences. This project is both my personal portfolio and an example of how I approach frontend work: clear information architecture, reusable components, thoughtful interactions, and maintainable code.

The website brings my professional background into a single place, connecting **selected commercial projects, measurable engineering contributions, work history, technical expertise, open-source projects, education, and contact information**.

> **Live site:** [arazshams.vercel.app](https://arazshams.vercel.app) · **Location:** Antalya, Türkiye · **Focus:** Senior Frontend Engineering / Frontend Leadership

## Highlights

| Feature | Implementation |
| --- | --- |
| **Responsive, single-page experience** | A cohesive layout for desktop, tablet, and mobile, with in-page navigation between portfolio sections. |
| **Interactive hero** | A lightweight, pointer-responsive 3D-style portrait composition using Motion springs and CSS transforms — no heavy WebGL scene. |
| **Reduced-motion support** | Animation behavior respects the visitor's `prefers-reduced-motion` preference. |
| **Selected work & career timeline** | Data-driven project cards, engineering outcomes, company branding, and professional experience. |
| **Centralized content** | Profile details, projects, skills, work experience, navigation, and education are maintained in `app/data/portfolio.ts`. |
| **Optimized imagery** | Next.js Image components are used for the hero portrait and project imagery. |
| **Discoverability & sharing** | Metadata, canonical URL, Open Graph/Twitter image, sitemap, robots rules, and Schema.org `Person` structured data. |
| **Direct contact** | Email, social links, and a floating WhatsApp contact action. |
| **Legacy URL handling** | Unknown and legacy paths redirect permanently to the homepage. |

## Technology stack

| Layer | Technologies |
| --- | --- |
| **Application** | Next.js 15 (App Router), React 19, TypeScript |
| **Styling** | Tailwind CSS 4, custom CSS |
| **Interactions** | Motion for React (`motion/react`), CSS transforms and transitions |
| **Images & SEO** | `next/image`, Next.js Metadata API, Open Graph, sitemap, robots, JSON-LD |
| **Code quality** | TypeScript type checking, ESLint |
| **Hosting** | Vercel |

## What's inside

The single-page portfolio contains these sections:

1. **Hero** — positioning, professional portrait, primary technologies, and quick navigation.
2. **Engineering impact** — selected measurable outcomes from production work.
3. **Selected work** — real projects in fintech, enterprise software, marketplaces, AI, mobile, and property technology.
4. **Experience** — professional roles, responsibilities, and engineering contributions.
5. **Skills** — frontend, architecture and state management, quality and delivery, and backend expertise.
6. **Open source** — reusable Angular components and links to public packages/repositories.
7. **Education** — Master of Engineering (MEng), University of Birmingham.
8. **Contact** — email, professional networks, and WhatsApp.

### Selected project areas

| Project | Area | My focus |
| --- | --- | --- |
| **Dealy.ir** | Marketplace | React/Next.js frontend leadership, modular architecture, performance, testing |
| **Asian Clearing Union (ACU)** | Fintech / enterprise | Member and administration portals, secure access, reporting |
| **Niwan** | Payments / wallets | React modernization, financial workflows, frontend quality |
| **A-GOS** | AI / operations | Nuxt/Vue, Server-Sent Events, API architecture |
| **Kourosh Mall** | Retail / mobile | React admin interfaces and React Native Android application |
| **ProptIQ** | Proptech | Angular SSR, RxJS, NgRx, reporting and forecasts |
| **TalaeShow** | Precious metals | React/Redux frontend modernization |
| **Ergo Raffle** | Web3 / crowdfunding | React interfaces and campaign flows |

Commercial project summaries describe **my engineering contributions**, not unrestricted access to client source code. Internal code, financial records, and client data are intentionally excluded.

## Project structure

```text
.
├── app/
│   ├── components/
│   │   ├── common/           # Shared UI and interaction helpers
│   │   ├── layout/           # Header and footer
│   │   └── sections/         # Hero, impact, work, experience, skills, etc.
│   ├── data/
│   │   └── portfolio.ts      # Main content and structured profile data
│   ├── types/                # TypeScript models for portfolio content
│   ├── [...slug]/page.tsx    # Redirect legacy/unknown routes to home
│   ├── layout.tsx            # Layout, metadata, social preview settings
│   ├── page.tsx              # Page composition and structured data
│   ├── sitemap.ts            # Search-engine sitemap
│   ├── robots.ts             # Search crawler rules
│   └── globals.css           # Global styling
├── public/
│   ├── images/               # Portrait and project/company assets
│   └── og-cover.png          # Social sharing / README preview
├── eslint.config.mjs
├── next.config.ts
└── package.json
```

## Getting started

**Prerequisites:** A Node.js version compatible with Next.js 15 (Node.js **18.18+**; Node.js 20+ is recommended) and npm.

```bash
# Clone the repository
git clone https://github.com/arazshamsaddinlouy/portfolio.git
cd portfolio

# Install locked dependencies
npm ci

# Start the development server
npm run dev
```

Open **http://localhost:3000**.

### Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run typecheck` | Check TypeScript types without emitting files |
| `npm run lint` | Run ESLint against the project |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build locally |

Before pushing changes, run:

```bash
npm run typecheck && npm run lint && npm run build
```

## Customization

Most visible content can be updated without editing the UI components:

- **Profile, links, metrics, skills, experience, projects, and education:** `app/data/portfolio.ts`
- **Portrait and company/project images:** `public/images/`
- **Global visual design:** `app/globals.css`
- **SEO metadata and social-sharing image:** `app/layout.tsx` and `public/og-cover.png`
- **WhatsApp link:** `app/components/common/WhatsAppFloating.tsx` and the contact section

The project uses verified public links for selected projects. When a commercial project does not have a suitable public destination, it is presented as a case study without a fabricated link.

### Branding note

Company branding is shown where suitable assets are available. The **A-GOS** listing uses a typographic wordmark rather than claiming to reproduce an official brand asset. An authorized logo can be added under `public/images/companies/` and referenced from `app/data/portfolio.ts`.

## Deployment

The site is hosted on **Vercel** and can be deployed as a standard Next.js App Router project:

1. Import this repository into Vercel.
2. Select the **Next.js** framework preset and the repository root as the project root.
3. Install dependencies and build using the project scripts.
4. Configure the production domain and deploy.

The portfolio's canonical public URL is **https://arazshams.vercel.app**. If deploying under a different domain, update the URLs in `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`, and the structured profile data.

## Design principles

- **Content first:** foreground real engineering work and outcomes, not visual effects alone.
- **Modularity:** keep portfolio data separate from reusable presentation components.
- **Performance awareness:** prefer lightweight CSS/Motion effects over complex rendering pipelines.
- **Accessible interaction:** semantic sections, meaningful link labels, and reduced-motion support.
- **Trustworthy presentation:** avoid publishing private repositories, sensitive client data, or unverified external links.

## Connect

I'm interested in **Senior Frontend Engineer, Frontend Lead, and frontend-focused Software Engineer** roles, including international remote opportunities and relocation.

- **Portfolio:** [arazshams.vercel.app](https://arazshams.vercel.app)
- **LinkedIn:** [linkedin.com/in/araz-shams](https://www.linkedin.com/in/araz-shams/)
- **GitHub:** [github.com/arazshamsaddinlouy](https://github.com/arazshamsaddinlouy)
- **Email:** [araz.shamsaddin@gmail.com](mailto:araz.shamsaddin@gmail.com)
- **WhatsApp:** [Start a conversation](https://wa.me/905825517897)

---

<div align="center">

**Built with a focus on architecture, performance, and thoughtful product experiences.**

</div>
