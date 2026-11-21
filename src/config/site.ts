/**
 * Everything on the site that David still has to supply lives here.
 * Values marked PLACEHOLDER render as-is so the layout is real, and the dev
 * server shows a banner listing them. Replace each one before deploying.
 */
export const site = {
  name: 'David Kayne',
  domain: 'djkayne.com',
  headline: 'Systems Integrator 2 building AI automation and agent infrastructure',

  /** Contact email shown across the site. */
  email: 'dkayne.vaca@gmail.com',

  /** LinkedIn profile URL. */
  linkedin: 'https://www.linkedin.com/in/david-j-kayne/',

  /** GitHub profile URL (profile only; no project repos are linked). */
  github: 'https://github.com/davidtrys',

  /** Sample resume PDF in /public (no phone, email or street address in it). */
  resume: { href: '/david-kayne-resume.pdf', ready: true },

  /** Open decision: show the one-line consulting note on Contact and Home. */
  showConsultingNote: false,
  consultingNote:
    'I also take on small AI agent and IT setup projects for businesses in Pittsburgh.',

  location: 'Pittsburgh, PA',
  workPreference: 'Ideally remote, and willing to relocate for the right role.',

  certifications: [
    { area: 'Cloud and ops', items: ['CompTIA Cloud+', 'Azure Fundamentals', 'ITIL 4 Foundation', 'CompTIA Network+'] },
    { area: 'Security', items: ['GIAC GCIA', 'CompTIA Security+', 'CompTIA CySA+', 'CompTIA PenTest+'] },
  ],
  targetRoles: [
    { area: 'Cloud and infrastructure', items: ['Solutions Architect', 'Cloud Engineer', 'DevOps Engineer', 'Site Reliability Engineer', 'Platform Engineer'] },
    { area: 'Networking and security', items: ['Network Engineer', 'Security Engineer', 'SOC Analyst'] },
    { area: 'AI and automation', items: ['AI Automation Engineer', 'Solutions Engineer', 'Implementation Engineer', 'Forward Deployed Engineer'] },
  ],
} as const;

export const isPlaceholder = {
  email: site.email.endsWith('@example.com'),
  linkedin: site.linkedin.includes('your-profile'),
  github: site.github.includes('your-username'),
};

export const placeholders = [
  site.email.endsWith('@example.com') && 'Contact email (src/config/site.ts → email)',
  site.linkedin.includes('your-profile') && 'LinkedIn URL (src/config/site.ts → linkedin)',
  site.github.includes('your-username') && 'GitHub URL (src/config/site.ts → github)',
  !site.resume.ready && 'Sample resume PDF (public/david-kayne-resume.pdf, then resume.ready)',
].filter(Boolean) as string[];
