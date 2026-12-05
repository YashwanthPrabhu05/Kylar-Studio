import type { ReactNode } from 'react';
import { copy } from '@/config/copy';
import { LabelList } from '@/features/discussion/components/LabelList';
import { PersonLine } from '@/features/discussion/components/PersonLine';
import type { Issue } from '../types';

const side = copy.issues.detail.sidebar;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-t border-line py-4 first:border-t-0 first:pt-0 last:pb-0">
      <dt className="mb-2 text-xs font-semibold text-fg-muted uppercase">{title}</dt>
      <dd>{children}</dd>
    </div>
  );
}

export function IssueSidebar({ issue }: { issue: Issue }) {
  return (
    <aside aria-label={side.label} className="rounded-panel border border-line bg-surface p-5">
      <dl>
        <Section title={side.assignee}>{issue.assignee ? <PersonLine person={issue.assignee} /> : <span className="text-fg-muted">{side.unassigned}</span>}</Section>
        <Section title={side.labels}>{issue.labels.length ? <LabelList labels={issue.labels} /> : <span className="text-fg-muted">{side.none}</span>}</Section>
        <Section title={side.screen}>
          {issue.screen ? `${issue.screen.name} v${issue.screen.version}` : <span className="text-fg-muted">{side.none}</span>}
        </Section>
      </dl>
    </aside>
  );
}
