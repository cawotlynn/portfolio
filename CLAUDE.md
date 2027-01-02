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

Nav, Cover (sunset landscape), Intro (keycaps, buttons), Ticker, Projects, Timeline, Skills (globe), Contact. AboutPanel is a native `<dialog>` holding the flip portrait, bio and taped note.

## Design rules

- Sunset scroll: golden hour (Cover), last light (Intro, Projects), dusk (Timeline), starry night (Skills, Contact). `useSkyProgress` sets `--progress` on `[data-progress]` elements only (the sky and the landscape), because on `<html>` it restyles the whole page every frame. `Sky.tsx` cross-fades still gradients.
- The cover holds only a small welcome line, the name, tagline and scroll cue, kept small so the landscape leads. `Landscape.tsx` draws the scene twice, day and night, and fades between them while the sun sinks behind. Clouds and birds sit behind its mountains. It reaches past the cover so the hills melt into the intro.
- Text and surfaces swap from day to night on a short timer between the cover and the intro, not with the scroll, so text is never stuck half way. Use the tokens (`ink`, `ink-soft`, `accent`, `on-accent`, `glass`, `card`, `paper`), never fixed colours. New colour tokens need a day and a night value and an `@property`.
- The accent is plum `#6b1f3a` by day and amber `#f8c17c` by night. Sections have no background of their own.
- Type: Pinyon Script (accent-coloured script words), Hina Mincho (headings), Inter (body, buttons).
- Frosted look: see-through glass, hairline edges and soft shadows on buttons and cards, which rise a little on hover and settle on click. No hard black outlines or offset shadows, except on the keycaps and inside project previews. Timeline and skill rows stay unboxed, with hairline dividers.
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

- Nothing at the moment.
