import { PageTitle } from '@/components/admin/fields';
import { SettingsForm } from '@/components/admin/SettingsForm';
import { getSettings } from '@/lib/queries';

export const metadata = { title: 'Site settings' };

export default async function SettingsPage() {
  const values = await getSettings();
  return (
    <>
      <PageTitle title="Site settings" sub="Homepage text, figures, contact details, social links and donation information." />
      <SettingsForm values={values} />
    </>
  );
}
