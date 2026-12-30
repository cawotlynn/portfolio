export type Project = {
  title: string
  summary: string
  /** One line, for the list view and the pop-up. */
  short: string
  stack: string[]
  /** Animated thumbnail, from src/components/previews. */
  preview: 'particles' | 'spellbook' | 'worksheet' | 'flashcards'
  /** For the pop-up: two or three sentences, then three or four points. */
  overview: string
  features: string[]
  /** Leave demo and repo out until the links exist. */
  demo?: string
  repo?: string
}

/** Shown in this order, in both the grid and the list. */
export const projects: Project[] = [
  {
    title: 'Particle Field',
    summary:
      "A sphere of 3,000 particles that you move, resize and burst with hand gestures over your webcam. MediaPipe tracks up to two hands in the browser, and there's a mouse and touch mode if you'd rather leave the camera off.",
    short: 'A 3,000-particle sphere you control with hand gestures.',
    stack: ['JavaScript', 'Three.js', 'MediaPipe Hands', 'HTML5', 'CSS3'],
    preview: 'particles',
    overview:
      "Particle Field swaps the mouse for your webcam: move your hand to push a glowing sphere around, or spread both hands to resize it. The hand tracking runs in your browser, not on a server. If you'd rather not use a camera, mouse and touch work too.",
    features: [
      'One hand moves and spins the sphere, and two hands resize it',
      'Pinch and hold to charge it up, then let go to burst it and watch it reform',
      'The number of fingers you hold up changes the colours',
      'The webcam can sit in a corner or fill the background',
    ],
    demo: 'https://particles-field.netlify.app/',
    repo: 'https://github.com/cawotlynn/Particle-field',
  },
  {
    title: 'The Hogwarts Book of Spells',
    summary:
      'Say a spell out loud, or type it, and an owl drops off a scroll explaining what it does. It recognises 25 incantations and runs from a single HTML file, with no libraries.',
    short: 'Say one of 25 spells out loud and an owl brings you a scroll.',
    stack: ['JavaScript', 'Web Speech API', 'HTML5', 'CSS3'],
    preview: 'spellbook',
    overview:
      "This is a spellbook you can talk to, set against a night view of Hogwarts. Say an incantation and the page casts it, then unrolls a parchment scroll explaining what the spell does. Speech recognition doesn't work in every browser, so you can type the spell instead.",
    features: [
      'Recognises 25 incantations, spoken or typed',
      'Different effects for different spells, such as red beams and floating objects',
      'A spellbook menu for browsing every spell and what it does',
      'An animated castle, lake and forest drawn with only CSS and SVG',
    ],
    demo: 'https://hogwarts-spellbook.netlify.app/',
    repo: 'https://github.com/cawotlynn/Hogwarts-Book-of-Spells',
  },
  {
    title: 'Lesson & Worksheet Studio for Tutors',
    summary:
      'A full-stack worksheet builder for Malaysian tutors (KSSR Primary 1–6 & KSSM Form 1–5, 11 subjects) with English/中文/Bilingual support, print-ready A4 PDF export, and a live Supabase library.',
    short: 'Printable KSSR and KSSM worksheets in English, 中文 or both.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vercel'],
    preview: 'worksheet',
    overview:
      "I volunteer as a tutor with Ajar-Ajar Malaysia, and built this to make weekly lesson prep faster. You pick a level, subject and topics, and get a printable worksheet with an answer key. The live demo uses samples I prepared in advance, because generating new worksheets with Gemini needs an API key.",
    features: [
      'KSSR and KSSM topics for Primary 1–6 and Form 1–5, across 11 subjects',
      'English, 中文, or bilingual with the translation under each line',
      'Prints to a clean A4 PDF, with or without the answer key',
      'Saves worksheets to a private library, with no account needed',
    ],
    demo: 'https://worksheet-studio-six.vercel.app/',
    repo: 'https://github.com/cawotlynn/worksheet-studio',
  },
  {
    title: 'Flashcards App',
    summary:
      'Turn notes, slides and screenshots into flashcards, then flip through them and rate how well you knew each one. The ratings decide when a card is next due, and everything stays in your browser.',
    short: 'Turn notes, slides and screenshots into flashcards.',
    stack: ['TypeScript', 'Vite', 'Playwright', 'Vercel'],
    preview: 'flashcards',
    overview:
      "Writing flashcards by hand takes time you could spend studying. This app drafts them from files you already have, and you can edit the cards before saving. It runs entirely in the browser, so there's no account and your files are never uploaded.",
    features: [
      'Imports CSV, TXT, PDF, PPTX, PNG and JPG files',
      'Again, Hard, Good and Easy ratings decide when each card is next due',
      'A dashboard with a mastery ring, daily goal, 7-day chart and 12-week heatmap',
      'Keyboard shortcuts, plus light and dark themes',
    ],
    demo: 'https://flashcard-app-ten-psi.vercel.app/',
    repo: 'https://github.com/cawotlynn/flashcard-app',
  },
]
