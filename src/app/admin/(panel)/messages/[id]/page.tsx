import Link from 'next/link';
import { notFound } from 'next/navigation';
import { eq } from 'drizzle-orm';
import { ArrowLeft } from 'lucide-react';
import { db, schema } from '@/lib/db';
import { requireUser } from '@/lib/auth';
import { Badge, PageTitle, card, statusTone } from '@/components/admin/fields';
import { Confirm } from '@/components/admin/ui';
import { formatDateTime } from '@/lib/format';
import { MESSAGE_KINDS } from '@/lib/content/site';
import { deleteMessageAction, updateMessageAction } from '../../../actions';
import { MessageForm } from './MessageForm';

export const metadata = { title: 'Message' };

export default async function MessagePage({ params }: { params: Promise<{ id: string }> }) {
  const me = await requireUser();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const m = await db.query.messages.findFirst({ where: eq(schema.messages.id, id) });
  if (!m) notFound();
  const rows: [string, React.ReactNode][] = [
    ['Reference', <span key="r" className="num">{m.reference}</span>],
    ['Received', formatDateTime(m.createdAt)],
    ['Type', MESSAGE_KINDS[m.kind]],
    ['Name', m.name || 'Not given'],
    ['Email', <a key="e" className="underline" href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject || 'Your message to YARN'}`)}`}>{m.email}</a>],
    ['Phone', m.phone ? <a key="p" className="underline" href={`tel:${m.phone.replace(/[^\d+]/g, '')}`}>{m.phone}</a> : 'Not given'],
    ['Organisation', m.organisation || 'Not given'],
    ['Subject', m.subject || 'Not given'],
    ['Sent from page', m.sourcePath || 'Not given'],
    ['Email alert sent', m.emailNotified ? 'Yes' : 'No'],
  ];
  return (
    <>
      <Link href="/admin/messages" className="mb-6 inline-flex items-center gap-2 text-sm text-slate hover:text-ink"><ArrowLeft size={15} /> All messages</Link>
      <PageTitle title={m.name || m.email} sub={MESSAGE_KINDS[m.kind]}><Badge tone={statusTone(m.status)}>{m.status.replace('_', ' ')}</Badge></PageTitle>
      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <section className={`${card} p-6`}>
          <dl className="divide-y divide-rule">
            {rows.map(([k, v]) => <div key={k} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr]"><dt className="text-sm text-slate">{k}</dt><dd>{v}</dd></div>)}
          </dl>
          {m.message && (<div className="mt-6"><h2 className="text-sm text-slate">Message</h2><p className="mt-2 whitespace-pre-wrap rounded-sm bg-paper p-4">{m.message}</p></div>)}
        </section>
        <section className={`${card} h-fit p-6`}>
          <h2 className="text-lg tracking-[-0.02em]">Follow up</h2>
          <MessageForm action={updateMessageAction.bind(null, m.id)} status={m.status} notes={m.internalNotes ?? ''} />
          {me.role === 'ADMIN' && (
            <div className="mt-6 border-t border-rule pt-6">
              <Confirm action={deleteMessageAction.bind(null, m.id)} label="Delete message" message="Permanently delete this message? This cannot be undone." />
              <p className="mt-2 text-xs text-slate">Use this when someone asks for their details to be removed. Otherwise mark it Done or Spam.</p>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
