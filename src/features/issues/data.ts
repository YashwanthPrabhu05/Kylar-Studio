import { bumpDataVersion } from '@/hooks/useDataVersion';
import type { Comment } from '@/features/discussion/types';
import { personRef } from '@/features/members/data';
import { screensOfProject } from '@/features/projects/data';
import { simulateRequest } from '@/lib/delay';
import { minutesAgo } from '@/lib/time';
import type { Issue, IssueDetail, IssueEvent, IssueScreen, IssueStatus, IssueTimelineEntry, NewIssueInput } from './types';

export const ISSUES_TOPIC = 'issues';

type StoredIssue = Omit<Issue, 'commentCount'>;

const scr = (id: string, name: string, version: number): IssueScreen => ({ id, name, version });

let issues: StoredIssue[] = [
  { id: 'i14', number: 14, projectSlug: 'checkout-app', title: 'Button label differs from design', status: 'open', author: personRef('u3'), assignee: personRef('u1'), labels: ['bug', 'copy'], screen: scr('s2', 'Payment', 4), body: 'The primary button says “Submit” in the build but “Pay now” in the design.', createdAt: minutesAgo(300), updatedAt: minutesAgo(45) },
  { id: 'i21', number: 21, projectSlug: 'checkout-app', title: 'Gap between cards on mobile', status: 'open', author: personRef('u3'), assignee: null, labels: ['design'], screen: scr('s1', 'Cart', 3), body: 'Cards touch each other below 360px wide.', createdAt: minutesAgo(1500), updatedAt: minutesAgo(1500) },
  { id: 'i19', number: 19, projectSlug: 'checkout-app', title: 'Currency format on total', status: 'closed', author: personRef('u3'), assignee: personRef('u1'), labels: ['bug'], screen: scr('s3', 'Order summary', 1), body: 'The total shows 1200 instead of 1,200.00.', createdAt: minutesAgo(5000), updatedAt: minutesAgo(2900) },
  { id: 'i11', number: 11, projectSlug: 'checkout-app', title: 'Spacing between fields', status: 'closed', author: personRef('u2'), assignee: personRef('u5'), labels: ['design', 'a11y'], screen: scr('s5', 'Address form', 1), body: 'Field spacing is tighter than the 16px in the design system.', createdAt: minutesAgo(9000), updatedAt: minutesAgo(7000) },
];

const comment = (id: string, userId: string, text: string, minutes: number): Comment & { issueId: string } => ({
  issueId: id.split('c')[0] ?? '',
  id,
  author: personRef(userId),
  text,
  at: minutesAgo(minutes),
});

let comments: (Comment & { issueId: string })[] = [
  comment('i14c1', 'u1', 'Good catch. I will update the build copy with the next version.', 45),
  comment('i19c1', 'u1', 'Fixed in v1.3.', 2900),
];

let events: (IssueEvent & { issueId: string })[] = [
  { issueId: 'i19', id: 'ie1', kind: 'closed', actor: personRef('u1'), at: minutesAgo(2900) },
  { issueId: 'i11', id: 'ie2', kind: 'closed', actor: personRef('u5'), at: minutesAgo(7000) },
];

let counter = 100;
const nextId = (prefix: string) => `${prefix}${++counter}`;
const now = () => new Date().toISOString();

const withCounts = (list: StoredIssue[]): Issue[] =>
  list.map((item) => ({ ...item, commentCount: comments.filter((c) => c.issueId === item.id).length }));

const touch = (id: string, patch: Partial<StoredIssue> = {}) => {
  issues = issues.map((item) => (item.id === id ? { ...item, ...patch, updatedAt: now() } : item));
};

/** Swap each function body for a real API call; callers stay unchanged. */
export function fetchProjectIssues(slug: string): Promise<Issue[]> {
  return simulateRequest(withCounts(issues.filter((item) => item.projectSlug === slug)));
}

export function fetchIssueDetail(slug: string, number: number): Promise<IssueDetail | null> {
  const found = withCounts(issues).find((item) => item.projectSlug === slug && item.number === number);
  if (!found) return simulateRequest(null);
  const opening: IssueTimelineEntry = {
    kind: 'comment',
    id: `${found.id}-body`,
    at: found.createdAt,
    comment: { id: `${found.id}-body`, author: found.author, text: found.body, at: found.createdAt },
  };
  const timeline: IssueTimelineEntry[] = [
    opening,
    ...comments.filter((c) => c.issueId === found.id).map<IssueTimelineEntry>((c) => ({ kind: 'comment', id: c.id, at: c.at, comment: c })),
    ...events.filter((e) => e.issueId === found.id).map<IssueTimelineEntry>((e) => ({ kind: 'event', id: e.id, at: e.at, event: e })),
  ].sort((a, b) => a.at.localeCompare(b.at));
  return simulateRequest({ issue: found, timeline });
}

export async function createIssue(input: NewIssueInput, actorId: string): Promise<Issue> {
  await simulateRequest(null);
  const screen = screensOfProject(input.projectSlug).find((item) => item.id === input.screenId);
  const created: StoredIssue = {
    id: nextId('i'),
    number: Math.max(0, ...issues.map((item) => item.number)) + 1,
    projectSlug: input.projectSlug,
    title: input.title,
    status: 'open',
    author: personRef(actorId),
    assignee: input.assigneeId ? personRef(input.assigneeId) : null,
    labels: input.labels,
    screen: screen ? scr(screen.id, screen.name, screen.version) : null,
    body: input.description,
    createdAt: now(),
    updatedAt: now(),
  };
  issues = [created, ...issues];
  bumpDataVersion(ISSUES_TOPIC);
  return { ...created, commentCount: 0 };
}

export async function addIssueComment(issueId: string, actorId: string, text: string): Promise<void> {
  await simulateRequest(null);
  comments = [...comments, { issueId, id: nextId('c'), author: personRef(actorId), text, at: now() }];
  touch(issueId);
  bumpDataVersion(ISSUES_TOPIC);
}

export async function setIssueStatus(issueId: string, actorId: string, status: IssueStatus): Promise<void> {
  await simulateRequest(null);
  events = [...events, { issueId, id: nextId('ie'), kind: status === 'closed' ? 'closed' : 'reopened', actor: personRef(actorId), at: now() }];
  touch(issueId, { status });
  bumpDataVersion(ISSUES_TOPIC);
}
