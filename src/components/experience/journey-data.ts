/**
 * The events shown in the Experience section (the pulse-train diagram and its
 * detail panels). Edit dates and text here.
 *
 * Times are decimal years: `ym(2025, 8)` = start of August 2025 = 2025.58.
 * An event's `end` is the END of its last month (so June 2022 ends at ym(2022, 7)).
 */
export const ym = (year: number, month: number) => year + (month - 1) / 12;

/** "Now", computed when the site is built. */
const today = new Date();
export const NOW = today.getUTCFullYear() + (today.getUTCMonth() + today.getUTCDate() / 31) / 12;

export type JourneyEvent = {
  id: string;
  /** very short label for diagrams */
  short: string;
  start: number;
  /** undefined = still ongoing */
  end?: number;
  when: string;
  title: string;
  org: string;
  points: string[];
  /** CSS colour token used by the branch / pulse versions */
  color: string;
};

export const EVENTS: JourneyEvent[] = [
  {
    id: 'school',
    short: 'Class 12',
    start: ym(2021, 4),
    end: ym(2022, 7),
    when: 'April 2021 – June 2022',
    title: 'AISSCE (CBSE Class 12)',
    org: "Hillwood's Academy, New Delhi",
    points: ['Finished school, then moved to Pune to study physics.'],
    color: '--color-orange',
  },
  {
    id: 'iiser',
    short: 'IISER Pune',
    start: ym(2022, 10),
    end: ym(2027, 6),
    when: 'October 2022 – present (expected May 2027)',
    title: 'BS-MS Physics',
    org: 'IISER Pune',
    points: [
      'The main thread: everything else happens around it.',
      'Coursework: General Relativity, Cosmology, Deep Learning, NLP, Image and Video Processing with Deep Learning, Classical and Quantum Mechanics.',
    ],
    color: '--color-green',
  },
  {
    id: 'teaching',
    short: 'Teaching volunteer',
    start: ym(2023, 5),
    end: ym(2024, 3),
    when: 'May 2023 – February 2024',
    title: 'Teaching Volunteer, Science Nurture Program',
    org: 'Disha Club, IISER Pune',
    points: ['Taught 3–4 astronomy sessions to Class 9–10 students.', 'Led a village stargazing session.'],
    color: '--color-lavender',
  },
  {
    id: 'blackhole',
    short: 'Black hole tool',
    start: ym(2025, 6),
    end: ym(2025, 7),
    when: 'June 2025',
    title: 'Real-Time Black Hole Visualization Tool',
    org: 'Personal project',
    points: [
      'GPU raytracer in GLSL (Three.js, React) simulating lensing around a Schwarzschild black hole.',
      'Shipped as a responsive real-time web tool.',
    ],
    color: '--color-pink',
  },
  {
    id: 'imsc',
    short: 'IMSc (remote)',
    start: ym(2025, 8),
    end: ym(2026, 2),
    when: 'August 2025 – January 2026',
    title: 'Research Student: Eccentric Binary Pulsar Detectability',
    org: 'IMSc Chennai (remote project), under Dr. Manjari Bagchi',
    points: [
      'C++ simulation of compact binary orbits computing the weighted gamma factor across orbital phases.',
      'Reproduced published results (Bagchi et al., 2013) on pulsar signal degradation.',
    ],
    color: '--color-sky',
  },
  {
    id: 'capstone',
    short: 'Capstones',
    start: ym(2026, 4),
    end: ym(2026, 5),
    when: 'April 2026',
    title: 'DermAdapt and CNN lens classification',
    org: 'IISER Pune: industry research capstone and academic project',
    points: [
      'DermAdapt: concept and 12-month proof-of-concept plan for an on-device AI skincare system, with a patent review of 45 families.',
      'Built a CNN to classify simulated strong-lensing images by dark matter substructure.',
    ],
    color: '--color-orange',
  },
  {
    id: 'spotlight',
    short: 'SPOTLIGHT Thesis',
    start: ym(2026, 6),
    when: 'June 2026 – present',
    title: 'MS Thesis Researcher: Pulsar Search with SPOTLIGHT',
    org: 'NCRA-TIFR, Pune',
    points: [
      'Python workflow (Pandas, Astropy, PRESTO) for uGMRT observations: catalog cleaning, flux, rms noise and SNR estimation.',
      'Built a census of known in-beam sources for the SPOTLIGHT FFT-PC pulsar search pipeline.',
      'Currently trying to find new pulsars doing blind search using PC and IA Beam pulsar search pipelines.',
    ],
    color: '--color-green',
  },
];

/** Which event is open when the page loads: the newest. */
export const DEFAULT_ACTIVE = EVENTS[EVENTS.length - 1].id;
