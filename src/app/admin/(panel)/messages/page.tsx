import Link from 'next/link';
import { and, count, desc, eq, ilike, ne, or, type SQL } from 'drizzle-orm';
import { db, schema } from '@/lib/db';
import { Badge, PageTitle, card, statusTone } from '@/components/admin/fields';
import { formatDateTime } from '@/lib/format';
import { MESSAGE_KINDS, type MessageKind } from '@/lib/content/site';

export const metadata = { title: 'Messages' };
const PER = 30;
const STATUSES = ['NEW', 'IN_PROGRESS', 'CLOSED', 'SPAM'] as const;

export default async function Messages({ searchParams }: { searchParams: Promise<{ status?: string; kind?: string; q?: string; page?: string; deleted?: string }> }) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page) || 1);
  const where: SQL[] = [];
  if (STATUSES.includes(sp.status as never)) where.push(eq(schema.messages.status, sp.status as (typeof STATUSES)[number]));
  else where.push(ne(schema.messages.status, 'SPAM'));
  if (sp.kind && sp.kind in MESSAGE_KINDS) where.push(eq(schema.messages.kind, sp.kind as MessageKind));
  if (sp.q) {
    const like = `%${sp.q.replace(/[%_]/g, '')}%`;
    where.push(or(ilike(schema.messages.name, like), ilike(schema.messages.email, like), ilike(schema.messages.organisation, like), ilike(schema.messages.reference, like))!);
  }
  const w = and(...where);
  const [rows, [{ n }]] = await Promise.all([
    db.select().from(schema.messages).where(w).orderBy(desc(schema.messages.createdAt)).limit(PER).offset((page - 1) * PER),
    db.select({ n: count() }).from(schema.messages).where(w),
  ]);
  const pages = Math.max(1, Math.ceil(n / PER));
  const link = (o: Record<string, string | undefined>) => {
    const u = new URLSearchParams(Object.entries({ status: sp.status, kind: sp.kind, q: sp.q, ...o }).filter(([, v]) => v) as [string, string][]);
    return `/admin/messages${u.size ? `?${u}` : ''}`;
  };
  const exportHref = `/admin/messages/export?${new URLSearchParams(Object.entries({ status: sp.status, kind: sp.kind }).filter(([, v]) => v) as [string, string][])}`;
  return (
    <>
      <PageTitle title="Messages" sub={`${n} matching. Contact, volunteer, partnership, donation and newsletter forms all arrive here.`}>
        <a href={exportHref} className="inline-flex min-h-11 items-center rounded-sm bg-card px-5 text-sm ring-1 ring-rule hover:bg-paper">Export CSV</a>
      </PageTitle>
      {sp.deleted && <p className="mb-4 rounded-sm bg-[#e6f4ea] px-4 py-3 text-sm text-emerald" role="status">Message deleted.</p>}
      <div className={`${card} mb-4 grid gap-3 p-3`}>
        <nav aria-label="Status" className="flex flex-wrap gap-1">
          {[undefined, ...STATUSES].map((s) => (
            <Link key={s ?? 'all'} href={link({ status: s, page: undefined })} className={`rounded-sm px-3 py-2 text-sm ${sp.status === s ? 'bg-ink text-white' : 'hover:bg-paper'}`}>{s ? s.replace('_', ' ').toLowerCase() : 'All'}</Link>
          ))}
        </nav>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <nav aria-label="Type" className="flex flex-wrap gap-1">
            {[undefined, ...Object.keys(MESSAGE_KINDS)].map((k) => (
              <Link key={k ?? 'any'} href={link({ kind: k, page: undefined })} className={`rounded-sm px-3 py-2 text-sm ${sp.kind === k ? 'bg-paper-2' : 'hover:bg-paper'}`}>{k ? MESSAGE_KINDS[k as MessageKind] : 'Any type'}</Link>
            ))}
          </nav>
          <form className="lg:ml-auto" action="/admin/messages">
            {sp.status && <input type="hidden" name="status" value={sp.status} />}
            <label htmlFor="mq" className="sr-only">Search</label>
            <input id="mq" name="q" defaultValue={sp.q} placeholder="Search name, email, organisation" className="field !min-h-10 w-full lg:w-72" />
          </form>
        </div>
      </div>
      <div className={`${card} overflow-x-auto`}>
        <table className="w-full min-w-[48rem] text-left text-sm">
          <thead className="border-b border-rule text-slate">
            <tr><th className="p-4 font-normal">Received</th><th className="p-4 font-normal">Status</th><th className="p-4 font-normal">Type</th><th className="p-4 font-normal">From</th><th className="p-4 font-normal">Subject</th></tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {rows.length === 0 && <tr><td colSpan={5} className="p-8 text-center text-slate">No messages here yet.</td></tr>}
            {rows.map((m) => (
              <tr key={m.id} className="hover:bg-paper/60">
                <td className="whitespace-nowrap p-4 text-slate">{formatDateTime(m.createdAt)}</td>
                <td className="p-4"><Badge tone={statusTone(m.status)}>{m.status.replace('_', ' ')}</Badge></td>
                <td className="p-4">{MESSAGE_KINDS[m.kind]}</td>
                <td className="p-4"><Link href={`/admin/messages/${m.id}`} className="font-medium underline-offset-2 hover:underline">{m.name || m.email}</Link><span className="block text-xs text-slate">{m.organisation || m.email}</span></td>
                <td className="max-w-xs truncate p-4">{m.subject || m.message?.slice(0, 80) || ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {pages > 1 && (
        <nav aria-label="Pagination" className="mt-4 flex items-center justify-between text-sm">
          {page > 1 ? <Link href={link({ page: String(page - 1) })} className="underline">Previous</Link> : <span />}
          <span className="text-slate">Page {page} of {pages}</span>
          {page < pages ? <Link href={link({ page: String(page + 1) })} className="underline">Next</Link> : <span />}
        </nav>
      )}
    </>
  );
}
