'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { and, eq, ne, sql } from 'drizzle-orm';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import sharp from 'sharp';
import { db, schema } from '@/lib/db';
import { audit, createSession, destroySession, requireUser, verifyCredentials } from '@/lib/auth';
import { isLimited, rateLimit } from '@/lib/rate-limit';
import { slugify } from '@/lib/format';
import { getCollection, type CollectionKey } from '@/lib/collections';
import { DEFAULT_SETTINGS, SETTING_FIELDS } from '@/lib/content/site';

export type ActionState = { error?: string; ok?: string; fields?: Record<string, string> } | undefined;

const str = (fd: FormData, k: string) => String(fd.get(k) ?? '').trim();

/* eslint-disable @typescript-eslint/no-explicit-any */
const TABLES: Record<CollectionKey, any> = {
  posts: schema.posts,
  projects: schema.projects,
  team: schema.teamMembers,
  partners: schema.partners,
  gallery: schema.galleryItems,
  publications: schema.publications,
  testimonials: schema.testimonials,
};

function refresh(paths: string[]) {
  for (const p of ['/', '/sitemap.xml', ...paths]) revalidatePath(p);
  revalidatePath('/', 'layout');
}

// ── Auth ──────────────────────────────────────────────────────────────────
export async function loginAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const email = str(fd, 'email').toLowerCase();
  const password = String(fd.get('password') ?? '');
  const ip = ((await headers()).get('x-forwarded-for') ?? 'local').split(',')[0];
  const key = `login:${ip}:${email}`;
  if (isLimited(key, 5)) return { error: 'Too many failed attempts. Please wait 15 minutes and try again.' };
  if (!email || !password) return { error: 'Enter your email and password.' };
  const user = await verifyCredentials(email, password);
  if (!user) {
    rateLimit(key, 5, 15 * 60_000);
    await audit(null, 'login_failed', 'user', undefined, email);
    return { error: 'Email or password is incorrect.' };
  }
  await createSession(user.id);
  await audit(user.id, 'login', 'user', user.id);
  const next = str(fd, 'next');
  redirect(next.startsWith('/admin') ? next : '/admin');
}

export async function logoutAction() {
  await destroySession();
  redirect('/admin/login');
}

export async function changePasswordAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const me = await requireUser();
  const current = String(fd.get('current') ?? '');
  const next = String(fd.get('next') ?? '');
  if (next.length < 12) return { error: 'New password must be at least 12 characters.' };
  if (next !== String(fd.get('confirm') ?? '')) return { error: 'The new passwords do not match.' };
  if (!(await verifyCredentials(me.email, current))) return { error: 'Your current password is incorrect.' };
  await db.update(schema.users).set({ passwordHash: await bcrypt.hash(next, 12), updatedAt: new Date() }).where(eq(schema.users.id, me.id));
  await db.execute(sql`delete from yarn.sessions where user_id = ${me.id} and created_at < now() - interval '1 second'`);
  await createSession(me.id);
  await audit(me.id, 'password_changed', 'user', me.id);
  return { ok: 'Password updated. Other sessions have been signed out.' };
}

// ── Uploads ───────────────────────────────────────────────────────────────
const IMAGE_SIGNATURES: ((b: Buffer) => boolean)[] = [
  (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  (b) => b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])),
  (b) => b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WEBP',
  (b) => b.subarray(4, 12).toString().startsWith('ftypavi') || b.subarray(4, 12).toString().startsWith('ftypheic'),
];

/** Checks an uploaded image by its bytes, converts it to WebP without metadata and stores it. */
async function storeImage(file: File | null, userId: string, maxWidth = 2000): Promise<string | null> {
  if (!file || typeof file === 'string' || file.size === 0) return null;
  if (file.size > 4 * 1024 * 1024) throw new Error('Images must be 4 MB or smaller. Try a smaller photo.');
  const buf = Buffer.from(await file.arrayBuffer());
  if (!IMAGE_SIGNATURES.some((t) => t(buf))) throw new Error('Upload a JPEG, PNG or WebP image.');
  const keepAlpha = buf[0] === 0x89; // PNG logos keep transparency
  const out = await sharp(buf, { limitInputPixels: 50_000_000 }).rotate().resize({ width: maxWidth, withoutEnlargement: true }).webp({ quality: keepAlpha ? 90 : 80 }).toBuffer({ resolveWithObject: true });
  const [row] = await db
    .insert(schema.media)
    .values({ filename: `${slugify(file.name.replace(/\.[^.]+$/, '')) || 'image'}.webp`, mime: 'image/webp', size: out.data.length, width: out.info.width, height: out.info.height, data: out.data, uploadedBy: userId })
    .returning({ id: schema.media.id });
  return `media:${row.id}`;
}

