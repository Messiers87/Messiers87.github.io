/**
 * Illustration registry: the allowed `illustration` keys for project
 * frontmatter, and each illustration's accent colour (used for the project
 * card's hover ring so it matches the sticker).
 *
 * To add an illustration: create the .astro file, register it in
 * Illustration.astro, and add its key + accent here.
 */
export const ILLUSTRATIONS = ['blackhole', 'binary-pulsar', 'isolated-pulsar'] as const;

export type IllustrationName = (typeof ILLUSTRATIONS)[number];

export const ILLUSTRATION_ACCENTS: Record<IllustrationName, string> = {
  blackhole: '#ff8a3d', // accretion-disk orange
  'binary-pulsar': '#7b6cff', // neutron-star violet
  'isolated-pulsar': '#b8f53d', // pulsar lime
};
