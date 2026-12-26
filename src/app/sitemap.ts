import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/content/site';
import { getProjects, getPublishedSlugs } from '@/lib/queries';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ['', '/about', '/what-we-do', '/team', '/projects', '/partners', '/blog', '/publications', '/gallery', '/get-involved', '/contact', '/privacy'];
  const [posts, projects] = await Promise.all([getPublishedSlugs(), getProjects()]);
  return [
    ...pages.map((p) => ({ url: `${SITE.url}${p}`, changeFrequency: 'weekly' as const, priority: p === '' ? 1 : 0.7 })),
    ...projects.map((p) => ({ url: `${SITE.url}/projects/${p.slug}`, lastModified: p.updatedAt, priority: 0.6 })),
    ...posts.map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: p.updatedAt, priority: 0.6 })),
  ];
}
