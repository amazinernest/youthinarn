import Link from 'next/link';
import { notFound } from 'next/navigation';
import { eq } from 'drizzle-orm';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { db, schema } from '@/lib/db';
import { PageTitle } from '@/components/admin/fields';
import { ItemForm } from '@/components/admin/ItemForm';
import { Confirm } from '@/components/admin/ui';
import { getCollection, type CollectionKey } from '@/lib/collections';
import { deleteItemAction, saveItemAction } from '../../../actions';

/* eslint-disable @typescript-eslint/no-explicit-any */
const TABLES: Record<string, any> = { posts: schema.posts, projects: schema.projects, team: schema.teamMembers, partners: schema.partners, gallery: schema.galleryItems, publications: schema.publications, testimonials: schema.testimonials };

export const metadata = { title: 'Edit' };

export default async function EditItem({ params, searchParams }: { params: Promise<{ collection: string; id: string }>; searchParams: Promise<{ saved?: string }> }) {
  const { collection, id } = await params;
  const { saved } = await searchParams;
  const def = getCollection(collection);
  if (!def) notFound();
  const isNew = id === 'new';
  if (!isNew && !/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const t = TABLES[collection];
  const raw = isNew ? null : (await db.select().from(t).where(eq(t.id, id)).limit(1))[0];
  if (!isNew && !raw) notFound();
  const row = raw ? Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, v instanceof Date ? v.toISOString() : v])) : null;
  const key = collection as CollectionKey;
  const title = raw ? String(raw[def.titleField] || `Edit ${def.singular}`) : `Add ${def.singular}`;
  const live = raw && def.publicPath && (raw.status ? raw.status === 'PUBLISHED' : raw.visible !== false) ? def.publicPath(raw) : null;
  return (
    <>
      <Link href={`/admin/${collection}`} className="mb-6 inline-flex items-center gap-2 text-sm text-slate hover:text-ink"><ArrowLeft size={15} /> {def.label}</Link>
      <PageTitle title={title}>
        {live && <a href={live} target="_blank" className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-card px-5 text-sm ring-1 ring-rule hover:bg-paper">View on website <ExternalLink size={14} /></a>}
        {raw && <Confirm action={deleteItemAction.bind(null, key, raw.id)} label="Delete" message={`Delete this ${def.singular}? This cannot be undone.`} />}
      </PageTitle>
      {saved && <p className="mb-4 rounded-sm bg-[#e6f4ea] px-4 py-3 text-sm text-emerald" role="status">Saved. The website has been updated.</p>}
      <ItemForm action={saveItemAction.bind(null, key, raw?.id ?? null)} fields={def.fields} row={row as never} singular={def.singular} />
    </>
  );
}
