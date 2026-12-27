'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, X, Menu } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { ButtonLink } from '../ui/Button';
import { NAV } from '@/lib/content/site';

/** Floating white navigation bar with rounded corners, as in the reference. */
export function Header({ announcement, email, phone }: { announcement?: string; email: string; phone: string }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const navRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  useEffect(() => { setMenu(false); setOpenKey(null); }, [pathname]);
  useEffect(() => { document.body.style.overflow = menu ? 'hidden' : ''; }, [menu]);
  useEffect(() => {
    if (!openKey && !menu) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpenKey(null); setMenu(false); } };
    const onClick = (e: MouseEvent) => !navRef.current?.contains(e.target as Node) && setOpenKey(null);
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick); };
  }, [openKey, menu]);

  const active = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href.split('#')[0]));
  const item = (on: boolean) => `rounded-[8px] px-3.5 py-2 transition-colors ${on ? 'bg-paper text-ink' : 'text-ink hover:bg-paper'}`;

  return (
    <>
      {announcement && <p className="relative z-[101] bg-brand px-4 py-2 text-center text-[0.9rem] font-medium text-ink">{announcement}</p>}
      <header className={`fixed inset-x-0 z-[100] px-3 transition-[top] duration-300 sm:px-5 ${announcement && !scrolled ? 'top-12' : 'top-3 sm:top-4'}`}>
        <div className={`container-x !px-0`}>
          <div className={`flex h-[64px] items-center justify-between gap-4 rounded-[12px] bg-white pl-4 pr-2 ring-1 ring-rule transition-shadow duration-300 sm:pr-4 ${scrolled || menu ? 'shadow-[0_10px_30px_-18px_rgb(26_26_23/0.35)]' : ''}`}>
            <Link href="/" className="py-2" aria-label="YARN, home"><Logo /></Link>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul ref={navRef} className="flex items-center gap-0.5 text-[0.95rem] font-medium">
                {NAV.map((n) =>
                  n.children ? (
                    <li key={n.label} className="relative">
                      <button type="button" className={`flex items-center gap-1.5 ${item(n.children.some((c) => active(c.href)))}`} aria-expanded={openKey === n.label} aria-controls={`menu-${n.label}`} onClick={() => setOpenKey((k) => (k === n.label ? null : n.label))}>
                        {n.label}
                        <ChevronDown size={15} className={`transition-transform duration-200 ${openKey === n.label ? 'rotate-180' : ''}`} aria-hidden="true" />
                      </button>
                      <div id={`menu-${n.label}`} hidden={openKey !== n.label} className="absolute left-0 top-full z-20 w-80 pt-3">
                        <ul className="grid gap-0.5 rounded-[12px] bg-white p-2 shadow-pop ring-1 ring-rule">
                          {n.children.map((c) => (
                            <li key={c.href}>
                              <Link href={c.href} className="block rounded-[8px] px-3.5 py-3 hover:bg-paper">
                                <span className="block font-semibold text-ink">{c.label}</span>
                                <span className="mt-0.5 block text-[0.88rem] font-normal text-slate">{c.note}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ) : (
                    <li key={n.href}><Link href={n.href} aria-current={active(n.href) ? 'page' : undefined} className={`block ${item(active(n.href))}`}>{n.label}</Link></li>
                  ),
                )}
                <li><Link href="/contact" aria-current={active('/contact') ? 'page' : undefined} className={`block ${item(active('/contact'))}`}>Contact</Link></li>
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <Link href="/get-involved" className="arrow-link hidden text-[0.95rem] sm:inline-flex">Get involved <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" /></Link>
              <button type="button" className="grid h-11 w-11 place-items-center rounded-[8px] bg-paper text-ink lg:hidden" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu((m) => !m)}>
                {menu ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          <div id="mobile-menu" hidden={!menu} className="mt-2 max-h-[calc(100svh-7rem)] overflow-y-auto rounded-[12px] bg-white p-5 text-ink shadow-pop ring-1 ring-rule lg:hidden">
            <nav aria-label="Mobile">
              <ul className="divide-y divide-rule">
                {[{ label: 'Home', href: '/' }, ...NAV, { label: 'Contact', href: '/contact' }].map((n) => (
                  <li key={n.label} className="py-1">
                    <Link href={n.href} className={`block py-3 font-display text-[1.35rem] font-semibold ${active(n.href) ? 'text-brand-deep' : ''}`} aria-current={active(n.href) ? 'page' : undefined}>{n.label}</Link>
                    {'children' in n && n.children && (
                      <ul className="grid grid-cols-2 gap-2 pb-3">
                        {n.children.map((c) => <li key={c.href}><Link href={c.href} className="block rounded-[8px] bg-paper px-3 py-2.5 text-[0.95rem]">{c.label}</Link></li>)}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
              <ButtonLink href="/get-involved" variant="signal" className="mt-5 w-full">Get involved</ButtonLink>
              <p className="mt-5 text-sm text-slate"><a href={`mailto:${email}`}>{email}</a><br /><span className="num">{phone}</span></p>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
