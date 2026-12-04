import { useParams } from 'react-router-dom';
import { ReviewDetailView } from '@/features/reviews/components/ReviewDetailView';
import NotFoundPage from './NotFoundPage';

export default function ReviewPage() {
  const { slug, number, section = 'conversation' } = useParams();
  const id = Number(number);
  if (!slug || !Number.isInteger(id)) return <NotFoundPage />;
  return <ReviewDetailView slug={slug} number={id} section={section} />;
}
