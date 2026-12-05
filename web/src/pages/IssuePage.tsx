import { useParams } from 'react-router-dom';
import { IssueDetailView } from '@/features/issues/components/IssueDetailView';
import NotFoundPage from './NotFoundPage';

export default function IssuePage() {
  const { slug, number } = useParams();
  const id = Number(number);
  if (!slug || !Number.isInteger(id)) return <NotFoundPage />;
  return <IssueDetailView slug={slug} number={id} />;
}
