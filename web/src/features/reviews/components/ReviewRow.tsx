import { memo, useMemo, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AvatarStack } from '@/components/ui/AvatarStack';
import { Icon } from '@/components/ui/Icon';
import { Pill } from '@/components/ui/Pill';
import { copy } from '@/config/copy';
import { statusMeta } from '@/config/status';
import { LabelList } from '@/features/discussion/components/LabelList';
import { formatRelative } from '@/lib/time';
import type { Review } from '../types';

interface ReviewRowProps {
  review: Review;
  /** Show the project name, for lists that span projects. */
  showProject?: boolean;
  /** Buttons aligned to the end of the row. */
  action?: ReactNode;
}

export const ReviewRow = memo(function ReviewRow({ review, showProject, action }: ReviewRowProps) {
  const status = statusMeta[review.status];
  const people = useMemo(
    () => review.reviewers.map(({ person }) => ({ id: person.id, initials: person.initials, tone: person.color })),
    [review.reviewers],
  );
  return (
    <li className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line px-6 py-3.5 first:border-t-0 hover:bg-hover">
      <div className="min-w-0 flex-1 basis-72">
        <div className="flex flex-wrap items-center gap-2">
          <Pill tone={status.tone}>{status.label}</Pill>
          <Link to={`/projects/${review.projectSlug}/reviews/${review.number}`} className="font-semibold text-accent hover:underline">
            {review.title} <span className="font-normal text-fg-muted">#{review.number}</span>
          </Link>
          <LabelList labels={review.labels} />
        </div>
        <p className="mt-1 text-xs text-fg-muted">
          {showProject && <>{review.projectSlug} · </>}
          {copy.reviews.by(review.author.name)} · {formatRelative(review.updatedAt)}
        </p>
      </div>
      <div className="flex items-center gap-3 text-xs text-fg-muted">
        {people.length > 0 && <AvatarStack people={people} max={3} />}
        <span className="inline-flex items-center gap-1">
          <Icon name="message" />
          <span aria-label={copy.reviews.commentsLabel(review.commentCount)}>{review.commentCount}</span>
        </span>
        {action}
      </div>
    </li>
  );
});
