import { memo, type ReactNode } from 'react';
import { Avatar } from '@/components/ui/Avatar';
import { formatRelative } from '@/lib/time';
import type { Comment } from '../types';

interface CommentBubbleProps {
  comment: Comment;
  /** Shown after the author's name, e.g. a pin label. */
  badge?: ReactNode;
  className?: string;
}

export const CommentBubble = memo(function CommentBubble({ comment, badge, className }: CommentBubbleProps) {
  return (
    <div className={`flex gap-3 ${className ?? ''}`}>
      <Avatar initials={comment.author.initials} tone={comment.author.color} />
      <div className="min-w-0 flex-1">
        <p className="flex flex-wrap items-center gap-x-2 text-xs text-fg-muted">
          <b className="text-sm font-semibold text-fg">{comment.author.name}</b>
          <time dateTime={comment.at}>{formatRelative(comment.at)}</time>
          {badge}
        </p>
        <p className="mt-1 text-sm leading-[22px] whitespace-pre-wrap">{comment.text}</p>
      </div>
    </div>
  );
});
