import { memo } from 'react';
import { formatRelative } from '@/lib/time';
import type { TimelineNote } from '../types';

/** One event in a timeline: a dot, "Name did something" and a time. */
export const NoteLine = memo(function NoteLine({ note }: { note: TimelineNote }) {
  return (
    <p className="flex items-center gap-2 text-[13px] text-fg-muted">
      <span aria-hidden="true" className="ml-3 size-2 shrink-0 rounded-full bg-line-strong" />
      <span>
        <b className="font-medium text-fg">{note.actor.name}</b> {note.text}
      </span>
      <time dateTime={note.at}>{formatRelative(note.at)}</time>
    </p>
  );
});
