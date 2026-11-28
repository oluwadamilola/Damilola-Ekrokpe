/**
 * Central profile + link configuration.
 *
 * Anything marked TODO needs Damilola's confirmation before launch.
 * Empty strings are handled gracefully: the UI hides the related button
 * instead of rendering a broken link.
 */
export const site = {
  name: 'Damilola Olukoju',
  firstName: 'Damilola',
  role: 'Power Platform Developer',
  roles: ['Power Platform Developer', 'AI & Automation', 'Software Developer'],
  location: 'London, UK',
  headline: {
    lead: 'I turn',
    struck: 'repetitive work',
    into: 'into',
    result: 'intelligent solutions.',
  },
  intro:
    'I build apps, automations and AI-powered solutions that turn real-world problems into smarter workflows.',
  /** Shown in the About section when a photo is supplied. Put the file in /public and set e.g. '/damilola.jpg'. */
  photo: '', // TODO: add your own photograph, e.g. '/damilola.jpg'
  links: {
    github: 'https://github.com/oluwadamilola',
    linkedin: 'https://www.linkedin.com/in/olukojudamilola/',
    email: '', // TODO: add the email address you want recruiters to use
    cv: '', // TODO: optional — add '/Damilola-Olukoju-CV.pdf' to /public and set it here
  },
  availability: 'Open to Power Platform, AI automation & software roles',
} as const

export type Site = typeof site
