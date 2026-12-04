import { memo } from 'react';
import { copy } from '@/config/copy';
import { statusMeta } from '@/config/status';
import { formatRelative } from '@/lib/time';
import { Pill } from '@/components/ui/Pill';
import type { ProjectScreen } from '../types';

export const ScreenRow = memo(function ScreenRow({ screen }: { screen: ProjectScreen }) {
  const status = statusMeta[screen.status];
  return (
    <li className="flex items-center gap-3 border-t border-line px-6 py-3.5 first:border-t-0 hover:bg-hover">
      <span aria-hidden="true" className="flex h-10 w-16 shrink-0 flex-col gap-1 rounded-md border border-line bg-surface-muted p-1.5">
        <i className="block h-0.75 w-3/5 rounded-sm bg-line-strong/50" />
        <i className="block h-0.75 rounded-sm bg-chip" />
        <i className="block h-0.75 rounded-sm bg-chip" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-semibold">{screen.name}</span>
        <span className="block text-xs text-fg-muted">
          {copy.projects.detail.version(screen.version)} · {copy.projects.updated(formatRelative(screen.updatedAt))}
        </span>
      </span>
      <Pill tone={status.tone}>{status.label}</Pill>
    </li>
  );
});
