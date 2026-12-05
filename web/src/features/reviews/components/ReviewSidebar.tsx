import type { ReactNode } from 'react';
import { Pill } from '@/components/ui/Pill';
import { copy } from '@/config/copy';
import { LabelList } from '@/features/discussion/components/LabelList';
import { PersonLine } from '@/features/discussion/components/PersonLine';
import { sourceMeta } from '@/features/projects/sources';
import { reviewerStateMeta } from '../reviewerStates';
import type { Review } from '../types';

const side = copy.reviews.detail.sidebar;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-t border-line py-4 first:border-t-0 first:pt-0 last:pb-0">
      <dt className="mb-2 text-xs font-semibold text-fg-muted uppercase">{title}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export function ReviewSidebar({ review }: { review: Review }) {
  return (
    <aside aria-label={side.label} className="rounded-panel border border-line bg-surface p-5">
      <dl>
        <Section title={side.reviewers}>
          {review.reviewers.length ? (
            <ul className="flex flex-col gap-2">
              {review.reviewers.map(({ person, state }) => (
                <li key={person.id} className="flex items-center justify-between gap-2">
                  <PersonLine person={person} />
                  <Pill tone={reviewerStateMeta[state].tone}>{reviewerStateMeta[state].label}</Pill>
                </li>
              ))}
            </ul>
          ) : (
            <span className="text-fg-muted">{side.noneAssigned}</span>
          )}
        </Section>
        <Section title={side.screens}>
          <ul className="flex flex-col gap-1">
            {review.screens.map((screen) => (
              <li key={screen.id}>
                {screen.name} <span className="text-fg-muted">v{screen.version}</span>
              </li>
            ))}
          </ul>
        </Section>
        <Section title={side.labels}>{review.labels.length ? <LabelList labels={review.labels} /> : <span className="text-fg-muted">{side.none}</span>}</Section>
        <Section title={side.source}>{sourceMeta[review.source].label}</Section>
        <Section title={side.target}>{review.targetRelease ?? <span className="text-fg-muted">{side.noTarget}</span>}</Section>
      </dl>
    </aside>
  );
}
