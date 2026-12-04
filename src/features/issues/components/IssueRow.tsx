import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Avatar } from '@/components/ui/Avatar';
import { Icon } from '@/components/ui/Icon';
import { copy } from '@/config/copy';
import { LabelList } from '@/features/discussion/components/LabelList';
import { formatRelative } from '@/lib/time';
import type { Issue } from '../types';

export const IssueRow = memo(function IssueRow({ issue }: { issue: Issue }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line px-6 py-3.5 first:border-t-0 hover:bg-hover">
      <div className="min-w-0 flex-1 basis-72">
        <div className="flex flex-wrap items-center gap-2">
          <Link to={`/projects/${issue.projectSlug}/issues/${issue.number}`} className="font-semibold text-accent hover:underline">
            {issue.title} <span className="font-normal text-fg-muted">#{issue.number}</span>
          </Link>
          <LabelList labels={issue.labels} />
        </div>
        <p className="mt-1 text-xs text-fg-muted">
          {issue.screen && <>{issue.screen.name} v{issue.screen.version} · </>}
          {copy.issues.updated(formatRelative(issue.updatedAt))}
        </p>
      </div>
      <div className="flex items-center gap-3 text-xs text-fg-muted">
        {issue.assignee && <Avatar initials={issue.assignee.initials} tone={issue.assignee.color} name={issue.assignee.name} size="sm" />}
        <span className="inline-flex items-center gap-1">
          <Icon name="message" />
          <span aria-label={copy.issues.commentsLabel(issue.commentCount)}>{issue.commentCount}</span>
        </span>
      </div>
    </li>
  );
});
