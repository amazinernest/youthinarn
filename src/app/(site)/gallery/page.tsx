import type { Metadata } from 'next';
import { PageHero } from '@/components/site/PageHero';
import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import { getGallery } from '@/lib/queries';
import { mediaUrl } from '@/lib/media';

export const revalidate = 300;
export const metadata: Metadata = { title: 'Gallery', description: 'Gallery', alternates: { canonical: '/gallery' } };

export default async function Gallery() {
  const items = await getGallery();
  return (
    <>
      <PageHero crumbs={[{ name: 'Gallery', path: '/gallery' }]} title="Gallery" />
      <section className="section-y-sm bg-white" data-header-theme="light">
        <div className="container-x">
          {items.length === 0 ? <p>No photos yet.</p> : <GalleryGrid items={items.map((g) => ({ src: mediaUrl(g.image), caption: g.caption ?? '' }))} />}
        </div>
      </section>
    </>
  );
}
