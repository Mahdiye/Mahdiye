# Product design portfolio

A Vite, React and Tailwind CSS portfolio. Project titles, descriptions, tags, route IDs and asset attribution live in `src/lib/projects.ts`. Shared EKB context and contact details are in `src/lib/portfolio.ts`.

## Run locally

Use Node.js 24 (also compatible with Node.js 20.19+ in the 20.x line, or 22.12+).

```sh
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173). Run `npm run typecheck`, then `npm run build` to generate `dist/`. `npm run preview` serves that output locally.

The build writes standalone HTML for the homepage, all project routes, the EKB overview, the legacy Super Admin route and a 404 page. Case-study links work on refresh and do not need a server-side route fallback. The work filter updates the `filter` query parameter.

## Design review

The project includes OpenCode skills for frontend design, Vercel’s Web Interface Guidelines and Playwright. To check a running local preview in Chrome without adding Playwright to the site’s dependencies:

```sh
npx --package=@playwright/cli@0.1.27 -- playwright-cli open http://localhost:5173 --browser=chrome
npx --package=@playwright/cli@0.1.27 -- playwright-cli screenshot
```

## GitHub Pages

This app lives in `portfolio/` in the [Mahdiye/Mahdiye](https://github.com/Mahdiye/Mahdiye) profile repository and publishes to [mahdiye.github.io/Mahdiye/](https://mahdiye.github.io/Mahdiye/). Set **Settings → Pages → Source** to **GitHub Actions**. The root `.github/workflows/pages.yml` runs when `portfolio/` changes on `main` and can also be run manually.

The workflow passes the origin and base path reported by Pages. For a local build that mirrors the deployed URL prefix:

```sh
PAGES_BASE_PATH=/Mahdiye PAGES_ORIGIN=https://mahdiye.github.io npm run build
PAGES_BASE_PATH=/Mahdiye npm run preview
```
