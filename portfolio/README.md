# Dhananjay Kumar — Cinematic Video Editor Portfolio

React + Vite + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide.

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # production build in dist/

Deploy: push to GitHub, import in Vercel (Vite preset).

## Edit content — src/data/portfolio.ts
- Showreel: set `showreel.videoUrl` to a YouTube / Vimeo / .mp4 link (optional `poster`). "Coming soon" disappears.
- Projects: add objects to `projects` (title, description, thumbnail in public/assets/projects/, videoUrl, category "short" | "long", software[]).
