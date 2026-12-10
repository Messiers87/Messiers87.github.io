/**
 * Site-wide data: identity, contact details, nav and social links.
 *
 * Everything a non-developer might want to tweak lives here, so components
 * never hard-code a name, email or URL. Change a value once → it updates
 * everywhere (nav, hero, footer, <head> meta).
 */

export const SITE = {
  title: 'Sandeep Kumar Das // Portfolio',
  description: 'Sandeep Kumar Das — Physics undergraduate exploring spacetime through computation.',
  author: 'Sandeep Kumar Das',
  /** Served from `public/cv.pdf`. Replace that file to update the CV. */
  cvUrl: '/cv.pdf',
} as const;

export const CONTACT = {
  email: 'sandeep.kumardas@students.iiserpune.ac.in',
} as const;

/**
 * In-page sections of the homepage. `id` must match the section's HTML id.
 * Links are written as `/#id` so they also work from sub-pages (e.g. a note).
 */
export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'featured', label: 'Featured' },
  { id: 'projects', label: 'Projects' },
  { id: 'notes', label: 'Notes' },
  { id: 'contact', label: 'Contact' },
] as const;

/** Links shown under "Explore" in the footer. */
export const FOOTER_LINKS = [
  { href: '/#home', label: 'Home' },
  { href: '/#featured', label: 'Featured' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#notes', label: 'Notes' },
] as const;

/**
 * Footer social links. `icon` is a name from src/components/ui/Icon.astro and
 * `color` is any CSS colour (here, pastel tokens from src/styles/tokens.css).
 */
export const SOCIAL_LINKS = [
  { label: 'Email', href: `mailto:${CONTACT.email}`, icon: 'mail', color: 'var(--color-orange)' },
  { label: 'GitHub', href: 'https://github.com/Messiers87', icon: 'github', color: 'var(--color-silver)' },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/mrhappy_79/',
    icon: 'instagram',
    color: 'var(--color-pink)',
  },
  { label: 'X', href: 'https://x.com/Messiers87', icon: 'x', color: 'var(--color-sky)' },
] as const;

/**
 * Status light in the footer's bottom bar (src/components/ui/StatusLight.astro).
 *
 * In the browser it reads your public GitHub activity and picks a state:
 *   last activity < activeWithinHours → online  (pulsing green) "Active · 3h ago"
 *   last activity < awayWithinDays    → away    (orange)        "Last active 4d ago"
 *   older                             → offline (grey)          "Last active 3w ago"
 * `state` + `label` are shown until the check finishes, and kept if it fails.
 * Set `githubUser` to '' to switch the live check off.
 */
export type StatusState = 'online' | 'away' | 'offline';
export const STATUS = {
  state: 'online' as StatusState,
  label: 'Active',
  githubUser: 'Messiers87',
  activeWithinHours: 24,
  awayWithinDays: 7,
};

/** Optional site features. Set to `false` to switch one off everywhere. */
export const FEATURES = {
  /** Little crewmate that follows the mouse cursor (desktop only). */
  cursorBuddy: true,
  /** Animated spacetime grid behind the landing section. */
  spacetimeBackground: true,
} as const;
