import Image from 'next/image';
import Link from 'next/link';
import type { Post } from '@/lib/db/schema';
import { formatDate } from '@/lib/format';
import { mediaUrl } from '@/lib/media';

export function PostCard({ p, priority }: { p: Post; priority?: boolean }) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className="media-frame aspect-[16/10]">
        <Image src={p.coverImage ? mediaUrl(p.coverImage) : '/images/photos/about.jpg'} alt={p.coverAlt ?? ''} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" priority={priority} className="transition-transform duration-700 group-hover:scale-[1.03]" />
      </div>
      <p className="mt-5 text-[0.92rem] text-slate"><span className="font-semibold text-leaf">{p.category}</span>, <time dateTime={p.publishedAt?.toISOString()}>{formatDate(p.publishedAt)}</time></p>
      <h3 className="mt-2 text-[1.35rem] font-semibold leading-snug tracking-[-0.018em] group-hover:text-navy">
        <Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-slate">{p.excerpt}</p>
      <p className="mt-auto pt-4 text-[0.92rem] text-slate">By {p.authorName}</p>
    </article>
  );
}
