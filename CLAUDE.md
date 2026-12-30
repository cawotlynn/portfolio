# Portfolio of Song Tung Lynn

Personal site to land a first software engineering internship. Single page, plus an About slide-over. Deployed to GitHub Pages at https://cawotlynn.github.io/portfolio/. See README.md for where each piece of content lives.

## Commands

- `npm run dev`: local site
- `npm run build`: type-check and production build. Run it before calling a change done.
- `npm run deploy`: build and publish to the `gh-pages` branch. Pushing to `main` does not update the live site.
- The site is served from `/portfolio/`, so links to files in `public/` need `import.meta.env.BASE_URL`.
- There are no tests and no linter. Code is formatted with Prettier: no semicolons, single quotes, 120 columns.

## Stack

React 19, TypeScript, Vite, Tailwind CSS v4 (no config file; theme tokens are in `@theme` in `src/index.css`), Framer Motion, React Three Fiber with drei.

- Framer Motion runs in `LazyMotion` strict mode with `domAnimation`. Use `m.div`, never `motion.div`. `layout`, `layoutId` and `drag` are not loaded.
- Fonts are self-hosted through Fontsource and imported in `src/main.tsx`.

## Page order

Nav, Hero (keycaps), Ticker, Projects, Timeline, Skills (globe), Contact. AboutPanel is a native `<dialog>` holding the flip portrait, bio and taped note.

## Design rules

- Palette: paper `#FAF7F2`, sand bands `#F2ECE1`, ink `#1C1917`, maroon `#6E1B2A`, with blush and buttercream as small accents. Light mode only.
- Type: Pinyon Script (maroon script accents), Hina Mincho (headings), Inter (body, buttons).
- Tactile look: 1.5px ink outlines and hard offset shadows on buttons and cards, which press down on hover and click. Timeline and skill rows stay unboxed, with hairline dividers.
- Don't bring back: glowing blobs, neon gradients, status pills, icons in tinted circles, botanical doodles, "+" corner marks, or the same fade-up on every element.
- Pinyon Script has long swashes. Never put it inside `overflow: hidden`.

## Copy rules

- Sounds like an honest university student, not a brochure. No emojis.
- Avoid: "passionate developer", "crafting digital experiences", "seamless", "innovative", "cutting-edge", "elevate", "bridging the gap", "turning ideas into reality".
- Don't invent facts, dates or skill levels. Dates must match the resume: the degree started in September 2026, after a Foundation year from July 2025 to May 2026.
- The phone number and home area must never appear on the site or in the public resume.

## Behaviour to preserve

- Every animation has a `prefers-reduced-motion` version.
- Three.js loads lazily, only near the Skills section, and the globe stops drawing off screen. The static grid is only for reduced motion or missing WebGL.
- The globe container uses `touch-action: pan-y`, so sideways drags spin it and vertical swipes scroll the page.
- Project links are always visible, without hovering.
- Clicking a project card opens `ProjectDialog`, a native `<dialog>`. Links inside the card stop propagation, and the title is a real button for keyboards.
- Project thumbnails are SVG and CSS scenes in `src/components/previews`, animating only transform and opacity. No video embeds.
- No sideways scrolling at 320px wide.
- Buttons and cards move with the CSS `translate` property, because Framer Motion owns `transform`.

## Still to do

- Confirm the Python, C++ and OOP captions in `src/data/skills.ts`. They were guesses.
