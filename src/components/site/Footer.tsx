import Link from 'next/link';
import { Logo } from '../ui/Logo';
import { ButtonLink } from '../ui/Button';
import { NewsletterForm } from '../forms/NewsletterForm';
import { telHref, type Settings } from '@/lib/content/site';

const cols = [
  { title: 'Network', links: [['About us', '/about'], ['What we do', '/what-we-do'], ['Projects', '/projects'], ['Our team', '/team'], ['Members and partners', '/partners']] },
  { title: 'Resources', links: [['Blog and news', '/blog'], ['Publications', '/publications'], ['Gallery', '/gallery'], ['Contact', '/contact'], ['Privacy', '/privacy']] },
];

export function Footer({ s }: { s: Settings }) {
  const year = new Date().getFullYear();
  const social = ([['LinkedIn', s.linkedin], ['Instagram', s.instagram], ['X', s.x], ['Facebook', s.facebook]] as const).filter(([, h]) => h);
  return (
    <footer className="on-dark overflow-hidden bg-night" data-header-theme="dark">
      <div className="container-x grid gap-12 pb-14 pt-20 lg:grid-cols-[1.3fr_0.55fr_0.55fr_1.1fr] lg:gap-10">
        <div className="max-w-sm">
          <Logo tone="light" />
          <p className="mt-6 text-[0.98rem] leading-relaxed text-paper/70">A network of young farmers, researchers and organisers working for agroecology, food sovereignty and the restoration of the land, from Ibadan to the wider Global South.</p>
          <ButtonLink href="/get-involved" variant="signal" size="sm" className="mt-7">Get involved</ButtonLink>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <p className="text-[0.85rem] font-semibold tracking-[0.04em] text-paper">{c.title}</p>
            <ul className="mt-5 grid gap-2.5 text-[0.95rem]">
              {c.links.map(([l, h]) => <li key={h}><Link href={h} className="text-paper/60 transition-colors hover:text-paper">{l}</Link></li>)}
            </ul>
          </nav>
        ))}
        <div>
          <p className="text-[0.85rem] font-semibold tracking-[0.04em] text-paper">News from the field, once a month</p>
          <NewsletterForm />
          <address className="mt-10 grid gap-1.5 text-[0.95rem] not-italic text-paper/60">
            <span>{s.address}</span>
            <a href={telHref(s.phone)} className="hover:text-paper">{s.phone}</a>
            <a href={`mailto:${s.email}`} className="hover:text-paper">{s.email}</a>
          </address>
        </div>
      </div>
      <div className="container-x" aria-hidden="true">
        <p className="select-none font-display text-[clamp(7rem,33vw,33rem)] font-medium leading-[0.78] tracking-[-0.06em] text-brand-deep/75">YARN</p>
      </div>
      <div className="container-x flex flex-col gap-3 py-8 text-[0.85rem] text-paper/50 md:flex-row md:items-center md:justify-between">
        <p>© {year} Youth in Agroecology and Restoration Network. Designed and developed by <a href="https://www.e65web.com.ng/" target="_blank" rel="noopener noreferrer" className="text-paper/80 hover:text-paper">E65Web</a></p>
        <ul className="flex gap-5">
          {social.map(([l, h]) => <li key={l}><a href={h} target="_blank" rel="noopener noreferrer" className="hover:text-paper">{l}</a></li>)}
        </ul>
      </div>
    </footer>
  );
}
