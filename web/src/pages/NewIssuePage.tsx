import { useParams } from 'react-router-dom';
import { PageHeader } from '@/components/layout/PageHeader';
import { copy } from '@/config/copy';
import { NewIssueForm } from '@/features/issues/components/NewIssueForm';
import NotFoundPage from './NotFoundPage';

export default function NewIssuePage() {
  const { slug } = useParams();
  if (!slug) return <NotFoundPage />;
  return (
    <>
      <PageHeader title={copy.issues.newTitle} subtitle={copy.issues.create.subtitle(slug)} />
      <NewIssueForm slug={slug} />
    </>
  );
}
