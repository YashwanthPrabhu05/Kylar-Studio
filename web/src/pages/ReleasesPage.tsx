import { PageHeader } from '@/components/layout/PageHeader';
import { copy } from '@/config/copy';
import { ReleasesList } from '@/features/releases/components/ReleasesList';

export default function ReleasesPage() {
  return (
    <>
      <PageHeader title={copy.nav.releases} subtitle={copy.releases.subtitle} />
      <ReleasesList />
    </>
  );
}
