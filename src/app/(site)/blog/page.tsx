import Link from 'next/link';
import type { Metadata } from 'next';
import { Search } from 'lucide-react';
import { PageHero } from '@/components/site/PageHero';
import { PostCard } from '@/components/cards/PostCard';
import { getPostCategories, getPosts } from '@/lib/queries';

export const revalidate = 300;
export const metadata: Metadata = { title: 'Blog', description: 'YARN is a network of youth and youth-led civil society groups, farmers, scientists, and activists from the Global South.', alternates: { canonical: '/blog' } };

export default async function Blog({ searchParams }: { searchParams: Promise<{ q?: string; category?: string; page?: string }> }) {
  const sp = await searchParams;
  const q = sp.q?.slice(0, 80);
  const [data, categories] = await Promise.all([getPosts({ q, category: sp.category, page: Number(sp.page) || 1 }), getPostCategories()]);
  const link = (o: Record<string, string | undefined>) => {
    const u = new URLSearchParams(Object.entries({ q, category: sp.category, ...o }).filter(([, v]) => v) as [string, string][]);
    return `/blog${u.size ? `?${u}` : ''}`;
  };
  return (
    <>
      <PageHero crumbs={[{ name: 'Blog', path: '/blog' }]} title="Blog Post" intro="YARN is a network of youth and youth-led civil society groups, farmers, scientists, and activists from the Global South." />
      <section className="section-y-sm bg-white" data-header-theme="light">
        <div className="container-x">
          <h2 className="text-h2">Our Articles</h2>
          <div className="mt-8 flex flex-col gap-4 border-b border-rule pb-6 md:flex-row md:items-center md:justify-between">
            <nav aria-label="Categories" className="flex flex-wrap gap-1">
              {[undefined, ...categories].map((c) => (
                <Link key={c ?? 'all'} href={link({ category: c, page: undefined })} aria-current={sp.category === c ? 'page' : undefined} className={`rounded-[8px] px-4 py-2 text-[0.95rem] font-medium transition-colors ${sp.category === c ? 'bg-ink text-paper' : 'bg-paper hover:bg-paper-2'}`}>{c ?? 'All'}</Link>
              ))}
            </nav>
            <form action="/blog" role="search" className="relative md:w-80">
              {sp.category && <input type="hidden" name="category" value={sp.category} />}
              <label htmlFor="bq" className="sr-only">Search the blog</label>
              <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate" aria-hidden="true" />
              <input id="bq" name="q" defaultValue={q} placeholder="Search posts" className="field !pl-10" />
            </form>
          </div>
          {data.items.length === 0 ? (
            <p className="py-16 text-center text-slate">{q || sp.category ? 'No posts match that search.' : 'No posts yet.'}</p>
          ) : (
            <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{data.items.map((p, i) => <PostCard key={p.id} p={p} priority={i < 3} />)}</div>
          )}
          {data.pages > 1 && (
            <nav aria-label="Pagination" className="mt-14 flex items-center justify-between border-t border-rule pt-6 text-sm">
              {data.page > 1 ? <Link href={link({ page: String(data.page - 1) })} className="link-u font-semibold">Newer posts</Link> : <span />}
              <span className="text-slate">Page {data.page} of {data.pages}</span>
              {data.page < data.pages ? <Link href={link({ page: String(data.page + 1) })} className="link-u font-semibold">Older posts</Link> : <span />}
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
