import Link from 'next/link';
import { Logo } from '../ui/Logo';
import { NewsletterForm } from '../forms/NewsletterForm';
import { telHref, type Settings } from '@/lib/content/site';

const explore = [['Home', '/'], ['About', '/about'], ['Blog', '/blog'], ['Projects', '/projects'], ['Publications', '/publications'], ['Contact', '/contact'], ['Team', '/team'], ['Partners', '/partners']];

export function Footer({ s }: { s: Settings }) {
  const year = new Date().getFullYear();
  const social = ([['Instagram', s.instagram], ['LinkedIn', s.linkedin], ['Twitter', s.x], ['Facebook', s.facebook]] as const).filter(([, h]) => h);
  const head = 'text-[0.85rem] font-semibold tracking-[0.04em] text-paper';
  return (
    <footer className="on-dark overflow-hidden bg-night" data-header-theme="dark">
      <div className="container-x grid gap-12 pb-14 pt-20 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.9fr_0.6fr_1.1fr] lg:gap-10">
        <div className="max-w-xs">
          <Logo tone="light" full />
          <p className={`${head} mt-8`}>Office Address</p>
          <p className="mt-2 text-[0.95rem] text-paper/60">{s.address}</p>
          <p className={`${head} mt-6`}>Phone</p>
          <a href={telHref(s.phone)} className="mt-2 block text-[0.95rem] text-paper/60 hover:text-paper">{s.phone}</a>
        </div>
        <nav aria-label="Explore">
          <p className={head}>Explore</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[0.95rem]">
            {explore.map(([l, h]) => <li key={h}><Link href={h} className="text-paper/60 transition-colors hover:text-paper">{l}</Link></li>)}
          </ul>
        </nav>
        <div>
          <p className={head}>Follow Us</p>
          <ul className="mt-5 grid gap-2.5 text-[0.95rem]">
            {social.map(([l, h]) => <li key={l}><a href={h} target="_blank" rel="noopener noreferrer" className="text-paper/60 transition-colors hover:text-paper">{l}</a></li>)}
          </ul>
        </div>
        <div>
          <p className={head}>Newsletter</p>
          <p className="mt-2 text-[0.95rem] text-paper/60">Subscribe to our newsletter</p>
          <NewsletterForm />
        </div>
      </div>
      <div className="container-x" aria-hidden="true">
        <p className="select-none font-display text-[clamp(7rem,33vw,33rem)] font-medium leading-[0.78] tracking-[-0.06em] text-brand-deep/75">YARN</p>
      </div>
      <div className="container-x flex flex-col gap-3 py-8 text-[0.85rem] text-paper/50 md:flex-row md:items-center md:justify-between">
        <p>Copyright © {year} | YARN – Youth in Agroecology and Restoration Network</p>
        <p>Designed and developed by <a href="https://www.e65web.com.ng/" target="_blank" rel="noopener noreferrer" className="text-paper/80 hover:text-paper">E65Web</a></p>
      </div>
    </footer>
  );
}
