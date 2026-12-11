/**
 * Data-access helpers for content collections.
 *
 * Pages call these instead of `getCollection()` directly, so filtering
 * (drafts) and sorting rules live in one place.
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type Note = CollectionEntry<'notes'>;

/** Drafts are visible in `npm run dev` but excluded from production builds. */
const isPublished = ({ data }: { data: { draft: boolean } }) => import.meta.env.DEV || !data.draft;

/** All published projects, ordered by `order` then title. */
export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection('projects', isPublished);
  return projects.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

/** The project marked `featured: true` (first one wins if several are). */
export async function getFeaturedProject(): Promise<Project | undefined> {
  return (await getProjects()).find((p) => p.data.featured);
}

/** All published notes, oldest first (reading order). */
export async function getNotes(): Promise<Note[]> {
  const notes = await getCollection('notes', isPublished);
  return notes.sort((a, b) => a.data.date.getTime() - b.data.date.getTime());
}
