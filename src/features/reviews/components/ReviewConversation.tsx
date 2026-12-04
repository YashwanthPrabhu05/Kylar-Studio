import { Markdown } from '@/components/ui/Markdown';
import { Panel } from '@/components/ui/Panel';
import { copy } from '@/config/copy';
import { CommentComposer } from '@/features/discussion/components/CommentComposer';
import { NoteLine } from '@/features/discussion/components/NoteLine';
import { useToast } from '@/hooks/useToast';
import { canComment, canDecide, canRerequest } from '../access';
import { useActor, useReviewActions } from '../hooks';
import { eventText } from '../reviewerStates';
import type { Decision, ReviewDetail, ReviewEvent } from '../types';
import { DecisionBox } from './DecisionBox';
import { RequestedChanges } from './RequestedChanges';
import { ReviewThread } from './ReviewThread';
import { ScreenPreview } from './ScreenPreview';

const detail = copy.reviews.detail;
const decisionToast: Record<Decision, string> = {
  comment: copy.reviews.toasts.commented,
  approve: copy.reviews.toasts.approved,
  changes: copy.reviews.toasts.changes,
};

function EventEntry({ event }: { event: ReviewEvent }) {
  return (
    <div>
      <NoteLine note={{ id: event.id, actor: event.actor, at: event.at, text: eventText[event.kind] }} />
      {event.text && event.kind !== 'opened' && (
        <blockquote className="mt-1 ml-8 border-l-2 border-line pl-3 text-sm text-fg-muted">{event.text}</blockquote>
      )}
    </div>
  );
}

/** Description, screen with pins, timeline, composer and review controls. */
export function ReviewConversation({ data }: { data: ReviewDetail }) {
  const { review, timeline } = data;
  const actor = useActor();
  const actions = useReviewActions();
  const toast = useToast();
  const commentAllowed = canComment(actor, review);
  const threads = timeline.flatMap((entry) => (entry.kind === 'thread' ? [entry.thread] : []));
  const pinned = threads.filter((thread) => thread.pin !== null);
  const openItems = [review.summary, ...pinned.filter((thread) => !thread.resolved).map((thread) => thread.text)].filter(Boolean);

  return (
    <div className="flex flex-col gap-5">
      <Panel title={detail.description}>
        {review.description.trim() ? <Markdown source={review.description} /> : <p className="text-fg-muted">{detail.noDescription}</p>}
      </Panel>

      {review.screens.length > 0 && (
        <ScreenPreview
          screens={review.screens}
          pinned={pinned}
          canPin={commentAllowed}
          onAddPin={async (screenId, spot, text) => {
            await actions.comment(review.id, text, { screenId, ...spot });
            toast({ message: copy.reviews.toasts.commented });
          }}
        />
      )}

      <Panel title={detail.timeline}>
        <ol className="flex flex-col gap-3">
          {timeline.map((entry) => (
            <li key={entry.id}>
              {entry.kind === 'thread' ? <ReviewThread thread={entry.thread} canReply={commentAllowed} /> : <EventEntry event={entry.event} />}
            </li>
          ))}
        </ol>
      </Panel>

      {review.status === 'changes_requested' && (actor.id === review.author.id || actor.role === 'admin') && (
        <RequestedChanges
          items={openItems}
          canRerequest={canRerequest(actor, review)}
          onRerequest={async () => {
            await actions.rerequest(review.id);
            toast({ message: copy.reviews.toasts.rerequested });
          }}
        />
      )}

      {commentAllowed && (
        <Panel title={detail.conversation}>
          <CommentComposer
            label={detail.commentLabel}
            placeholder={detail.commentPlaceholder}
            submitLabel={detail.commentSubmit}
            emptyError={detail.commentEmpty}
            onSubmit={async (text) => {
              await actions.comment(review.id, text);
              toast({ message: copy.reviews.toasts.commented });
            }}
          />
        </Panel>
      )}

      {canDecide(actor, review) && (
        <DecisionBox
          onSubmit={async (decision, summary) => {
            await actions.decide(review.id, decision, summary);
            toast({ message: decisionToast[decision] });
          }}
        />
      )}
    </div>
  );
}
