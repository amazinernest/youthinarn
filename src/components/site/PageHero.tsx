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

/** Interior page header: a dark photographic banner under the floating navigation. */
export function PageHero({ kicker, title, intro, crumbs, image = '/images/photos/about.jpg', children }: Props) {
  const all = [{ name: 'Home', path: '/' }, ...crumbs];
  return (
    <section className="on-dark relative overflow-hidden bg-ink" data-header-theme="dark">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-ink/70" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/50" aria-hidden="true" />
      <div className="container-x relative pb-16 pt-44 md:pb-20 md:pt-52">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-[0.92rem] text-white/70">
            {all.map((c, i) => (
              <li key={c.path} className="flex items-center gap-2">
                {i < all.length - 1 ? <Link href={c.path} className="hover:text-white">{c.name}</Link> : <span aria-current="page" className="text-brand">{c.name}</span>}
                {i < all.length - 1 && <span aria-hidden="true">/</span>}
              </li>
            ))}
          </ol>
        </nav>
        {kicker && <p className="kicker kicker-dark mt-8">{kicker}</p>}
        <h1 className="mt-5 max-w-3xl text-h1 text-white">{title}</h1>
        {intro && <div className="mt-5 max-w-2xl text-lead text-white/75">{intro}</div>}
        {children}
      </div>
      <JsonLd data={breadcrumbLd(all)} />
    </section>
  );
}
