import Link from 'next/link';
import { Logo } from '../ui/Logo';
import { ButtonLink } from '../ui/Button';
import { Social } from './Social';
import { NewsletterForm } from '../forms/NewsletterForm';
import { telHref, type Settings } from '@/lib/content/site';

const cols = [
  { title: 'Navigation', links: [['Home', '/'], ['About', '/about'], ['What we do', '/what-we-do'], ['Projects', '/projects'], ['Our team', '/team'], ['Contact', '/contact']] },
  { title: 'Resources', links: [['Blog and news', '/blog'], ['Publications', '/publications'], ['Gallery', '/gallery'], ['Members and partners', '/partners'], ['Privacy', '/privacy']] },
];

export function Footer({ s }: { s: Settings }) {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark bg-ink" data-header-theme="dark">
      <div className="container-x grid gap-12 border-b border-white/10 py-16 lg:grid-cols-[1.4fr_0.7fr_0.8fr_1.2fr] lg:gap-10">
        <div className="max-w-sm">
          <Logo tone="light" />
          <h2 className="mt-8 text-[1.35rem] font-semibold">Subscribe to our newsletter</h2>
          <p className="mt-2 text-[0.95rem] text-white/60">News from the field, new publications and ways to take part, about once a month.</p>
          <NewsletterForm />
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <p className="font-semibold text-white">{c.title}</p>
            <ul className="mt-5 grid gap-3 text-[0.98rem]">
              {c.links.map(([l, h]) => <li key={h}><Link href={h} className="text-white/65 transition-colors hover:text-brand">{l}</Link></li>)}
            </ul>
          </nav>
        ))}
        <div className="rounded-[var(--radius-lg)] bg-white/[0.05] p-6 ring-1 ring-white/10">
          <p className="text-[1.15rem] font-semibold text-white">Support YARN</p>
          <p className="mt-2 text-[0.95rem] text-white/60">Choose how you would like to help and our team will follow up.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {[['Volunteer', 'VOLUNTEER'], ['Join the network', 'PARTNER'], ['Donate', 'DONATE']].map(([l, k], i) => (
              <Link key={k} href={`/get-involved?type=${k}#form`} className={`rounded-full px-4 py-2 text-[0.9rem] font-semibold ${i === 2 ? 'bg-brand text-ink' : 'bg-white/10 text-white hover:bg-white/20'}`}>{l}</Link>
            ))}
          </div>
          <ButtonLink href="/get-involved" variant="signal" className="mt-6 w-full justify-between">Get involved</ButtonLink>
        </div>
      </div>
      <div className="container-x grid gap-6 py-8 text-[0.95rem] md:grid-cols-[1fr_auto] md:items-center">
        <address className="grid gap-1 not-italic text-white/65 md:flex md:flex-wrap md:gap-x-8">
          <span>{s.address}</span>
          <a href={telHref(s.phone)} className="num hover:text-white">{s.phone}</a>
          <a href={`mailto:${s.email}`} className="hover:text-white">{s.email}</a>
        </address>
        <Social s={s} />
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-[0.88rem] text-white/50 md:flex-row md:justify-between">
          <p>© {year} Youth in Agroecology and Restoration Network (YARN). All rights reserved.</p>
          <p>Designed and developed by <a href="https://www.e65web.com.ng/" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-brand">E65Web</a></p>
        </div>
      </div>
    </footer>
  );
}
