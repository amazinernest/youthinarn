import Image from 'next/image';
import Link from 'next/link';
import { JsonLd, breadcrumbLd } from './JsonLd';
import { Reveal } from '../motion/Reveal';

type Props = {
  kicker?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  crumbs: { name: string; path: string }[];
  image?: string;
  imageAlt?: string;
  children?: React.ReactNode;
};

/** Interior page header: large title on stone, then a wide photograph with rounded corners. */
export function PageHero({ kicker, title, intro, crumbs, image, imageAlt = '', children }: Props) {
  const all = [{ name: 'Home', path: '/' }, ...crumbs];
  return (
    <section className="bg-paper pt-32 md:pt-40" data-header-theme="light">
      <div className="container-x">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-[0.9rem] text-slate">
            {all.map((c, i) => (
              <li key={c.path} className="flex items-center gap-2">
                {i < all.length - 1 ? <Link href={c.path} className="hover:text-ink">{c.name}</Link> : <span aria-current="page" className="text-ink">{c.name}</span>}
                {i < all.length - 1 && <span aria-hidden="true" className="text-mist">/</span>}
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
          <Reveal>
            {kicker && <p className="kicker">{kicker}</p>}
            <h1 className={`${kicker ? 'mt-4' : ''} max-w-4xl text-h1`}>{title}</h1>
          </Reveal>
          {(intro || children) && (
            <Reveal delay={150} className="lg:pb-2">
              {intro && <div className="max-w-xl text-lead">{intro}</div>}
              {children}
            </Reveal>
          )}
        </div>
        {image && (
          <Reveal delay={250} className="relative mt-12 aspect-[16/9] overflow-hidden rounded-[28px] bg-paper-2 md:mt-16 md:aspect-[21/8]">
            <Image src={image} alt={imageAlt} fill priority sizes="(min-width:1440px) 1300px, 100vw" className="kenburns object-cover" />
          </Reveal>
        )}
      </div>
      <JsonLd data={breadcrumbLd(all)} />
    </section>
  );
}
