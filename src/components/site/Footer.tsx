import Link from 'next/link';
import { Logo } from '../ui/Logo';
import { ButtonLink } from '../ui/Button';
import { Social } from './Social';
import { NewsletterForm } from '../forms/NewsletterForm';
import { telHref, type Settings } from '@/lib/content/site';

const cols = [
  { title: 'About', links: [['Who we are', '/about'], ['What we do', '/what-we-do'], ['Theory of change', '/about#theory-of-change'], ['Our team', '/team']] },
  { title: 'Our work', links: [['Projects', '/projects'], ['Members and partners', '/partners'], ['Blog and news', '/blog'], ['Publications', '/publications'], ['Gallery', '/gallery']] },
  { title: 'Take part', links: [['Volunteer', '/get-involved?type=VOLUNTEER#form'], ['Join the network', '/get-involved?type=PARTNER#form'], ['Donate', '/get-involved?type=DONATE#form'], ['Contact us', '/contact']] },
];

export function Footer({ s }: { s: Settings }) {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark bg-ink" data-header-theme="dark">
      <div className="adire">
        <div className="container-x grid gap-8 py-16 md:grid-cols-[1.3fr_1fr] md:items-center md:py-20">
          <h2 className="max-w-xl text-h2 text-white">Grow a fairer food system with us.</h2>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <ButtonLink href="/get-involved" variant="signal">Get involved</ButtonLink>
            <ButtonLink href="/contact" variant="ghost-dark">Talk to our team</ButtonLink>
          </div>
        </div>
      </div>

      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr]">
        <div className="max-w-sm">
          <Logo tone="light" />
          <p className="mt-6 text-[0.98rem] leading-relaxed text-white/70">A network of young people and youth led groups working for agroecology, food sovereignty and landscape restoration across Africa and the Global South.</p>
          <p className="mt-8 font-semibold text-white">Newsletter</p>
          <p className="mt-1 text-[0.95rem] text-white/70">News from the field and new publications, about once a month.</p>
          <NewsletterForm />
        </div>
        <div className="grid gap-10 sm:grid-cols-3">
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="font-semibold text-white">{c.title}</p>
              <ul className="mt-4 grid gap-2.5 text-[0.98rem] text-white/75">
                {c.links.map(([l, h]) => <li key={h}><Link href={h} className="hover:text-white hover:underline hover:underline-offset-4">{l}</Link></li>)}
              </ul>
            </nav>
          ))}
          <address className="not-italic text-[0.98rem] text-white/75 sm:col-span-3">
            <p className="font-semibold text-white">Visit or call</p>
            <div className="mt-4 grid gap-6 sm:grid-cols-[1.4fr_1fr_auto]">
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`} target="_blank" rel="noopener noreferrer" className="hover:text-white">{s.address}</a>
              <span className="grid gap-1"><a href={telHref(s.phone)} className="num hover:text-white">{s.phone}</a><a href={`mailto:${s.email}`} className="hover:text-white">{s.email}</a></span>
              <Social s={s} />
            </div>
          </address>
        </div>
      </div>

      <div className="border-t border-rule-dark">
        <div className="container-x flex flex-col gap-3 py-6 text-[0.88rem] text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© {year} Youth in Agroecology and Restoration Network (YARN), Ibadan, Nigeria.</p>
          <p className="flex gap-5"><Link href="/privacy" className="hover:text-white">Privacy</Link><span>Designed and developed by <a href="https://www.e65web.com.ng/" target="_blank" rel="noopener noreferrer" className="text-white/85 hover:text-white">E65Web</a></span></p>
        </div>
      </div>
    </footer>
  );
}
