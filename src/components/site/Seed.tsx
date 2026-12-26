/** Small seed glyph used as a list marker and separator. */
export function Seed({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" className={className}>
      <path d="M8 1.5c3.4 2.6 4.8 5.3 4.2 8.1C11.6 12.4 9.9 14 8 14.5 6.1 14 4.4 12.4 3.8 9.6 3.2 6.8 4.6 4.1 8 1.5Z" fill="currentColor" />
      <path d="M8 4.5v8" stroke="#fff" strokeOpacity=".55" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}
