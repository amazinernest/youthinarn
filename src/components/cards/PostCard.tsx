import Image from 'next/image';
import Link from 'next/link';
import type { Post } from '@/lib/db/schema';
import { formatDate } from '@/lib/format';
import { mediaUrl } from '@/lib/media';

export function PostCard({ p, priority }: { p: Post; priority?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col" data-reveal>
      <div className="media-frame aspect-[16/10]">
        <Image src={p.coverImage ? mediaUrl(p.coverImage) : '/images/photos/about.jpg'} alt={p.coverAlt ?? ''} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" priority={priority} className="transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]" />
      </div>
      <div className="mt-5 flex items-center gap-3 text-[0.8125rem] text-slate">
        <span className="rounded-[3px] bg-paper-2 px-2 py-0.5 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ink">{p.category}</span>
        <time dateTime={p.publishedAt?.toISOString()}>{formatDate(p.publishedAt)}</time>
      </div>
      <h3 className="mt-3 text-[1.35rem] leading-snug tracking-[-0.025em]">
        <Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-slate">{p.excerpt}</p>
      <p className="mt-auto pt-4 text-sm text-ink/80">By {p.authorName}</p>
    </article>
  );
}
