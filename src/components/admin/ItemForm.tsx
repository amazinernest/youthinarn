'use client';

import Image from 'next/image';
import { ActionForm, Notice, Submit } from './ui';
import { AField, ASelect, ATextarea } from './fields';
import type { ActionState } from '@/app/admin/actions';
import type { FieldDef } from '@/lib/collections';
import { mediaUrl } from '@/lib/media';

type Row = Record<string, string | number | boolean | null>;

const LABELS: Record<string, string> = { DRAFT: 'Draft (hidden)', PUBLISHED: 'Published' };

export function ItemForm({ action, fields, row, singular }: { action: (s: ActionState, fd: FormData) => Promise<ActionState>; fields: FieldDef[]; row: Row | null; singular: string }) {
  const media = fields.filter((f) => f.type === 'image' || f.type === 'file');
  const main = fields.filter((f) => !media.includes(f) && f.type !== 'checkbox');
  const checks = fields.filter((f) => f.type === 'checkbox');
  return (
    <ActionForm action={action} encType className="grid max-w-6xl gap-6 xl:grid-cols-[1fr_20rem]">
      {(state) => {
        const err = state?.fields ?? {};
        const val = (f: FieldDef) => {
          const v = row?.[f.name];
          if (v === null || v === undefined) return f.defaultValue as string | number | undefined;
          if (f.type === 'date' && typeof v === 'string') return v.slice(0, 10);
          return v as string | number;
        };
        return (
          <>
            <div className="grid content-start gap-5 rounded-sm bg-card p-6 ring-1 ring-rule sm:grid-cols-2">
              {main.map((f) => {
                const common = { name: f.name, label: f.label + (f.required ? ' *' : ''), error: err[f.name], hint: f.hint, className: f.wide || f.type === 'textarea' ? 'sm:col-span-2' : '' };
                if (f.type === 'textarea') return <ATextarea key={f.name} {...common} rows={f.rows ?? 4} defaultValue={val(f) as string} maxLength={f.max} />;
                if (f.type === 'select') return <ASelect key={f.name} {...common} defaultValue={(val(f) as string) ?? f.options?.[0]} options={(f.options ?? []).map((o) => ({ v: o, l: LABELS[o] ?? o }))} />;
                return <AField key={f.name} {...common} type={f.type === 'url' ? 'url' : f.type === 'number' ? 'number' : f.type === 'date' ? 'date' : 'text'} defaultValue={val(f)} maxLength={f.max} placeholder={f.type === 'url' ? 'https://' : undefined} />;
              })}
            </div>
            <div className="grid content-start gap-5">
              {media.map((f) => {
                const cur = row?.[f.name] as string | null | undefined;
                return (
                  <div key={f.name} className="grid gap-3 rounded-sm bg-card p-5 ring-1 ring-rule">
                    <label className="field-label !mb-0" htmlFor={f.name}>{f.label}{f.required ? ' *' : ''}</label>
                    {f.type === 'image' && (
                      <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-paper-2">
                        {cur ? <Image src={mediaUrl(cur)} alt="" fill sizes="320px" className="object-cover" /> : <span className="grid h-full place-items-center text-xs text-slate">No image yet</span>}
                      </div>
                    )}
                    {f.type === 'file' && cur && <a href={mediaUrl(cur)} target="_blank" className="text-sm underline">Open the current PDF</a>}
                    <input id={f.name} name={f.name} type="file" accept={f.type === 'image' ? 'image/jpeg,image/png,image/webp' : 'application/pdf'} className="text-sm file:mr-3 file:rounded-sm file:border-0 file:bg-ink file:px-3 file:py-2 file:text-white" />
                    {f.hint && <p className="text-xs text-slate">{f.hint}</p>}
                    {!f.hint && f.type === 'image' && <p className="text-xs text-slate">JPEG, PNG or WebP up to 4 MB.</p>}
                    {cur && !f.required && <label className="flex items-center gap-2 text-sm"><input type="checkbox" name={`remove_${f.name}`} /> Remove</label>}
                    {err[f.name] && <p className="field-error">{err[f.name]}</p>}
                  </div>
                );
              })}
              <div className="grid gap-4 rounded-sm bg-card p-5 ring-1 ring-rule">
                {checks.map((f) => (
                  <label key={f.name} className="flex items-center gap-2 text-sm"><input type="checkbox" name={f.name} defaultChecked={(row?.[f.name] as boolean | undefined) ?? Boolean(f.defaultValue)} /> {f.label}</label>
                ))}
                <Notice state={state} />
                <Submit className="w-full">{row ? 'Save changes' : `Add ${singular}`}</Submit>
              </div>
            </div>
          </>
        );
      }}
    </ActionForm>
  );
}
