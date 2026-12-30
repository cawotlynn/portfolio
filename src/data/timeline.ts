export type Milestone = {
  /** The big number beside the entry. */
  year: number
  dates: string
  title: string
  place: string
  detail: string
}

/** Newest first. Dates match the resume. */
export const timeline: Milestone[] = [
  {
    year: 2026,
    dates: 'September 2026 – Present',
    title: 'Year 1, CS (Artificial Intelligence)',
    place: 'Universiti Malaya',
    detail: 'First year of my degree, with Java and object-oriented programming as my main coursework so far.',
  },
  {
    year: 2026,
    dates: '2026 – Present',
    title: 'Weekly Volunteer Tutor',
    place: 'Ajar-Ajar Malaysia, Sg Way Center',
    detail:
      'I plan and teach a weekly session for primary and secondary students, and adjust it to how each of them learns.',
  },
  {
    year: 2026,
    dates: '2026',
    title: 'Personal Web & Interactive Projects',
    place: 'Building & deploying my portfolio and apps',
    detail: 'Hand tracking in Particle Field, voice input in the spellbook, and the globe further down this page.',
  },
  {
    year: 2025,
    dates: 'July 2025 – May 2026',
    title: 'Foundation in Physical Science',
    place: 'Centre for Foundation Studies in Science, Universiti Malaya',
    detail: 'Finished with a CGPA of 3.89, including an A in Computer Science.',
  },
  {
    year: 2024,
    dates: '2024 – 2025',
    title: 'President, Art Club',
    place: 'SMK Puteri Titiwangsa',
    detail: 'Planned and ran club activities. I was also secretary of the Girl Scouts Society that year.',
  },
  {
    year: 2020,
    dates: '2020 – 2022',
    title: 'YouTube Channel (12,000+ Subscribers)',
    place: 'Self-run',
    detail: 'Planned, filmed and edited every video on my own, before university.',
  },
]
