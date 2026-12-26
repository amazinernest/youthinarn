'use client';

import { ActionForm, Notice, Submit } from './ui';
import { AField, ATextarea } from './fields';
import { saveSettingsAction } from '@/app/admin/actions';
import { SETTING_FIELDS, type Settings } from '@/lib/content/site';

export function SettingsForm({ values }: { values: Settings }) {
  const groups = [...new Set(SETTING_FIELDS.map((f) => f.group))];
  return (
    <ActionForm action={saveSettingsAction} className="grid max-w-4xl gap-6">
      {(state) => (
        <>
          {groups.map((g) => (
            <fieldset key={g} className="grid gap-5 rounded-sm bg-card p-6 ring-1 ring-rule sm:grid-cols-2">
              <legend className="float-left mb-1 w-full text-lg tracking-[-0.02em] sm:col-span-2">{g}</legend>
              {SETTING_FIELDS.filter((f) => f.group === g).map((f) =>
                f.rows ? (
                  <ATextarea key={f.key} name={f.key} label={f.label} rows={f.rows} defaultValue={values[f.key]} hint={f.hint} className="sm:col-span-2" />
                ) : (
                  <AField key={f.key} name={f.key} label={f.label} defaultValue={values[f.key]} hint={f.hint} className={f.hint ? 'sm:col-span-2' : ''} />
                ),
              )}
            </fieldset>
          ))}
          <div className="sticky bottom-4 flex items-center gap-4 rounded-sm bg-card p-4 shadow-card ring-1 ring-rule">
            <Submit>Save settings</Submit>
            <div className="flex-1"><Notice state={state} /></div>
          </div>
        </>
      )}
    </ActionForm>
  );
}
