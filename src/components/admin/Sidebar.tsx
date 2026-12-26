'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { LayoutDashboard, Inbox, Newspaper, Sprout, Users, Handshake, Images, BookOpen, Quote, Settings, UserCog, KeyRound, LogOut, ExternalLink, Menu, X } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { logoutAction } from '@/app/admin/actions';

export function Sidebar({ user, newCount }: { user: { name: string; email: string; role: string }; newCount: number }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const groups = [
    { label: '', items: [
      { href: '/admin', label: 'Overview', icon: LayoutDashboard },
      { href: '/admin/messages', label: 'Messages', icon: Inbox, badge: newCount },
    ] },
    { label: 'Website content', items: [
      { href: '/admin/posts', label: 'Blog and news', icon: Newspaper },
      { href: '/admin/projects', label: 'Projects', icon: Sprout },
      { href: '/admin/team', label: 'Team', icon: Users },
      { href: '/admin/partners', label: 'Members and partners', icon: Handshake },
      { href: '/admin/gallery', label: 'Gallery', icon: Images },
      { href: '/admin/publications', label: 'Publications', icon: BookOpen },
      { href: '/admin/testimonials', label: 'Testimonials', icon: Quote },
      { href: '/admin/settings', label: 'Site settings', icon: Settings },
    ] },
    { label: 'Access', items: [
      ...(user.role === 'ADMIN' ? [{ href: '/admin/users', label: 'Users', icon: UserCog }] : []),
      { href: '/admin/account', label: 'My account', icon: KeyRound },
    ] },
  ];
  const isActive = (h: string) => (h === '/admin' ? path === '/admin' : path.startsWith(h));
  return (
    <>
      <div className="sticky top-0 z-40 flex items-center justify-between bg-ink px-5 py-4 text-white lg:hidden">
        <Logo tone="light" />
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="admin-nav" aria-label={open ? 'Close navigation' : 'Open navigation'} className="grid h-10 w-10 place-items-center rounded-sm bg-white/10">
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      <aside id="admin-nav" className={`${open ? 'block' : 'hidden'} fixed inset-x-0 bottom-0 top-[72px] z-30 overflow-y-auto bg-ink p-5 text-white lg:sticky lg:top-0 lg:block lg:h-screen lg:w-64 lg:shrink-0`}>
        <div className="hidden lg:block"><Logo tone="light" /></div>
        <p className="mt-3 hidden font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-mist lg:block">Website admin</p>
        <nav aria-label="Admin" className="mt-6 grid gap-5">
          {groups.map((g) => (
            <div key={g.label || 'main'}>
              {g.label && <p className="mb-1.5 px-3 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-mist/80">{g.label}</p>}
              <ul className="grid gap-0.5">
                {g.items.map((i) => (
                  <li key={i.href}>
                    <Link href={i.href} onClick={() => setOpen(false)} aria-current={isActive(i.href) ? 'page' : undefined}
                      className={`flex items-center gap-3 rounded-sm px-3 py-2 text-sm transition-colors ${isActive(i.href) ? 'bg-white/10 text-white' : 'text-white/70 hover:bg-white/5 hover:text-white'}`}>
                      <i.icon size={16} aria-hidden="true" />
                      <span className="flex-1">{i.label}</span>
                      {'badge' in i && !!i.badge && <span className="rounded-[3px] bg-signal px-1.5 font-mono text-[0.6875rem] text-ink">{i.badge}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="mt-8 border-t border-white/10 pt-5 text-sm">
          <p className="font-medium">{user.name}</p>
          <p className="truncate text-xs text-mist">{user.email} · {user.role.toLowerCase()}</p>
          <div className="mt-4 grid gap-1">
            <Link href="/" target="_blank" className="flex items-center gap-2 rounded-sm px-3 py-2 text-white/70 hover:bg-white/5 hover:text-white"><ExternalLink size={15} aria-hidden="true" /> View website</Link>
            <form action={logoutAction}><button type="submit" className="flex w-full items-center gap-2 rounded-sm px-3 py-2 text-left text-white/70 hover:bg-white/5 hover:text-white"><LogOut size={15} aria-hidden="true" /> Sign out</button></form>
          </div>
        </div>
      </aside>
    </>
  );
}
