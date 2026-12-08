/** Formats a date as `[MM.YYYY]`, the style used in the Notes list. */
export function formatNoteDate(date: Date): string {
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  return `[${month}.${date.getUTCFullYear()}]`;
}

/** Formats a date for note pages, e.g. "1 April 2026". */
export function formatLongDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** True when a link points off-site (so it should open in a new tab). */
export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}
