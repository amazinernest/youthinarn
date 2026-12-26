import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Prose } from '@/components/site/Prose';
import { PostCard } from '@/components/cards/PostCard';
import { JsonLd, breadcrumbLd } from '@/components/site/JsonLd';
import { getPost, getRelatedPosts } from '@/lib/queries';
import { formatDate, readingMinutes } from '@/lib/format';
import { mediaUrl } from '@/lib/media';
import { SITE } from '@/lib/content/site';

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await getPost((await params).slug);
  if (!p) return { title: 'Post not found' };
  return { title: p.title, description: p.excerpt, alternates: { canonical: `/blog/${p.slug}` }, openGraph: { type: 'article', publishedTime: p.publishedAt?.toISOString(), images: p.coverImage ? [mediaUrl(p.coverImage)] : undefined } };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p) notFound();
  const related = await getRelatedPosts(slug, 3);
  const share = encodeURIComponent(`${SITE.url}/blog/${p.slug}`);
  return (
    <article>
      <header className="on-dark bg-ink pb-16 pt-40 md:pt-48" data-header-theme="dark">
        <div className="container-narrow">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white"><ArrowLeft size={15} /> Blog and news</Link>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-white/70">
            <span className="rounded-full bg-brand px-3 py-1 font-semibold text-ink">{p.category}</span>
            <time dateTime={p.publishedAt?.toISOString()}>{formatDate(p.publishedAt)}</time>
            <span>{readingMinutes(p.body)} min read</span>
          </div>
          <h1 className="mt-5 text-[clamp(2.1rem,4.6vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">{p.title}</h1>
          <p className="mt-6 text-lead text-white/75">{p.excerpt}</p>
          <p className="mt-6 text-sm text-white/70">By <span className="font-semibold text-white">{p.authorName}</span></p>
        </div>
        {p.coverImage && (
          <div className="mx-auto mt-12 max-w-[60rem] px-[var(--gutter)]">
            <div className="media-frame aspect-[16/9] !rounded-[var(--radius-xl)]"><Image src={mediaUrl(p.coverImage)} alt={p.coverAlt ?? ''} fill priority sizes="100vw" /></div>
          </div>
        )}
      </header>
      <div className="bg-white pb-16 pt-10 md:pb-24" data-header-theme="light">
        <div className="container-narrow">
          <Prose body={p.body} />
          {p.externalUrl && <a href={p.externalUrl} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex items-center gap-2 rounded-full bg-card px-5 py-3 font-semibold ring-1 ring-rule hover:bg-paper-2">Read the original publication <ArrowUpRight size={15} /></a>}
          <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-rule pt-6 text-sm">
            <span className="text-slate">Share:</span>
            <a className="link-u" href={`https://wa.me/?text=${encodeURIComponent(p.title)}%20${share}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a className="link-u" href={`https://x.com/intent/post?url=${share}&text=${encodeURIComponent(p.title)}`} target="_blank" rel="noopener noreferrer">X</a>
            <a className="link-u" href={`https://www.linkedin.com/sharing/share-offsite/?url=${share}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="link-u" href={`https://www.facebook.com/sharer/sharer.php?u=${share}`} target="_blank" rel="noopener noreferrer">Facebook</a>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <section className="section-y-sm bg-card" data-header-theme="light">
          <div className="container-x">
            <h2 className="text-h3">Keep reading</h2>
            <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <PostCard key={r.id} p={r} />)}</div>
          </div>
        </section>
      )}
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.excerpt, datePublished: p.publishedAt?.toISOString(), dateModified: p.updatedAt.toISOString(), author: { '@type': 'Person', name: p.authorName }, publisher: { '@id': `${SITE.url}/#organization` }, image: p.coverImage ? `${SITE.url}${mediaUrl(p.coverImage)}` : undefined, mainEntityOfPage: `${SITE.url}/blog/${p.slug}` }} />
      <JsonLd data={breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }, { name: p.title, path: `/blog/${p.slug}` }])} />
    </article>
  );
}
