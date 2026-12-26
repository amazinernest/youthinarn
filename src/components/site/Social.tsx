import type { Settings } from '@/lib/content/site';

const ICONS: Record<string, React.ReactNode> = {
  instagram: <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-3.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />,
  linkedin: <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.84-2.06 3.78-2.06 4.04 0 4.79 2.66 4.79 6.12V21h-4v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.89 1.28-1.89 2.6V21h-4V9.75Z" />,
  x: <path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3Zm-1.08 16.2h1.7L7.4 4.72H5.58l11.1 14.48Z" />,
  facebook: <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.25-1.46 1.5-1.46h1.6V4.46c-.28-.04-1.22-.12-2.32-.12-2.3 0-3.88 1.4-3.88 3.98v2.18H8v3h2.4V21h3.1Z" />,
};

export function Social({ s, className = '' }: { s: Settings; className?: string }) {
  const links = (['instagram', 'linkedin', 'x', 'facebook'] as const).filter((k) => s[k]);
  return (
    <ul className={`flex gap-2 ${className}`}>
      {links.map((k) => (
        <li key={k}>
          <a href={s[k]} target="_blank" rel="noopener noreferrer" aria-label={`YARN on ${k === 'x' ? 'X' : k[0].toUpperCase() + k.slice(1)}`} className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-white/25 transition-colors hover:bg-maize hover:text-ink hover:ring-maize">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">{ICONS[k]}</svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
