import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-paper px-6 pt-[var(--header-h)] text-center" data-header-theme="light">
      <div>
        <p className="num text-sm text-emerald">404</p>
        <h1 className="mt-4 text-h2">This page has not sprouted.</h1>
        <p className="mx-auto mt-4 max-w-md text-slate">The page you are looking for has moved or no longer exists.</p>
        <div className="mt-8 flex justify-center gap-3"><ButtonLink href="/">Go home</ButtonLink><ButtonLink href="/contact" variant="light">Contact us</ButtonLink></div>
      </div>
    </section>
  );
}
