'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { ButtonLink } from '../ui/Button';
import { NAV } from '@/lib/content/site';
import { useMotion } from '../motion/MotionProvider';

export function Header({ announcement, email, phone }: { announcement?: string; email: string; phone: string }) {
  const pathname = usePathname();
  const [dark, setDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menu, setMenu] = useState(false);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const navRef = useRef<HTMLUListElement>(null);
  const { lenis } = useMotion();

  useEffect(() => {
    let lastY = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - lastY) > 6) { setHidden(y > lastY && y > 420); lastY = y; }
      const probe = 38;
      let theme = 'light';
      document.querySelectorAll<HTMLElement>('[data-header-theme]').forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) theme = s.dataset.headerTheme!;
      });
      setDark(theme === 'dark');
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [pathname]);

  useEffect(() => { setMenu(false); setOpenKey(null); }, [pathname]);
  useEffect(() => {
    if (menu) { lenis?.stop(); document.body.style.overflow = 'hidden'; } else { lenis?.start(); document.body.style.overflow = ''; }
  }, [menu, lenis]);
  useEffect(() => {
    if (!openKey) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenKey(null);
    const onClick = (e: MouseEvent) => !navRef.current?.contains(e.target as Node) && setOpenKey(null);
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick); };
  }, [openKey]);

  const active = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href.split('#')[0]));
  const onDark = dark && !menu;
  const pill = (on: boolean) => (on ? (onDark ? 'bg-white/12' : 'bg-paper-2') : onDark ? 'hover:bg-white/10' : 'hover:bg-paper');

  return (
    <>
      {announcement && (
        <div className="relative z-[101] bg-signal text-ink">
          <p className="container-x py-2 text-center text-[0.8125rem] font-medium">{announcement}</p>
        </div>
      )}
      <header className={`fixed inset-x-0 z-[100] transition-transform duration-500 ease-[var(--ease-out-expo)] ${announcement && !scrolled ? 'top-9' : 'top-0'} ${hidden && !menu && !openKey ? '-translate-y-[150%]' : ''}`}>
        <div className={`absolute inset-0 -z-10 transition-opacity duration-500 ${scrolled && !menu ? 'opacity-100' : 'opacity-0'} ${onDark ? 'bg-ink/75' : 'bg-paper/85'} backdrop-blur-xl`} aria-hidden="true" />
        <div className={`container-x flex h-[var(--header-h)] items-center justify-between gap-6 transition-colors duration-500 ${onDark || menu ? 'text-white' : 'text-ink'}`}>
          <Link href="/" className="relative z-10 py-2" aria-label="YARN, home">
            <Logo tone={onDark || menu ? 'light' : 'dark'} />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul ref={navRef} className={`flex items-center gap-1 rounded-sm p-1 text-[0.9rem] transition-colors duration-500 ${onDark ? 'bg-white/[0.07] ring-1 ring-white/10' : 'bg-card ring-1 ring-rule'} backdrop-blur-md`}>
              {NAV.map((item) =>
                item.children ? (
                  <li key={item.label} className="relative" onMouseEnter={() => setOpenKey(item.label)} onMouseLeave={() => setOpenKey(null)}>
                    <button type="button" className={`flex items-center gap-1.5 rounded-[3px] px-3.5 py-2 transition-colors ${pill(item.children.some((c) => active(c.href)))}`} aria-expanded={openKey === item.label} aria-controls={`menu-${item.label}`} onClick={() => setOpenKey((k) => (k === item.label ? null : item.label))}>
                      {item.label}
                      <ChevronDown size={14} className={`transition-transform duration-300 ${openKey === item.label ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </button>
                    <div id={`menu-${item.label}`} className={`absolute left-1/2 top-full w-[24rem] -translate-x-1/2 pt-3 transition-all duration-300 ease-[var(--ease-out-expo)] ${openKey === item.label ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0'}`} {...(openKey !== item.label ? { inert: true } : {})}>
                      <div className="grid gap-1 rounded-md bg-card p-2 text-ink shadow-pop ring-1 ring-rule">
                        {item.children.map((c) => (
                          <Link key={c.href} href={c.href} className="group rounded-sm p-3.5 transition-colors hover:bg-paper">
                            <span className="flex items-center justify-between gap-2 font-medium tracking-[-0.02em]">{c.label}<ArrowUpRight size={15} className="opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" /></span>
                            <span className="mt-0.5 block text-[0.8125rem] text-slate">{c.note}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link href={item.href} aria-current={active(item.href) ? 'page' : undefined} className={`block rounded-[3px] px-3.5 py-2 transition-colors ${pill(active(item.href))}`}>{item.label}</Link>
                  </li>
                ),
              )}
              <li><Link href="/contact" aria-current={active('/contact') ? 'page' : undefined} className={`block rounded-[3px] px-3.5 py-2 transition-colors ${pill(active('/contact'))}`}>Contact</Link></li>
            </ul>
          </nav>

          <div className="relative z-10 flex items-center gap-3">
            <div className="hidden sm:block">
              <ButtonLink href="/get-involved" variant="signal" size="sm">Get involved</ButtonLink>
            </div>
            <button type="button" className={`grid h-11 w-11 place-items-center rounded-sm lg:hidden ${onDark || menu ? 'bg-white/10' : 'bg-ink text-white'}`} aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-menu" onClick={() => setMenu((m) => !m)}>
              <span className="relative block h-3 w-5" aria-hidden="true">
                <span className={`absolute left-0 h-[1.5px] w-5 bg-current transition-all duration-500 ${menu ? 'top-1.5 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 h-[1.5px] w-5 bg-current transition-all duration-500 ${menu ? 'top-1.5 -rotate-45' : 'top-3'}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`fixed inset-0 z-[90] overflow-y-auto bg-ink text-white transition-[clip-path,visibility] duration-700 ease-[var(--ease-in-out-quart)] lg:hidden ${menu ? 'visible [clip-path:inset(0_0_0%_0)]' : 'invisible [clip-path:inset(0_0_100%_0)]'}`} data-lenis-prevent {...(!menu ? { inert: true } : {})}>
        <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pb-10 pt-[calc(var(--header-h)+1.5rem)]">
          <ul className="border-t border-white/10">
            {[{ label: 'Home', href: '/' }, ...NAV, { label: 'Contact', href: '/contact' }].map((item, i) => (
              <li key={item.label} className={`border-b border-white/10 transition-all duration-700 ease-[var(--ease-out-expo)] ${menu ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`} style={{ transitionDelay: menu ? `${250 + i * 50}ms` : '0ms' }}>
                <Link href={item.href} className="flex items-baseline justify-between py-4 text-[clamp(1.8rem,8vw,2.6rem)] leading-none tracking-[-0.04em]" aria-current={active(item.href) ? 'page' : undefined}>
                  {item.label}
                  <span className="num text-xs text-mist">{String(i + 1).padStart(2, '0')}</span>
                </Link>
                {'children' in item && item.children && (
                  <ul className="grid grid-cols-2 gap-2 pb-4">
                    {item.children.map((c) => (
                      <li key={c.href}><Link href={c.href} className="block rounded-sm bg-white/[0.06] px-3 py-3 text-sm leading-tight">{c.label}</Link></li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className={`mt-auto pt-10 transition-opacity delay-500 duration-500 ${menu ? 'opacity-100' : 'opacity-0'}`}>
            <ButtonLink href="/get-involved" variant="signal" className="w-full justify-start">Get involved</ButtonLink>
            <div className="mt-8 grid gap-1 text-sm text-mist">
              <a href={`mailto:${email}`} className="text-white">{email}</a>
              <span className="num">{phone}</span>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
