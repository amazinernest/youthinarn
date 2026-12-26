import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';

type Variant = 'ink' | 'signal' | 'light' | 'ghost-dark';
type Common = { variant?: Variant; size?: 'md' | 'sm'; icon?: ReactNode; children: ReactNode; className?: string };

const cls = (v: Variant, s: 'md' | 'sm', extra = '') => `btn btn-${v} ${s === 'sm' ? 'btn-sm' : ''} ${extra}`;

export function ButtonLink({ href, variant = 'ink', size = 'md', icon, children, className, ...rest }: Common & Omit<ComponentProps<typeof Link>, 'children'>) {
  const external = typeof href === 'string' && /^(https?:|mailto:|tel:)/.test(href);
  const inner = <>{children}{icon}</>;
  if (external) {
    return <a href={href as string} className={cls(variant, size, className)} {...(rest as ComponentProps<'a'>)} {...(String(href).startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{inner}</a>;
  }
  return <Link href={href} className={cls(variant, size, className)} {...rest}>{inner}</Link>;
}

export function Button({ variant = 'ink', size = 'md', icon, children, className, type = 'button', ...rest }: Common & Omit<ComponentProps<'button'>, 'children'>) {
  return <button type={type} className={cls(variant, size, className)} {...rest}>{children}{icon}</button>;
}