async function storePdf(file: File | null, userId: string): Promise<string | null> {
  if (!file || typeof file === 'string' || file.size === 0) return null;
  if (file.size > 4 * 1024 * 1024) throw new Error('PDFs must be 4 MB or smaller. For bigger files, paste a link instead.');
  const buf = Buffer.from(await file.arrayBuffer());
  if (buf.subarray(0, 5).toString() !== '%PDF-') throw new Error('Upload a PDF file.');
  const [row] = await db
    .insert(schema.media)
    .values({ filename: `${slugify(file.name.replace(/\.[^.]+$/, '')) || 'document'}.pdf`, mime: 'application/pdf', size: buf.length, data: buf, uploadedBy: userId })
    .returning({ id: schema.media.id });
  return `media:${row.id}`;
}

// ── Content collections ───────────────────────────────────────────────────
export async function saveItemAction(key: CollectionKey, id: string | null, _: ActionState, fd: FormData): Promise<ActionState> {
  const me = await requireUser();
  const def = getCollection(key);
  if (!def) return { error: 'Unknown content type.' };
  const table = TABLES[key];
  const values: Record<string, unknown> = {};
  const fields: Record<string, string> = {};

  for (const f of def.fields) {
    if (f.type === 'image' || f.type === 'file') continue;
    if (f.type === 'checkbox') { values[f.name] = fd.get(f.name) === 'on'; continue; }
    const v = str(fd, f.name);
    if (f.required && !v) { fields[f.name] = `${f.label} is required`; continue; }
    if (f.max && v.length > f.max) { fields[f.name] = `Keep this under ${f.max} characters`; continue; }
    if (f.type === 'number') { const n = Number(v || f.defaultValue || 0); if (!Number.isInteger(n) || n < 0 || n > 9999) fields[f.name] = 'Enter a whole number'; else values[f.name] = n; continue; }
    if (f.type === 'url' && v && !/^https?:\/\/\S+$/i.test(v)) { fields[f.name] = 'Enter a full link starting with https://'; continue; }
    if (f.type === 'select' && f.options && v && !f.options.includes(v)) { fields[f.name] = 'Choose an option'; continue; }
    if (f.type === 'date') { values[f.name] = v ? new Date(v) : null; continue; }
    values[f.name] = v || null;
  }

  for (const f of def.fields.filter((x) => x.type === 'image' || x.type === 'file')) {
    try {
      const file = fd.get(f.name) as File | null;
      const stored = f.type === 'image' ? await storeImage(file, me.id, f.name === 'photo' ? 1000 : 2000) : await storePdf(file, me.id);
      if (stored) values[f.name] = stored;
      else if (fd.get(`remove_${f.name}`) === 'on') values[f.name] = null;
      else if (f.required && !id) fields[f.name] = `${f.label} is required`;
    } catch (e) { fields[f.name] = (e as Error).message; }
  }
  if (Object.keys(fields).length) return { error: 'Please fix the highlighted fields.', fields };

  const existing = id ? await db.select().from(table).where(eq(table.id, id)).limit(1).then((r: any[]) => r[0]) : null;
  if (id && !existing) return { error: 'This item no longer exists.' };

  if (def.slugFrom) {
    const slug = slugify(String(values.slug || values[def.slugFrom] || ''));
    if (!slug) return { error: 'Could not make a web address from the title.', fields: { slug: 'Enter a slug' } };
    const clash = await db.select({ id: table.id }).from(table).where(id ? and(eq(table.slug, slug), ne(table.id, id)) : eq(table.slug, slug)).limit(1);
    if (clash.length) {
      if (values.slug) return { error: 'Another item already uses that web address.', fields: { slug: 'Choose a different slug' } };
      values.slug = `${slug}-${Date.now().toString(36).slice(-4)}`;
    } else values.slug = slug;
  }
  if (key === 'posts') {
    if (values.status === 'PUBLISHED' && !values.publishedAt) values.publishedAt = existing?.publishedAt ?? new Date();
    if (!values.status) values.status = 'DRAFT';
  }

  values.updatedAt = new Date();
  let savedId = id;
  if (id) await db.update(table).set(values).where(eq(table.id, id));
  else {
    const [row] = await db.insert(table).values(values).returning({ id: table.id });
    savedId = row.id;
  }
  const title = String(values[def.titleField] ?? existing?.[def.titleField] ?? '');
  await audit(me.id, id ? 'update' : 'create', key, savedId!, title.slice(0, 200));
  const extra = def.publicPath ? [def.publicPath({ ...existing, ...values }), ...(existing ? [def.publicPath(existing)] : [])] : [];
  refresh([...def.paths, ...extra]);
  redirect(`/admin/${key}/${savedId}?saved=1`);
}

