import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { ButtonLink } from '../ui/Button';
import { Social } from './Social';
import { NewsletterForm } from '../forms/NewsletterForm';
import { telHref, type Settings } from '@/lib/content/site';

const explore = [
  { label: 'About YARN', href: '/about' },
  { label: 'What we do', href: '/what-we-do' },
  { label: 'Theory of change', href: '/about#theory-of-change' },
  { label: 'Our team', href: '/team' },
  { label: 'Projects', href: '/projects' },
  { label: 'Members and partners', href: '/partners' },
];
const resources = [
  { label: 'Blog and news', href: '/blog' },
  { label: 'Publications', href: '/publications' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Get involved', href: '/get-involved' },
  { label: 'Contact us', href: '/contact' },
];

export function Footer({ s }: { s: Settings }) {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark relative overflow-hidden bg-ink" data-header-theme="dark">
      <div className="container-x">
        <div className="grid gap-10 border-b border-rule-dark py-20 md:grid-cols-[1.4fr_1fr] md:items-end md:py-28">
          <div>
            <span className="tag tag-dark tag-dot" data-reveal>Be part of the change</span>
            <h2 className="mt-6 text-h1 text-white" data-split>
              Grow a fairer food system <span className="serif-accent text-signal">with us.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end" data-reveal>
            <ButtonLink href="/get-involved" variant="signal" magnetic>Join or support YARN</ButtonLink>
            <ButtonLink href="/contact" variant="ghost-dark">Talk to us</ButtonLink>
          </div>
        </div>

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.9fr_0.9fr_1.3fr]">
          <div className="max-w-sm">
            <Logo tone="light" />
            <p className="mt-6 text-sm leading-relaxed text-mist">A network of young people and youth led groups working for agroecology, food sovereignty and landscape restoration across Africa and the Global South.</p>
            <Social s={s} className="mt-6" />
          </div>
          <nav aria-labelledby="f-explore">
            <p id="f-explore" className="kicker !text-mist">Explore</p>
            <ul className="mt-4 grid gap-1 text-[0.95rem]">
              {explore.map((l) => <li key={l.href}><Link className="link-u inline-block py-1 text-white/90 hover:text-white" href={l.href}>{l.label}</Link></li>)}
            </ul>
          </nav>
          <nav aria-labelledby="f-res">
            <p id="f-res" className="kicker !text-mist">Resources</p>
            <ul className="mt-4 grid gap-1 text-[0.95rem]">
              {resources.map((l) => <li key={l.href}><Link className="link-u inline-block py-1 text-white/90 hover:text-white" href={l.href}>{l.label}</Link></li>)}
            </ul>
          </nav>
          <div>
            <p className="kicker !text-mist">Newsletter</p>
            <p className="mt-4 text-sm text-white/80">News from the field, new publications and ways to take part. No spam.</p>
            <NewsletterForm />
            <address className="mt-8 grid gap-2 text-[0.9rem] not-italic text-white/85">
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address)}`} target="_blank" rel="noopener noreferrer" className="group leading-relaxed">
                {s.address}
                <span className="mt-1 flex items-center gap-1 text-sm text-signal">Open in Maps <ArrowUpRight size={14} aria-hidden="true" /></span>
              </a>
              <a href={telHref(s.phone)} className="num link-u w-fit">{s.phone}</a>
              <a href={`mailto:${s.email}`} className="link-u w-fit">{s.email}</a>
            </address>
          </div>
        </div>
      </div>

      <div className="pointer-events-none select-none overflow-hidden" aria-hidden="true">
        <div className="container-x">
          <svg viewBox="0 0 1000 150" className="w-full translate-y-[18%]" role="presentation" focusable="false">
            <text x="0" y="128" fill="#fff" fillOpacity="0.06" fontSize="168" fontWeight="500" letterSpacing="-6" fontFamily="var(--font-sans)" textLength="1000" lengthAdjust="spacingAndGlyphs">Grow. Restore.</text>
          </svg>
        </div>
      </div>

      <div className="relative border-t border-rule-dark bg-ink">
        <div className="container-x flex flex-col gap-4 py-6 text-[0.8125rem] text-mist md:flex-row md:items-center md:justify-between">
          <p>© {year} YARN, Youth in Agroecology and Restoration Network. All rights reserved.</p>
          <p>Designed and developed by <a href="https://www.e65web.com.ng/" target="_blank" rel="noopener noreferrer" className="link-u text-white/90">E65Web</a></p>
        </div>
      </div>
    </footer>
  );
}
