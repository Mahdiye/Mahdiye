# Portfolio project

## Stack and verification

- Vite, React 19, TypeScript and Tailwind CSS 4 through the Vite plugin.
- The shadcn-style Button and Card components live in `src/components/ui`. The Button uses Radix Slot and class-variance-authority. Lucide provides icons.
- Use Node.js 24 and npm. Run `npm ci`, `npm run typecheck` and `npm run build`.
- Vite builds the browser bundle, then uses `src/entry-prerender.tsx` to generate HTML for each route in `dist/`.
- Use `sitePath()` for internal links and public assets, and `projectHref()` for project links. Production may be served under a URL prefix on GitHub Pages.

## Content

- The homepage lives in `src/app/home.tsx`. Shared project data and route IDs live in `src/lib/projects.ts`; shared EKB context and contact details are in `src/lib/portfolio.ts`.
- EKB has a hub at `/work/ekb/` and four independent projects. The previous Super Admin URL links to its new location.
- Keep project briefs and metrics grounded in the available evidence. Preserve the established Super Admin decisions and the EKB purple `#6F3BFF`.
