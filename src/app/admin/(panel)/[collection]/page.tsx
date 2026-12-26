import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { asc, desc } from 'drizzle-orm';
import { db, schema } from '@/lib/db';
import { Badge, PageTitle, card } from '@/components/admin/fields';
import { getCollection } from '@/lib/collections';
import { mediaUrl } from '@/lib/media';
import { formatDate } from '@/lib/format';

/* eslint-disable @typescript-eslint/no-explicit-any */
const TABLES: Record<string, any> = { posts: schema.posts, projects: schema.projects, team: schema.teamMembers, partners: schema.partners, gallery: schema.galleryItems, publications: schema.publications, testimonials: schema.testimonials };

export async function generateMetadata({ params }: { params: Promise<{ collection: string }> }) {
  return { title: getCollection((await params).collection)?.label ?? 'Not found' };
}

export default async function CollectionList({ params, searchParams }: { params: Promise<{ collection: string }>; searchParams: Promise<{ deleted?: string }> }) {
  const { collection } = await params;
  const sp = await searchParams;
  const def = getCollection(collection);
  if (!def) notFound();
  const t = TABLES[collection];
  const rows: any[] = await db.select().from(t).orderBy(...(def.ordered ? [asc(t.sortOrder), desc(t.createdAt)] : [desc(t.createdAt)]));
  const tone = (v: string) => (v === 'PUBLISHED' || v === 'Current' ? 'green' : v === 'DRAFT' ? 'amber' : 'slate');
  return (
    <>
      <PageTitle title={def.label} sub={def.intro}>
        <Link href={`/admin/${collection}/new`} className="inline-flex min-h-11 items-center rounded-sm bg-ink px-5 text-sm text-white">Add {def.singular}</Link>
      </PageTitle>
      {sp.deleted && <p className="mb-4 rounded-sm bg-[#e6f4ea] px-4 py-3 text-sm text-emerald" role="status">Deleted.</p>}
      {rows.length === 0 ? (
        <div className={`${card} p-10 text-center text-slate`}>Nothing here yet. Use “Add {def.singular}” to create the first one.</div>
      ) : collection === 'gallery' ? (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
          {rows.map((r) => (
            <li key={r.id}>
              <Link href={`/admin/${collection}/${r.id}`} className={`${card} block overflow-hidden hover:shadow-card`}>
                <span className="relative block aspect-square bg-paper-2"><Image src={mediaUrl(r.image)} alt="" fill sizes="240px" className="object-cover" /></span>
                <span className="flex items-center gap-2 p-2.5 text-xs text-slate"><span className="flex-1 truncate">{r.caption || 'No caption'}</span>{!r.visible && <Badge tone="amber">hidden</Badge>}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <ul className={`${card} divide-y divide-rule`}>
          {rows.map((r) => (
            <li key={r.id}>
              <Link href={`/admin/${collection}/${r.id}`} className="flex items-center gap-4 p-3 hover:bg-paper/60">
                {def.imageField && (
                  <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-sm bg-paper-2">
                    {r[def.imageField] && <Image src={mediaUrl(r[def.imageField])} alt="" fill sizes="56px" className={def.key === 'partners' ? 'object-contain p-1' : 'object-cover'} />}
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{r[def.titleField] || 'Untitled'}</span>
                  <span className="block truncate text-sm text-slate">{[def.subtitleField && r[def.subtitleField], r.publishedAt && formatDate(r.publishedAt)].filter(Boolean).join(' · ')}</span>
                </span>
                <span className="flex flex-wrap justify-end gap-1">
                  {def.badgeField && r[def.badgeField] && <Badge tone={tone(r[def.badgeField]) as 'green'}>{r[def.badgeField] === 'PUBLISHED' ? 'published' : r[def.badgeField] === 'DRAFT' ? 'draft' : r[def.badgeField]}</Badge>}
                  {r.visible === false && <Badge tone="amber">hidden</Badge>}
                  {def.ordered && <Badge>#{r.sortOrder}</Badge>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