export async function deleteItemAction(key: CollectionKey, id: string) {
  const me = await requireUser();
  const def = getCollection(key);
  if (!def) return;
  const table = TABLES[key];
  const [row] = await db.select().from(table).where(eq(table.id, id)).limit(1);
  await db.delete(table).where(eq(table.id, id));
  await audit(me.id, 'delete', key, id, String(row?.[def.titleField] ?? '').slice(0, 200));
  refresh([...def.paths, ...(row && def.publicPath ? [def.publicPath(row)] : [])]);
  redirect(`/admin/${key}?deleted=1`);
}

// ── Messages ──────────────────────────────────────────────────────────────
const messageUpdate = z.object({ status: z.enum(['NEW', 'IN_PROGRESS', 'CLOSED', 'SPAM']), internalNotes: z.string().max(5000) });

export async function updateMessageAction(id: string, _: ActionState, fd: FormData): Promise<ActionState> {
  const me = await requireUser();
  const parsed = messageUpdate.safeParse({ status: str(fd, 'status'), internalNotes: str(fd, 'internalNotes') });
  if (!parsed.success) return { error: 'Invalid status.' };
  await db.update(schema.messages).set({ ...parsed.data, updatedAt: new Date() }).where(eq(schema.messages.id, id));
  await audit(me.id, 'update', 'message', id, parsed.data.status);
  revalidatePath('/admin', 'layout');
  return { ok: 'Saved.' };
}

export async function deleteMessageAction(id: string) {
  const me = await requireUser('ADMIN');
  await db.delete(schema.messages).where(eq(schema.messages.id, id));
  await audit(me.id, 'delete', 'message', id);
  revalidatePath('/admin', 'layout');
  redirect('/admin/messages?deleted=1');
}

// ── Site settings ─────────────────────────────────────────────────────────
export async function saveSettingsAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const me = await requireUser();
  const rows = SETTING_FIELDS.map((f) => ({ key: f.key, value: str(fd, f.key).slice(0, 4000) }));
  for (const r of rows) {
    if (['instagram', 'linkedin', 'x', 'facebook'].includes(r.key) && r.value && !/^https?:\/\//.test(r.value)) return { error: `The ${r.key} link must start with https://` };
  }
  for (const r of rows) {
    if (!(r.key in DEFAULT_SETTINGS)) continue;
    await db.insert(schema.settings).values({ ...r, updatedAt: new Date() }).onConflictDoUpdate({ target: schema.settings.key, set: { value: r.value, updatedAt: new Date() } });
  }
  await audit(me.id, 'update', 'settings');
  revalidatePath('/', 'layout');
  return { ok: 'Settings saved. The website now shows the new details.' };
}

// ── Users (admins only) ───────────────────────────────────────────────────
const newUserSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(160),
  role: z.enum(['ADMIN', 'EDITOR']),
  password: z.string().min(12, 'Temporary password must be at least 12 characters'),
});

export async function createUserAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const me = await requireUser('ADMIN');
  const parsed = newUserSchema.safeParse({ name: str(fd, 'name'), email: str(fd, 'email').toLowerCase(), role: str(fd, 'role'), password: String(fd.get('password') ?? '') });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const exists = await db.query.users.findFirst({ where: eq(schema.users.email, parsed.data.email) });
  if (exists) return { error: 'A user with that email already exists.' };
  const [u] = await db.insert(schema.users).values({ name: parsed.data.name, email: parsed.data.email, role: parsed.data.role, passwordHash: await bcrypt.hash(parsed.data.password, 12) }).returning({ id: schema.users.id });
  await audit(me.id, 'create', 'user', u.id, parsed.data.email);
  revalidatePath('/admin/users');
  return { ok: `Created ${parsed.data.email}. Share the temporary password privately and ask them to change it under Account.` };
}

export async function updateUserAction(id: string, fd: FormData) {
  const me = await requireUser('ADMIN');
  const role = str(fd, 'role') === 'ADMIN' ? 'ADMIN' : 'EDITOR';
  const active = fd.get('active') === 'on';
  if (id === me.id && (role !== 'ADMIN' || !active)) redirect('/admin/users?self=1');
  await db.update(schema.users).set({ role, active, updatedAt: new Date() }).where(eq(schema.users.id, id));
  if (!active) await db.delete(schema.sessions).where(eq(schema.sessions.userId, id));
  await audit(me.id, 'update', 'user', id, `${role} active=${active}`);
  revalidatePath('/admin/users');
}
