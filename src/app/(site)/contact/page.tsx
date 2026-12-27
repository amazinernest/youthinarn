import type { Metadata } from 'next';
import { Mail, MapPin, Phone } from 'lucide-react';
import { PageHero } from '@/components/site/PageHero';
import { MessageForm } from '@/components/forms/MessageForm';
import { Social } from '@/components/site/Social';
import { getSettings } from '@/lib/queries';
import { telHref } from '@/lib/content/site';

export const revalidate = 300;
export const metadata: Metadata = { title: 'Contact Us', description: 'Connect with Our Farming Experts. 1 Christopher Ola Avenue, Opp. Henry Tee Bus Stop, Ring Road, Ibadan, Oyo State, Nigeria.', alternates: { canonical: '/contact' } };

export default async function Contact() {
  const s = await getSettings();
  const map = `https://www.google.com/maps?q=${encodeURIComponent(s.address)}&output=embed`;
  return (
    <>
      <PageHero crumbs={[{ name: 'Contact Us', path: '/contact' }]} title="Contact Us" intro="Connect with Our Farming Experts" />
      <section className="section-y-sm bg-white" data-header-theme="light">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="grid content-start gap-4">
            <div className="on-dark grid gap-6 rounded-[16px] bg-night p-8">
              <div className="flex gap-4"><MapPin className="mt-1 shrink-0 text-brand" size={20} aria-hidden="true" /><div><p className="text-[0.9rem] font-semibold text-brand">Address</p><p className="mt-1 text-paper">{s.address}</p></div></div>
              <div className="flex gap-4"><Phone className="mt-1 shrink-0 text-brand" size={20} aria-hidden="true" /><div><p className="text-[0.9rem] font-semibold text-brand">Phone</p><p className="mt-1 grid text-paper"><a href={telHref(s.phone)} className="link-u w-fit">{s.phone}</a>{s.phone2 && <a href={telHref(s.phone2)} className="link-u w-fit">{s.phone2}</a>}</p></div></div>
              <div className="flex gap-4"><Mail className="mt-1 shrink-0 text-brand" size={20} aria-hidden="true" /><div><p className="text-[0.9rem] font-semibold text-brand">Email</p><p className="mt-1 grid text-paper"><a href={`mailto:${s.email}`} className="link-u w-fit">{s.email}</a>{s.email2 && <a href={`mailto:${s.email2}`} className="link-u w-fit">{s.email2}</a>}</p></div></div>
              <Social s={s} />
            </div>
            <div className="overflow-hidden rounded-[16px] ring-1 ring-rule">
              <iframe title="Map showing the YARN office in Ibadan" src={map} className="h-72 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
          <MessageForm title="Your Questions, Our Answers" email={s.email} />
        </div>
      </section>
    </>
  );
}
