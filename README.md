# Song Tung Lynn, portfolio

Personal site built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and React Three Fiber.

## Run it

```bash
npm install
npm run dev
```

`npm run build` type-checks the code and writes the site to `dist/`.

## Edit the content

| To change | Edit |
| --- | --- |
| Name, intro, bio, links | `src/data/profile.ts` |
| Project cards | `src/data/projects.ts` |
| Timeline | `src/data/timeline.ts` |
| Hero keycaps | `KEYS` in `src/components/keycaps/KeycapCluster.tsx` |
| Back of the portrait, About panel | `src/data/profile.ts` |
| Skills and captions | `src/data/skills.ts` |
| Colours and fonts | `@theme` at the top of `src/index.css` |
| Resume | replace `public/Song_Tung_Lynn_CV.pdf` (keep the name) |

### Project previews

Each card has a small SVG or HTML scene in `src/components/previews/`, animated with CSS in `previews.css`. No videos or images are loaded. They move when someone hovers the card or list row with a mouse, or tabs to a link in it. With reduced motion they stay still.

To add one, create the component, register it in `src/components/ProjectMedia.tsx`, and set `preview` on the project in `src/data/projects.ts`.

## Skills globe

`src/components/SkillsGlobe.tsx`. Three.js is a separate file that loads only as the section gets close. The globe stops when it's off screen or the tab is hidden. On narrow screens the camera moves back until every tile fits. Only visitors who prefer reduced motion and browsers without WebGL get a plain grid instead.

## Deploy on Vercel

Push the repo to GitHub, import it at vercel.com/new and press Deploy. Vercel detects Vite, so there is nothing to configure.
