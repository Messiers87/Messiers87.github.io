/**
 * /status.json: when did I last push to GitHub, including private repos?
 *
 * This is a static endpoint. A .ts file in src/pages exporting GET becomes a
 * route, and with static output Astro runs it once at build time and writes
 * the result to dist/status.json. The token is used here, on the build
 * machine, so it never reaches the browser.
 *
 *   with GH_STATUS_TOKEN → your repos, private ones included
 *   without it           → public repos only (local dev, or before the secret is set)
 *
 * Only a timestamp is published, never repo names. The deploy workflow
 * rebuilds hourly to keep it fresh, and StatusLight.astro reads it in the browser.
 */
import type { APIRoute } from 'astro';
import { GH_STATUS_TOKEN } from 'astro:env/server';
import { STATUS } from '@/config/site';

export const GET: APIRoute = async () => {
  const lastActive = await fetchLastPush().catch((error) => {
    console.warn('[status.json] GitHub request failed:', error);
    return null; // never fail the whole build over a status light
  });

  return new Response(JSON.stringify({ lastActive, generatedAt: new Date().toISOString() }), {
    headers: { 'Content-Type': 'application/json' },
  });
};

/** ISO time of the most recent push to any of my repos, or null. */
async function fetchLastPush(): Promise<string | null> {
  if (!STATUS.githubUser) return null;

  // /user/repos = "repos the token can see" (includes private);
  // /users/<name>/repos = public repos only.
  const url = GH_STATUS_TOKEN
    ? 'https://api.github.com/user/repos?sort=pushed&direction=desc&per_page=1'
    : `https://api.github.com/users/${STATUS.githubUser}/repos?sort=pushed&direction=desc&per_page=1`;

  const res = await fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
      ...(GH_STATUS_TOKEN && { Authorization: `Bearer ${GH_STATUS_TOKEN}` }),
    },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  const [latest]: { pushed_at: string }[] = await res.json();
  return latest?.pushed_at ?? null;
}
