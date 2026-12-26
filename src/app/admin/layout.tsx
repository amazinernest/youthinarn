import type { Metadata } from 'next';

export const metadata: Metadata = { title: { default: 'Admin', template: '%s · YARN Admin' }, robots: { index: false, follow: false } };

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[#ece8dc] text-ink">{children}</div>;
}
