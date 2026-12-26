import { Suspense } from 'react';
import { NavProgress } from '@/components/motion/NavProgress';
import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Footer';
import { JsonLd, organizationLd } from '@/components/site/JsonLd';
import { getSettings } from '@/lib/queries';

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  return (
    <>
      <Suspense fallback={null}><NavProgress /></Suspense>
      <Header announcement={s.announcement || undefined} email={s.email} phone={s.phone} />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <Footer s={s} />
      <JsonLd data={organizationLd(s)} />
    </>
  );
}
