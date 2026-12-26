import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { sql } from 'drizzle-orm';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

const same = (a: string, b: string) => a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));

/**
 * One time first launch setup: loads the starting content and the first administrator.
 * Needs the AUTH_SECRET as a bearer token, and does nothing once any admin account exists.
 */
export async function POST(req: Request) {
  const secret = process.env.AUTH_SECRET ?? '';
  const token = (req.headers.get('authorization') ?? '').replace(/^Bearer\s+/i, '');
  if (secret.length < 32 || !same(token, secret)) return Response.json({ error: 'Not allowed' }, { status: 403 });

  const { rows } = await db.execute(sql`select count(*)::int as n from yarn.users`);
  if ((rows[0] as { n: number }).n > 0) return Response.json({ error: 'Setup already done' }, { status: 409 });

  const body = (await req.json().catch(() => ({}))) as { email?: string; name?: string; passwordHash?: string };
  if (!body.email || !/^\$2[aby]\$12\$/.test(body.passwordHash ?? '')) return Response.json({ error: 'email and passwordHash are required' }, { status: 400 });

  const seed = await fs.readFile(path.join(process.cwd(), 'db/seed.sql'), 'utf8');
  const empty = await db.execute(sql`select count(*)::int as n from yarn.projects`);
  if ((empty.rows[0] as { n: number }).n === 0) await db.execute(sql.raw(seed));
  await db.execute(sql`insert into yarn.users (email, name, password_hash, role) values (${body.email.toLowerCase()}, ${body.name ?? 'YARN Admin'}, ${body.passwordHash}, 'ADMIN')`);
  return Response.json({ ok: true });
}
