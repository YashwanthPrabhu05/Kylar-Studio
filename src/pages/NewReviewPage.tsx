import { useParams } from 'react-router-dom';
import { PageHeader } from '@/components/layout/PageHeader';
import { copy } from '@/config/copy';
import { NewReviewForm } from '@/features/reviews/components/NewReviewForm';

export default function NewReviewPage() {
  const { slug } = useParams();
  return (
    <>
      <PageHeader title={copy.reviews.newTitle} subtitle={slug ? copy.reviews.create.subtitle(slug) : copy.reviews.create.subtitleGeneric} />
      <NewReviewForm slug={slug} />
    </>
  );
}
