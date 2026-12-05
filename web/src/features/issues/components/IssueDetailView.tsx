import { useState } from 'react';
import { AsyncView } from '@/components/ui/AsyncView';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Panel } from '@/components/ui/Panel';
import { Pill } from '@/components/ui/Pill';
import { Skeleton } from '@/components/ui/Skeleton';
import { copy } from '@/config/copy';
import { statusMeta } from '@/config/status';
import { CommentBubble } from '@/features/discussion/components/CommentBubble';
import { CommentComposer } from '@/features/discussion/components/CommentComposer';
import { NoteLine } from '@/features/discussion/components/NoteLine';
import { PermissionButton } from '@/features/session/components/PermissionButton';
import { useToast } from '@/hooks/useToast';
import { formatRelative } from '@/lib/time';
import NotFoundPage from '@/pages/NotFoundPage';
import { useIssueActions, useIssueDetail } from '../hooks';
import { IssueSidebar } from './IssueSidebar';

const detail = copy.issues.detail;

interface IssueDetailViewProps {
  slug: string;
  number: number;
}

export function IssueDetailView({ slug, number }: IssueDetailViewProps) {
  const state = useIssueDetail(slug, number);
  const actions = useIssueActions();
  const toast = useToast();
  const [confirming, setConfirming] = useState(false);

  return (
    <AsyncView
      state={state}
      loading={
        <div role="status" aria-busy="true" className="flex flex-col gap-4">
          <Skeleton className="h-10 w-96 max-w-full" />
          <Skeleton className="h-72 rounded-panel" />
        </div>
      }
    >
      {(data) => {
        if (!data) return <NotFoundPage />;
        const { issue, timeline } = data;
        const status = statusMeta[issue.status];
        const closed = issue.status === 'closed';
        const setStatus = async (next: 'open' | 'closed') => {
          await actions.setStatus(issue.id, next);
          toast({ message: next === 'closed' ? copy.issues.toasts.closed : copy.issues.toasts.reopened });
        };
        return (
          <>
            <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <h1 className="text-[28px] leading-9 font-semibold tracking-tight">
                  {issue.title} <span className="font-normal text-fg-muted">#{issue.number}</span>
                </h1>
                <p className="mt-1 flex flex-wrap items-center gap-2 text-fg-muted">
                  <Pill tone={status.tone}>{status.label}</Pill>
                  {detail.openedBy(issue.author.name, formatRelative(issue.createdAt))}
                </p>
              </div>
              <PermissionButton permission="close_issue" onClick={() => (closed ? setStatus('open') : setConfirming(true))}>
                {closed ? detail.reopen : detail.close}
              </PermissionButton>
            </header>
            <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
              <div className="flex min-w-0 flex-col gap-5">
                {issue.screen && (
                  <Panel title={detail.linkedScreen}>
                    <p className="font-semibold">
                      {issue.screen.name} <span className="font-normal text-fg-muted">v{issue.screen.version}</span>
                    </p>
                  </Panel>
                )}
                <Panel title={detail.timeline}>
                  <ol className="flex flex-col gap-4">
                    {timeline.map((entry) => (
                      <li key={entry.id}>
                        {entry.kind === 'comment' ? (
                          <CommentBubble comment={entry.comment} />
                        ) : (
                          <NoteLine
                            note={{ id: entry.id, actor: entry.event.actor, at: entry.at, text: copy.issues.events[entry.event.kind] }}
                          />
                        )}
                      </li>
                    ))}
                  </ol>
                </Panel>
                <Panel title={detail.conversation}>
                  <CommentComposer
                    label={detail.commentLabel}
                    placeholder={detail.commentPlaceholder}
                    submitLabel={detail.commentSubmit}
                    emptyError={detail.commentEmpty}
                    onSubmit={async (text) => {
                      await actions.comment(issue.id, text);
                      toast({ message: copy.issues.toasts.commented });
                    }}
                  />
                </Panel>
              </div>
              <IssueSidebar issue={issue} />
            </div>
            <ConfirmDialog
              open={confirming}
              title={detail.closeTitle(issue.number)}
              description={detail.closeBody}
              confirmLabel={detail.closeConfirm}
              onCancel={() => setConfirming(false)}
              onConfirm={async () => {
                setConfirming(false);
                await setStatus('closed');
              }}
            />
          </>
        );
      }}
    </AsyncView>
  );
}
