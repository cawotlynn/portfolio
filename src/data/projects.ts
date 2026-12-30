export type Project = {
  title: string
  summary: string
  /** One line, for the list view. */
  short: string
  stack: string[]
  /** Animated thumbnail, from src/components/previews. */
  preview: 'particles' | 'spellbook' | 'worksheet' | 'flashcards'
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
    demo: 'https://flashcard-app-ten-psi.vercel.app/',
    repo: 'https://github.com/cawotlynn/flashcard-app',
  },
]
