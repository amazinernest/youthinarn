import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="on-dark grid min-h-[80vh] place-items-center bg-ink px-6 pt-28 text-center" data-header-theme="dark">
      <div>
        <p className="font-semibold text-leaf">Page not found</p>
        <h1 className="mt-4 text-h2">This page has not sprouted</h1>
        <p className="mx-auto mt-4 max-w-md text-slate">The page you are looking for has moved or no longer exists.</p>
        <div className="mt-8 flex justify-center gap-3"><ButtonLink href="/">Go home</ButtonLink><ButtonLink href="/contact" variant="light">Contact us</ButtonLink></div>
      </div>
    </section>
  );
}
