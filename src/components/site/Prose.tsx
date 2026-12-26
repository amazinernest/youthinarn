import { parseBody } from '@/lib/format';

/** Renders the plain text body format used by the admin (paragraphs, ## headings, > quotes). */
export function Prose({ body }: { body: string }) {
  return (
    <div className="prose-k">
      {parseBody(body).map((b, i) =>
        b.type === 'h2' ? <h2 key={i}>{b.text}</h2> : b.type === 'quote' ? <blockquote key={i}>{b.text}</blockquote> : <p key={i}>{b.text}</p>,
      )}
    </div>
  );
}
