/**
 * ─────────────────────────────────────────────────────────────
 *  SECTION HEADINGS
 *  The title and short intro for each section of the page.
 *  Wrap a word in *asterisks* to set it in italic.
 * ─────────────────────────────────────────────────────────────
 */
export const sections = {
  about: {
    eyebrow: 'About',
    title: 'Software that *stays* simple to change.',
  },
  skills: {
    eyebrow: 'Technical skills',
    title: 'The *toolkit*.',
    aside: 'Grouped by how I use them, from the API layer down to the infrastructure it runs on.',
  },
  experience: {
    eyebrow: 'Experience',
    title: 'Where I’ve been *building*.',
  },
  projects: {
    eyebrow: 'Featured projects',
    title: 'Selected *work*.',
    aside: 'AI-backed services and automations, from the API to the agent.',
  },
  education: {
    eyebrow: 'Education',
    title: '*Foundations*.',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Have a role or a project in *mind*?',
    aside: 'Whether it’s a role, a project or a question about something I’ve built, my inbox is open. Email is the fastest way to reach me.',
  },
} satisfies Record<string, { eyebrow: string; title: string; aside?: string }>;
