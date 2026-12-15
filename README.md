# chandra.exe — portfolio

My personal portfolio site, retro edition. Built with React + Vite.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Output goes to `dist/`. Deployed on Vercel — every push to `main` redeploys automatically.

## Structure

- `src/App.jsx` — page layout, marquee, clock, scroll reveal
- `src/components/Hero.jsx` — hero section with typing effect
- `src/components/ProjectCard.jsx` — project window card
- `src/data.js` — projects, services, skills data
- `src/style.css` — all the retro styling
