ARAZ PORTFOLIO — MINIMAL EDITORIAL REDESIGN

This is an OVERLAY ZIP: it contains 5 exact replacement/new files and is NOT a git apply patch.

1. Put Araz_Portfolio_Minimal_Redesign_Patch.zip into ~/Downloads.
2. In Terminal:

   cd ~/Projects/portfolio
   git status --short
   unzip -o ~/Downloads/Araz_Portfolio_Minimal_Redesign_Patch.zip -d .       'app/*' 'public/*'
   npm run typecheck
   npm run lint
   npm run build

3. If all 3 commands pass:

   git add app/page.tsx app/globals.css app/components/MinimalPortfolio.tsx \
      public/images/araz-minimal.webp \
      public/Araz_Shamsaddinlouy_CV_React_NextJS_2026.pdf
   git commit -m "feat: redesign portfolio with minimal editorial layout"
   git push origin main

Features:
- Shorter one-page layout, minimal editorial styling with thin dividers (no giant boxes)
- Real user-approved professional photo, optimized locally as WebP
- Email: araz.shamsaddin@gmail.com
- WhatsApp: +90 582 551 7897 (wa.me/905825517897)
- LinkedIn, GitHub, downloadable React/Next.js CV PDF
- Preserves actual experience, project logos, metrics, links and education
- Small scroll reveals, hover feedback, animated status dot, progress line,
  expand/collapse roles and project list; respects reduced motion
- Responsive desktop and mobile layout
- Existing catch-all route and not-found redirects to the homepage preserved

Validation in generation environment:
- TypeScript/TSX syntax transpilation: passed
- CSS PostCSS parsing: passed
- Full npm install/build unavailable here (npm dependencies unavailable from cache;
  network npm installation failed). Run the 3 checks above on your Mac before pushing.

You can roll back by committing a revert in Git, or copying the previous source.
