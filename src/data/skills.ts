export type Skill = { name: string; note: string }

/** Shown on the globe, or as a plain grid with reduced motion or without WebGL. */
export const skillGroups: { title: string; skills: Skill[] }[] = [
  {
    title: 'Languages',
    skills: [
      { name: 'Python', note: 'Data science coursework in Google Colab & self-study' },
      { name: 'Java (JDK 25)', note: 'Coursework & OOP' },
      { name: 'C++', note: 'CS coursework on core programming logic & syntax' },
      { name: 'JavaScript', note: 'Particle Field & the spellbook' },
      { name: 'TypeScript', note: 'Worksheets, flashcards & this site' },
      { name: 'HTML5', note: 'Used in every project here' },
      { name: 'CSS3', note: "Layouts & the spellbook's animations" },
      { name: 'SQL', note: 'Relational queries & Supabase (coursework/WIP)' },
    ],
  },
  {
    title: 'Frameworks & tools',
    skills: [
      { name: 'React', note: 'Worksheet Studio & this site' },
      { name: 'Tailwind CSS', note: 'Styling for this site' },
      { name: 'Three.js', note: 'Particle Field & this globe' },
      { name: 'Git & GitHub', note: 'Version control for my projects' },
      { name: 'Vercel', note: 'Hosting for worksheets & flashcards' },
    ],
  },
  {
    title: 'Core concepts',
    skills: [{ name: 'OOP', note: 'Classes, encapsulation, inheritance & polymorphism, from my current studies' }],
  },
]

export const skills = skillGroups.flatMap((group) => group.skills)

/** The moving strip under the hero. */
export const tickerItems = [
  'Python',
  'Java (JDK 25)',
  'C++',
  'JavaScript',
  'TypeScript',
  'React',
  'Tailwind',
  'SQL',
  'Three.js',
  'Git & GitHub',
]
