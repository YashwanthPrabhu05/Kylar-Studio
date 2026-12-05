import { PageHeader } from '@/components/layout/PageHeader';
import { copy } from '@/config/copy';
import { ReviewsBrowser } from '@/features/reviews/components/ReviewsBrowser';
import { PermissionLink } from '@/features/session/components/PermissionLink';

export default function ReviewsPage() {
  return (
    <>
      <PageHeader
        title={copy.reviews.title}
        actions={
          <PermissionLink permission="submit_review" to="/reviews/new" icon="plus">
            {copy.reviews.newReview}
          </PermissionLink>
        }
      />
      <ReviewsBrowser />
    </>
  );
}
