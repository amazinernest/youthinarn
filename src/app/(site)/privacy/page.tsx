import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import { getSettings } from '@/lib/queries';

export const metadata: Metadata = { title: 'Privacy notice', alternates: { canonical: '/privacy' } };

export default async function Privacy() {
  const s = await getSettings();
  return (
    <>
      <PageHero tag="Privacy" crumbs={[{ name: 'Privacy', path: '/privacy' }]} title="Privacy notice" intro="How we handle the details you share with us through this website." />
      <section className="section-y-sm bg-paper pt-0" data-header-theme="light">
        <div className="container-narrow grid gap-5 text-[1.0625rem] leading-relaxed text-slate">
          <p>When you send a message, sign up to volunteer, offer a partnership or join our newsletter, we keep the details you give us (such as your name, email, phone and message) so that we can reply and keep in touch about our work.</p>
          <p>We do not sell or rent your details. Only YARN staff who handle messages can see them. Our website is hosted with trusted providers who store data securely on our behalf.</p>
          <p>We keep messages only as long as we need them. You can ask us at any time to see, correct or delete the details we hold about you, or to stop sending you our newsletter.</p>
          <p>This website does not use advertising or tracking cookies. A small cookie is used only when our staff sign in to manage the site.</p>
          <p>For any privacy question, write to <a href={`mailto:${s.email}`} className="text-ink underline underline-offset-2">{s.email}</a>.</p>
        </div>
      </section>
    </>
  );
}
