'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, X, Menu } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { ButtonLink } from '../ui/Button';
import { NAV } from '@/lib/content/site';

export function Header({ announcement, email, phone }: { announcement?: string; email: string; phone: string }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const navRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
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
  const item = (on: boolean) => `rounded-full px-4 py-2 transition-colors ${on ? 'bg-indigo-soft text-navy' : 'hover:bg-ink/5'}`;

  return (
    <>
      {announcement && <p className="relative z-[101] bg-navy px-4 py-2 text-center text-[0.9rem] font-medium text-white">{announcement}</p>}
      <header className={`sticky top-0 z-[100] transition-[background-color,box-shadow] duration-300 ${scrolled || menu ? 'bg-paper/90 shadow-[0_1px_0_rgb(20_26_51/0.1)] backdrop-blur-lg' : 'bg-paper'}`}>
        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" className="relative z-10 py-2" aria-label="YARN, home"><Logo /></Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul ref={navRef} className="flex items-center gap-1 text-[0.98rem] font-medium">
              {NAV.map((n) =>
                n.children ? (
                  <li key={n.label} className="relative">
                    <button type="button" className={`flex items-center gap-1.5 ${item(n.children.some((c) => active(c.href)))}`} aria-expanded={openKey === n.label} aria-controls={`menu-${n.label}`} onClick={() => setOpenKey((k) => (k === n.label ? null : n.label))}>
                      {n.label}
                      <ChevronDown size={15} className={`transition-transform duration-200 ${openKey === n.label ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </button>
                    <div id={`menu-${n.label}`} hidden={openKey !== n.label} className="absolute left-0 top-full z-20 w-80 pt-3">
                      <ul className="grid gap-0.5 rounded-[var(--radius-md)] bg-card p-2 shadow-pop ring-1 ring-rule">
                        {n.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className="block rounded-[var(--radius-sm)] px-3.5 py-3 hover:bg-paper">
                              <span className="block font-semibold">{c.label}</span>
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
            <ButtonLink href="/get-involved" variant="signal" size="sm" className="hidden sm:inline-flex">Get involved</ButtonLink>
            <button type="button" className="grid h-11 w-11 place-items-center rounded-full bg-navy text-white lg:hidden" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu((m) => !m)}>
              {menu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div id="mobile-menu" hidden={!menu} className="fixed inset-x-0 bottom-0 top-[var(--header-h)] overflow-y-auto bg-paper lg:hidden">
          <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pb-10 pt-4">
            <ul className="divide-y divide-rule border-y border-rule">
              {[{ label: 'Home', href: '/' }, ...NAV, { label: 'Contact', href: '/contact' }].map((n) => (
                <li key={n.label} className="py-1">
                  <Link href={n.href} className="block py-3 text-[1.6rem] font-semibold tracking-[-0.02em]" aria-current={active(n.href) ? 'page' : undefined}>{n.label}</Link>
                  {'children' in n && n.children && (
                    <ul className="grid grid-cols-2 gap-2 pb-3">
                      {n.children.map((c) => <li key={c.href}><Link href={c.href} className="block rounded-[var(--radius-sm)] bg-card px-3 py-2.5 text-[0.95rem] ring-1 ring-rule">{c.label}</Link></li>)}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-auto grid gap-4 pt-8">
              <ButtonLink href="/get-involved" variant="signal">Get involved</ButtonLink>
              <p className="text-sm text-slate"><a href={`mailto:${email}`} className="link-u">{email}</a><br /><span className="num">{phone}</span></p>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
