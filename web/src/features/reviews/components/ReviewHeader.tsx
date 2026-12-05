import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { copy } from '@/config/copy';
import { statusMeta } from '@/config/status';
import { useToast } from '@/hooks/useToast';
import { canClose, canMarkReady, canRevoke } from '../access';
import { useActor, useReviewActions } from '../hooks';
import type { Review } from '../types';

const detail = copy.reviews.detail;

export function ReviewHeader({ review }: { review: Review }) {
  const actor = useActor();
  const actions = useReviewActions();
  const toast = useToast();
  const status = statusMeta[review.status];
  const names = review.reviewers.map((item) => item.person.name).join(', ') || detail.noReviewers;

  const change = async (next: Parameters<typeof actions.setStatus>[1], message: string) => {
    await actions.setStatus(review.id, next);
    toast({ message });
  };

  return (
    <header className="mb-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-[28px] leading-9 font-semibold tracking-tight">
            {review.title} <span className="font-normal text-fg-muted">#{review.number}</span>
          </h1>
          <p className="mt-1 flex flex-wrap items-center gap-2 text-fg-muted">
            <Pill tone={status.tone}>{status.label}</Pill>
            {detail.requestedFrom(review.author.name, names)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {canMarkReady(actor, review) && (
            <Button variant="primary" onClick={() => change('open', copy.reviews.toasts.ready)}>
              {detail.readyForReview}
            </Button>
          )}
          {canRevoke(actor, review) && <Button onClick={() => change('open', copy.reviews.toasts.revoked)}>{detail.revokeApproval}</Button>}
          {canClose(actor, review) && (
            <Button
              onClick={() =>
                review.status === 'closed'
                  ? change('open', copy.reviews.toasts.reopened)
                  : change('closed', copy.reviews.toasts.closed)
              }
            >
              {review.status === 'closed' ? detail.reopenReview : detail.closeReview}
            </Button>
          )}
        </div>
      </div>
      {review.status === 'approved' && (
        <p role="status" className="mt-4 rounded-control bg-success-soft px-4 py-3 text-success">
          {detail.approvedNote}
        </p>
      )}
    </header>
  );
}
