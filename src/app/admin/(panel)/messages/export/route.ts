import { and, desc, eq, ne, type SQL } from 'drizzle-orm';
import { db, schema } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';
import { MESSAGE_KINDS, type MessageKind } from '@/lib/content/site';

const cell = (v: unknown) => {
  let s = v instanceof Date ? v.toISOString() : String(v ?? '');
  if (/^[=+\-@]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};

export async function GET(req: Request) {
  if (!(await getSessionUser())) return new Response('Unauthorised', { status: 401 });
  const u = new URL(req.url);
  const where: SQL[] = [];
  const status = u.searchParams.get('status');
  const kind = u.searchParams.get('kind');
  if (status && ['NEW', 'IN_PROGRESS', 'CLOSED', 'SPAM'].includes(status)) where.push(eq(schema.messages.status, status as 'NEW'));
  else where.push(ne(schema.messages.status, 'SPAM'));
  if (kind && kind in MESSAGE_KINDS) where.push(eq(schema.messages.kind, kind as MessageKind));
  const rows = await db.select().from(schema.messages).where(and(...where)).orderBy(desc(schema.messages.createdAt));
  const head = ['Reference', 'Received', 'Type', 'Status', 'Name', 'Email', 'Phone', 'Organisation', 'Subject', 'Message', 'Notes'];
  const lines = rows.map((m) => [m.reference, m.createdAt, MESSAGE_KINDS[m.kind], m.status, m.name, m.email, m.phone, m.organisation, m.subject, m.message, m.internalNotes].map(cell).join(','));
  return new Response([head.join(','), ...lines].join('\r\n'), {
    headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="yarn-messages-${new Date().toISOString().slice(0, 10)}.csv"` },
  });
}
