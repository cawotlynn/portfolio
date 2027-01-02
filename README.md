# Portfolio

My personal site, with four web projects you can preview, read about and try. I'm a first-year Computer Science (AI) student at the University of Malaya, looking for my first software engineering internship.

**[Live demo](https://cawotlynn.github.io/portfolio/)**

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-0F172A?logo=tailwindcss&logoColor=38BDF8)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?logo=framer&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-000000?logo=threedotjs&logoColor=white)

<img width="1057" height="860" alt="image" src="https://github.com/user-attachments/assets/de9a5bac-e129-4212-99b8-86170aa7f2cd" />


## Featured projects

| Project | What it does | Links |
| --- | --- | --- |
| **Particle Field** | A sphere of 3,000 particles that you move, resize and burst with hand gestures over your webcam, or with mouse and touch. | [Demo](https://particles-field.netlify.app/) · [Code](https://github.com/cawotlynn/Particle-field) |
| **The Hogwarts Book of Spells** | Say or type one of 25 spells and an owl drops off a scroll explaining what it does. One HTML file, no libraries. | [Demo](https://hogwarts-spellbook.netlify.app/) · [Code](https://github.com/cawotlynn/Hogwarts-Book-of-Spells) |
| **Worksheet Studio** | Builds printable worksheets from the Malaysian syllabus in English, 中文 or both, with answer keys and a saved library. | [Demo](https://worksheet-studio-six.vercel.app/) · [Code](https://github.com/cawotlynn/worksheet-studio) |
| **Flashcards** | Turns notes, slides and screenshots into flashcards, then schedules reviews by how well you knew each one. | [Demo](https://flashcard-app-ten-psi.vercel.app/) · [Code](https://github.com/cawotlynn/flashcard-app) |


## Highlights

- **Sunset scroll:** the cover is an SVG landscape. As you scroll, the sun sinks behind the mountains and the sky fades from golden hour to a starry night. Only `transform` and `opacity` change.
- **Animated project previews:** each card has a miniature of the real app, drawn in SVG and CSS. There are no videos, image files or JavaScript animation loops, and only `transform` and `opacity` move.
- **A sphere without WebGL:** the Particle Field preview places 900 dots in 14 flat layers, and CSS 3D transforms turn them as one sphere.
- **Project details pop-up:** clicking a card opens a native `<dialog>` with an overview, key features and a switcher for the other projects. It works with a keyboard and becomes a full-height sheet on phones.
- **3D skills globe:** Three.js loads only when the section gets close, and stops drawing when it's off screen.
- **Reduced motion:** every animation has a still version for visitors who prefer it.

## Run it locally

You need [Node.js](https://nodejs.org/) 22.12 or newer.

```bash
git clone https://github.com/cawotlynn/portfolio.git
cd portfolio
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local site, usually at <http://localhost:5173/portfolio/> |
| `npm run build` | Checks types and builds the site into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run deploy` | Builds the site and publishes it to GitHub Pages |

## Where things live

| To change | Edit |
| --- | --- |
| Name, intro, bio, links | `src/data/profile.ts` |
| Project cards and pop-up text | `src/data/projects.ts` |
| Project previews | `src/components/previews/` |
| Timeline | `src/data/timeline.ts` |
| Skills and captions | `src/data/skills.ts` |
| Cover landscape | `src/components/Landscape.tsx` |
| Keycaps | `KEYS` in `src/components/keycaps/KeycapCluster.tsx` |
| Colours and fonts | `@theme` at the top of `src/index.css` |
| Resume | `public/Song_Tung_Lynn_CV.pdf` (keep the name) |

To add a project preview, create the component, register it in `src/components/ProjectMedia.tsx`, and set `preview` on the project in `src/data/projects.ts`.

## Deployment

The site is on GitHub Pages. `npm run deploy` builds it and pushes `dist/` to the `gh-pages` branch. Pushing to `main` alone does not update the live site.

`base` in `vite.config.ts` must match the repo name. To host the site at the root of a domain instead, change it to `/`.
