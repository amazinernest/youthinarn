import Image from 'next/image';
import Link from 'next/link';
import { JsonLd, breadcrumbLd } from './JsonLd';

type Props = {
  kicker?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  crumbs: { name: string; path: string }[];
  image?: string;
  imageAlt?: string;
  children?: React.ReactNode;
};

/** Interior page header: breadcrumb, title and intro on the left, an arched photo on the right when given. */
export function PageHero({ kicker, title, intro, crumbs, image, imageAlt = '', children }: Props) {
  const all = [{ name: 'Home', path: '/' }, ...crumbs];
  return (
    <section className="relative overflow-hidden bg-paper" data-header-theme="light">
      <div className={`container-x grid gap-10 pt-8 md:pt-14 ${image ? 'pb-12 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16' : 'pb-10 md:pb-14'}`}>
        <div className="max-w-3xl">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-[0.9rem] text-slate">
              {all.map((c, i) => (
                <li key={c.path} className="flex items-center gap-2">
                  {i < all.length - 1 ? <Link href={c.path} className="link-u">{c.name}</Link> : <span aria-current="page" className="text-ink">{c.name}</span>}
                  {i < all.length - 1 && <span aria-hidden="true" className="text-mist">/</span>}
                </li>
              ))}
            </ol>
          </nav>
          {kicker && <p className="kicker mt-10">{kicker}</p>}
          <h1 className={`${kicker ? 'mt-3' : 'mt-10'} text-h1`}>{title}</h1>
          {intro && <div className="mt-6 max-w-2xl text-lead text-slate">{intro}</div>}
          {children}
        </div>
        {image && (
          <div className="arch relative mx-auto aspect-[4/5] w-full max-w-sm lg:mx-0 lg:ml-auto">
            <Image src={image} alt={imageAlt} fill priority sizes="(min-width:1024px) 24rem, 80vw" className="object-cover" />
          </div>
        )}
      </div>
      <div className="adire h-4 w-full" aria-hidden="true" />
      <JsonLd data={breadcrumbLd(all)} />
    </section>
  );
}
