# Araz Shamsaddinlouy — Portfolio (2026 redesign)

Next.js 15 App Router + TypeScript + Tailwind CSS 4 + Motion for React.

## Run

```bash
npm install
npm run dev
```

## Validate

```bash
npm run typecheck
npm run lint
npm run build
```

## Notes

- A-GOS official website: https://a-gos.com/. Its listing uses a typographic A·GOS wordmark, **not a copied official logo**, since a verifiable logo asset was not available. To use the exact official brand image, place the authorized image under `public/images/companies/` and update `app/data/portfolio.ts`.
- The hero includes a lightweight interactive CSS 3D object with Motion spring-driven pointer tilt; no heavy WebGL rendering or remote animation asset required.
- Mouse parallax is optional; `prefers-reduced-motion` is supported.
- Portfolio content, skills, links, and company details live in `app/data/portfolio.ts`.
- Project URLs are not added when a public link is not verified.
