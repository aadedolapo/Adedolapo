# Dolapo Adebo — portfolio

"The Living Computational Atlas": a personal portfolio for Dolapo Adebo, Data Scientist & ML Engineer. Next.js (App Router, static export), TypeScript, Tailwind CSS v4, three.js + React Three Fiber.

Start with `CLAUDE.md` and `docs/` (PRD, design system, architecture, content inventory, roadmap).

```bash
npm install
npm run dev        # http://localhost:3000 — missing content shows as amber TODO badges
npm run lint
npm run typecheck
npm run build      # static site in out/
npm start          # serve out/ locally
STRICT_CONTENT=1 npm run build   # launch check: fails if any TODO remains
```

Deploys to GitHub Pages from `main` (`.github/workflows/deploy.yml`) with `NEXT_PUBLIC_BASE_PATH=/Adedolapo`.
