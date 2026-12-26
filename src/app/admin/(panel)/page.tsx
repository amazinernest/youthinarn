import Link from 'next/link';
import { count, desc, eq, gte } from 'drizzle-orm';
import { Newspaper, Sprout, Users, Images, Handshake, BookOpen } from 'lucide-react';
import { db, schema } from '@/lib/db';
import { requireUser } from '@/lib/auth';
import { Badge, PageTitle, card, statusTone } from '@/components/admin/fields';
import { formatDateTime } from '@/lib/format';
import { mailConfigured } from '@/lib/email';
import { MESSAGE_KINDS } from '@/lib/content/site';

export const metadata = { title: 'Overview' };

export default async function Overview({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const user = await requireUser();
  const { denied } = await searchParams;
  const weekAgo = new Date(Date.now() - 7 * 864e5);
  const c = (t: any, w?: any) => db.select({ n: count() }).from(t).where(w); // eslint-disable-line @typescript-eslint/no-explicit-any
  const [[newM], [week], [subs], [posts], [drafts], [projects], [team], [gallery], [partners], [pubs], recent] = await Promise.all([
    c(schema.messages, eq(schema.messages.status, 'NEW')),
    c(schema.messages, gte(schema.messages.createdAt, weekAgo)),
    c(schema.messages, eq(schema.messages.kind, 'NEWSLETTER')),
    c(schema.posts, eq(schema.posts.status, 'PUBLISHED')),
    c(schema.posts, eq(schema.posts.status, 'DRAFT')),
    c(schema.projects), c(schema.teamMembers), c(schema.galleryItems), c(schema.partners), c(schema.publications),
    db.select().from(schema.messages).orderBy(desc(schema.messages.createdAt)).limit(6),
  ]);
  const tiles = [
    { k: 'New messages', v: newM.n, href: '/admin/messages?status=NEW' },
    { k: 'Received in 7 days', v: week.n, href: '/admin/messages' },
    { k: 'Newsletter signups', v: subs.n, href: '/admin/messages?kind=NEWSLETTER' },
    { k: 'Draft posts', v: drafts.n, href: '/admin/posts' },
  ];
  const content = [
    { k: 'Published posts', v: posts.n, href: '/admin/posts', icon: Newspaper },
    { k: 'Projects', v: projects.n, href: '/admin/projects', icon: Sprout },
    { k: 'Team members', v: team.n, href: '/admin/team', icon: Users },
    { k: 'Gallery photos', v: gallery.n, href: '/admin/gallery', icon: Images },
    { k: 'Members and partners', v: partners.n, href: '/admin/partners', icon: Handshake },
    { k: 'Publications', v: pubs.n, href: '/admin/publications', icon: BookOpen },
  ];
  return (
    <>
      <PageTitle title={`Welcome, ${user.name.split(' ')[0]}`} sub="Everything on youthinarn.org is managed from here." />
      {denied && <p className="mb-6 rounded-sm bg-[#fbe9e4] px-4 py-3 text-sm text-down">Only administrators can open that area.</p>}
      {!mailConfigured() && <p className="mb-6 rounded-sm bg-[#fdf1d8] px-4 py-3 text-sm text-[#8a5a00]">Email alerts are off, so new messages only show here. Check this page regularly.</p>}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {tiles.map((t) => (
          <Link key={t.k} href={t.href} className={`${card} p-6 transition-shadow hover:shadow-card`}>
            <p className="text-sm text-slate">{t.k}</p>
            <p className="num mt-3 text-[2.6rem] leading-none tracking-[-0.04em]">{t.v}</p>
          </Link>
        ))}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <section className={`${card} p-6`} aria-labelledby="recent">
          <div className="flex items-center justify-between">
            <h2 id="recent" className="text-lg tracking-[-0.02em]">Latest messages</h2>
            <Link href="/admin/messages" className="text-sm underline underline-offset-2">View all</Link>
          </div>
          {recent.length === 0 ? <p className="mt-6 text-slate">No messages yet. Anything sent through the website forms will appear here.</p> : (
            <ul className="mt-4 divide-y divide-rule">
              {recent.map((m) => (
                <li key={m.id}>
                  <Link href={`/admin/messages/${m.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 py-3.5 hover:bg-paper/60">
                    <Badge tone={statusTone(m.status)}>{m.status.replace('_', ' ')}</Badge>
                    <span className="font-medium">{m.name || m.email}</span>
                    <span className="text-sm text-slate">{MESSAGE_KINDS[m.kind]}</span>
                    <span className="ml-auto text-xs text-slate">{formatDateTime(m.createdAt)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className={`${card} p-6`} aria-labelledby="content">
          <h2 id="content" className="text-lg tracking-[-0.02em]">Website content</h2>
          <ul className="mt-4 grid gap-1">
            {content.map((i) => (
              <li key={i.k}><Link href={i.href} className="flex items-center gap-3 rounded-sm px-2 py-2.5 hover:bg-paper"><i.icon size={16} className="text-emerald" /><span className="flex-1 text-sm">{i.k}</span><span className="num text-sm">{i.v}</span></Link></li>
            ))}
          </ul>
          <Link href="/admin/posts/new" className="mt-5 inline-flex min-h-11 items-center rounded-sm bg-ink px-5 text-sm text-white">Write a new post</Link>
        </section>
      </div>
    </>
  );
}
