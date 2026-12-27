/**
 * Skills (from the CV), each with an optional brand logo
 * key (see src/config/logos.ts) and a short "element symbol" for the
 * periodic-table version. Skills without a logo render as text.
 */
import { LOGOS } from '@/config/logos';

/** Logos: simple-icons paths (src/config/logos.ts) plus two SVG files in src/assets/logos/. */
export type LogoKey = keyof typeof LOGOS | 'matplotlib' | 'astropy';
export type Skill = { name: string; logo?: LogoKey; symbol: string };
export type SkillGroup = { title: string; color: string; skills: Skill[] };

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Languages',
    color: '--color-orange',
    skills: [
      { name: 'Python', logo: 'python', symbol: 'Py' },
      { name: 'C++', logo: 'cpp', symbol: 'C+' },
      { name: 'JavaScript', logo: 'javascript', symbol: 'Js' },
      { name: 'TypeScript', logo: 'typescript', symbol: 'Ts' },
    ],
  },
  {
    title: 'Scientific computing',
    color: '--color-sky',
    skills: [
      { name: 'NumPy', logo: 'numpy', symbol: 'Np' },
      { name: 'Pandas', logo: 'pandas', symbol: 'Pd' },
      { name: 'SciPy', logo: 'scipy', symbol: 'Sp' },
      { name: 'SymPy', logo: 'sympy', symbol: 'Sy' },
      { name: 'Matplotlib', logo: 'matplotlib', symbol: 'Mp' },
      { name: 'Astropy', logo: 'astropy', symbol: 'Ap' },
    ],
  },
  {
    title: 'Tools & platforms',
    color: '--color-lavender',
    skills: [
      { name: 'Git', logo: 'git', symbol: 'Gi' },
      { name: 'GitHub', logo: 'github', symbol: 'Gh' },
      { name: 'Jupyter', logo: 'jupyter', symbol: 'Ju' },
      { name: 'Colab', logo: 'colab', symbol: 'Co' },
      { name: 'React', logo: 'react', symbol: 'Re' },
      { name: 'Three.js', logo: 'threejs', symbol: 'Th' },
      { name: 'GLSL', symbol: 'Gl' },
      { name: 'PRESTO', symbol: 'Pr' },
      { name: 'PSRCHIVE', symbol: 'Ps' },
    ],
  },
  {
    title: 'Machine learning',
    color: '--color-pink',
    skills: [
      { name: 'Deep learning', symbol: 'Dl' },
      { name: 'CNNs', symbol: 'Cn' },
      { name: 'Image classification', symbol: 'Ic' },
      { name: 'Computer vision', symbol: 'Cv' },
      { name: 'Model evaluation', symbol: 'Me' },
    ],
  },
];

/** Dark brand colours (GitHub, Three.js…) vanish on a dark page, so they render light instead. */
export function logoColor(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const lum = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return lum < 0.3 ? '#e8e8e8' : hex;
}
