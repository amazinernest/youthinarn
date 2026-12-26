import 'server-only';
import { cache } from 'react';
import { and, asc, desc, eq, ilike, lte, ne, or, sql } from 'drizzle-orm';
import { db, schema } from './db';
import { DEFAULT_SETTINGS, type Settings } from './content/site';

/** Public pages fall back to empty content instead of failing if the database is unreachable. */
async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    const e = err as Error & { cause?: Error };
    console.error('[queries] database unavailable:', e.cause?.message ?? e.message);
    return fallback;
  }
}

export const getSettings = cache(async (): Promise<Settings> => {
  const rows = await safe(() => db.select().from(schema.settings), [] as { key: string; value: string }[]);
  const out: Record<string, string> = { ...DEFAULT_SETTINGS };
  for (const r of rows) if (r.key in out) out[r.key] = r.value;
  return out as Settings;
});

const published = () => and(eq(schema.posts.status, 'PUBLISHED'), lte(schema.posts.publishedAt, new Date()));
export const PAGE_SIZE = 9;
type PostRow = typeof schema.posts.$inferSelect;

export async function getPosts(opts: { q?: string; category?: string; page?: number } = {}) {
  return safe(async () => {
    const page = Math.max(1, opts.page ?? 1);
    const filters = [published()];
    if (opts.category) filters.push(eq(schema.posts.category, opts.category));
    if (opts.q) {
      const like = `%${opts.q.replace(/[%_]/g, '')}%`;
      filters.push(or(ilike(schema.posts.title, like), ilike(schema.posts.excerpt, like), ilike(schema.posts.body, like))!);
    }
    const where = and(...filters);
    const [items, [{ count }]] = await Promise.all([
      db.select().from(schema.posts).where(where).orderBy(desc(schema.posts.publishedAt)).limit(PAGE_SIZE).offset((page - 1) * PAGE_SIZE),
      db.select({ count: sql<number>`count(*)::int` }).from(schema.posts).where(where),
    ]);
    return { items, total: count, page, pages: Math.max(1, Math.ceil(count / PAGE_SIZE)) };
  }, { items: [] as PostRow[], total: 0, page: 1, pages: 1 });
}

export const getLatestPosts = (limit = 3) =>
  safe(() => db.select().from(schema.posts).where(published()).orderBy(desc(schema.posts.publishedAt)).limit(limit), [] as PostRow[]);

export const getPostCategories = () =>
  safe(async () => (await db.selectDistinct({ c: schema.posts.category }).from(schema.posts).where(published()).orderBy(asc(schema.posts.category))).map((r) => r.c), [] as string[]);

export const getPost = (slug: string) =>
  safe(async () => (await db.query.posts.findFirst({ where: and(eq(schema.posts.slug, slug), published()) })) ?? null, null);

export const getRelatedPosts = (slug: string, limit = 3) =>
  safe(() => db.select().from(schema.posts).where(and(published(), ne(schema.posts.slug, slug))).orderBy(desc(schema.posts.publishedAt)).limit(limit), [] as PostRow[]);

export const getPublishedSlugs = () =>
  safe(() => db.select({ slug: schema.posts.slug, updatedAt: schema.posts.updatedAt }).from(schema.posts).where(published()), []);

const visibleOrdered = <T extends typeof schema.projects | typeof schema.teamMembers | typeof schema.partners | typeof schema.galleryItems | typeof schema.publications | typeof schema.testimonials>(t: T) =>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (db.select().from(t as any).where(eq((t as any).visible, true)).orderBy(asc((t as any).sortOrder), desc((t as any).createdAt)));

type ProjectRow = typeof schema.projects.$inferSelect;
export const getProjects = () => safe(() => visibleOrdered(schema.projects) as unknown as Promise<ProjectRow[]>, [] as ProjectRow[]);
export const getProject = (slug: string) =>
  safe(async () => (await db.query.projects.findFirst({ where: and(eq(schema.projects.slug, slug), eq(schema.projects.visible, true)) })) ?? null, null);

export const getTeam = () => safe(() => visibleOrdered(schema.teamMembers) as unknown as Promise<(typeof schema.teamMembers.$inferSelect)[]>, []);
export const getPartners = () => safe(() => visibleOrdered(schema.partners) as unknown as Promise<(typeof schema.partners.$inferSelect)[]>, []);
export const getGallery = () => safe(() => visibleOrdered(schema.galleryItems) as unknown as Promise<(typeof schema.galleryItems.$inferSelect)[]>, []);
export const getPublications = () => safe(() => visibleOrdered(schema.publications) as unknown as Promise<(typeof schema.publications.$inferSelect)[]>, []);
export const getTestimonials = () => safe(() => visibleOrdered(schema.testimonials) as unknown as Promise<(typeof schema.testimonials.$inferSelect)[]>, []);
