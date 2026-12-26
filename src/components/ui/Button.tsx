import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

type Variant = 'ink' | 'signal' | 'light' | 'white' | 'ghost-dark';
type Common = { variant?: Variant; size?: 'md' | 'sm'; icon?: ReactNode; arrow?: boolean; children: ReactNode; className?: string };

const cls = (v: Variant, s: 'md' | 'sm', extra = '') => `btn btn-${v} ${s === 'sm' ? 'btn-sm' : ''} ${extra}`;
const Arrow = () => <span className="btn-arrow" aria-hidden="true"><ArrowUpRight size={15} strokeWidth={2.2} /></span>;

export function ButtonLink({ href, variant = 'ink', size = 'md', icon, arrow = true, children, className, ...rest }: Common & Omit<ComponentProps<typeof Link>, 'children'>) {
  const external = typeof href === 'string' && /^(https?:|mailto:|tel:)/.test(href);
  const inner = <>{children}{icon}{arrow && !icon && <Arrow />}</>;
  if (external) return <a href={href as string} className={cls(variant, size, className)} {...(rest as ComponentProps<'a'>)} {...(String(href).startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a>;
  return <Link href={href} className={cls(variant, size, className)} {...rest}>{inner}</Link>;
}

export function Button({ variant = 'ink', size = 'md', icon, arrow = false, children, className, type = 'button', ...rest }: Common & Omit<ComponentProps<'button'>, 'children'>) {
  return <button type={type} className={cls(variant, size, className)} {...rest}>{children}{icon}{arrow && <Arrow />}</button>;
}
