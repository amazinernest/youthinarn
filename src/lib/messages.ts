import 'server-only';
import crypto from 'node:crypto';
import { and, eq } from 'drizzle-orm';
import { db, schema } from './db';
import { notifyNewMessage } from './email';
import type { MessageInput, NewsletterInput } from './validation';

const ref = (prefix: string) => `${prefix}-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
type Meta = { sourcePath?: string; ipHash: string; spam: boolean };

export async function createMessage(d: MessageInput, meta: Meta) {
  const [m] = await db.insert(schema.messages).values({
    reference: ref('YRN'), kind: d.kind, status: meta.spam ? 'SPAM' : 'NEW', name: d.name, email: d.email,
    phone: d.phone || null, organisation: d.organisation || null, subject: d.subject || null, message: d.message,
    sourcePath: meta.sourcePath, ipHash: meta.ipHash,
  }).returning();
  if (!meta.spam && (await notifyNewMessage(m))) await db.update(schema.messages).set({ emailNotified: true }).where(eq(schema.messages.id, m.id));
  return { reference: m.reference };
}

export async function addSubscriber(d: NewsletterInput, meta: Meta) {
  const existing = await db.query.messages.findFirst({ where: and(eq(schema.messages.kind, 'NEWSLETTER'), eq(schema.messages.email, d.email)) });
  if (existing) return { reference: existing.reference };
  const [m] = await db.insert(schema.messages).values({
    reference: ref('NEWS'), kind: 'NEWSLETTER', status: meta.spam ? 'SPAM' : 'NEW', name: d.name || null, email: d.email,
    subject: 'Newsletter signup', sourcePath: meta.sourcePath, ipHash: meta.ipHash,
  }).returning();
  return { reference: m.reference };
}
