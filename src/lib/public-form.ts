import 'server-only';
import { NextResponse } from 'next/server';
import type { ZodType } from 'zod';
import { fieldErrors } from './validation';
import { rateLimit } from './rate-limit';
import { clientIpHash } from './auth';

/** Shared checks for public forms: same origin, size, rate limit, spam signals and validation. */
export async function handlePublicForm<T>(req: Request, schema: ZodType<T>, save: (data: T, meta: { sourcePath?: string; ipHash: string; spam: boolean }) => Promise<{ reference: string }>) {
  const origin = req.headers.get('origin');
  const host = req.headers.get('host');
  if (origin && host && new URL(origin).host !== host) return NextResponse.json({ message: 'Cross site submissions are not allowed.' }, { status: 403 });
  const raw = await req.text();
  if (raw.length > 20_000) return NextResponse.json({ message: 'Submission too large.' }, { status: 413 });
  const ipHash = await clientIpHash();
  const rl = rateLimit(`form:${ipHash}`, 8, 10 * 60_000);
  if (!rl.ok) return NextResponse.json({ message: 'Too many submissions. Please wait a few minutes and try again.' }, { status: 429 });
  let body: Record<string, unknown>;
  try { body = JSON.parse(raw); } catch { return NextResponse.json({ message: 'Invalid request.' }, { status: 400 }); }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ message: 'Please check the highlighted fields.', errors: fieldErrors(parsed.error as never) }, { status: 422 });
  const started = Number(body.startedAt);
  const spam = Boolean(body.company_website) || (Number.isFinite(started) && Date.now() - started < 2500);
  const sourcePath = typeof body.sourcePath === 'string' ? body.sourcePath.slice(0, 200) : undefined;
  try {
    const { reference } = await save(parsed.data, { sourcePath, ipHash, spam });
    return NextResponse.json({ reference }, { status: 201 });
  } catch (err) {
    console.error('[form] could not save submission', err);
    return NextResponse.json({ message: 'We could not save your message. Please email info@youthinarn.org instead.' }, { status: 500 });
  }
}
