import { memo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Pill } from '@/components/ui/Pill';
import { copy } from '@/config/copy';
import { CommentBubble } from '@/features/discussion/components/CommentBubble';
import { CommentComposer } from '@/features/discussion/components/CommentComposer';
import { useToast } from '@/hooks/useToast';
import { useReviewActions } from '../hooks';
import type { Thread } from '../types';

interface ReviewThreadProps {
  thread: Thread;
  /** Whether the current person may reply and resolve. */
  canReply: boolean;
}

export const ReviewThread = memo(function ReviewThread({ thread, canReply }: ReviewThreadProps) {
  const actions = useReviewActions();
  const toast = useToast();
  const [replying, setReplying] = useState(false);
  const detail = copy.reviews.detail;

  return (
    <article id={`thread-${thread.id}`} className="rounded-panel border border-line bg-surface p-4">
      <CommentBubble
        comment={thread}
        badge={
          <>
            {thread.pin !== null && <Pill tone="accent">{detail.pin(thread.pin)}</Pill>}
            {thread.resolved && <Pill tone="success">{detail.resolved}</Pill>}
          </>
        }
      />
      {thread.replies.length > 0 && (
        <ul className="mt-3 flex flex-col gap-3 border-l-2 border-line pl-4">
          {thread.replies.map((reply) => (
            <li key={reply.id}>
              <CommentBubble comment={reply} />
            </li>
          ))}
        </ul>
      )}
      {canReply && thread.pin !== null && (
        <div className="mt-3">
          {replying ? (
            <CommentComposer
              label={detail.replyLabel}
              placeholder={detail.commentPlaceholder}
              submitLabel={detail.reply}
              emptyError={detail.commentEmpty}
              onSubmit={async (text) => {
                await actions.reply(thread.id, text);
                setReplying(false);
              }}
            >
              <Button onClick={() => setReplying(false)}>{detail.cancel}</Button>
            </CommentComposer>
          ) : (
            <div className="flex flex-wrap gap-2">
              <Button size="sm" onClick={() => setReplying(true)}>
                {detail.reply}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={async () => {
                  await actions.resolve(thread.id, !thread.resolved);
                  toast({ message: thread.resolved ? detail.reopenThread : detail.resolve });
                }}
              >
                {thread.resolved ? detail.reopenThread : detail.resolve}
              </Button>
            </div>
          )}
        </div>
      )}
    </article>
  );
});
