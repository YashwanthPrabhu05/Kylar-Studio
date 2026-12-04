import { bumpDataVersion } from '@/hooks/useDataVersion';
import { personRef } from '@/features/members/data';
import { fetchProject, screensOfProject, setScreensStatus } from '@/features/projects/data';
import { simulateRequest } from '@/lib/delay';
import { minutesAgo } from '@/lib/time';
import type {
  Decision,
  NewReviewInput,
  Review,
  ReviewDetail,
  ReviewEvent,
  ReviewEventKind,
  ReviewerState,
  ReviewScreen,
  ReviewStatus,
  Thread,
  TimelineEntry,
} from './types';

export const REVIEWS_TOPIC = 'reviews';

type StoredReview = Omit<Review, 'commentCount'>;

const reviewer = (id: string, state: ReviewerState = 'pending') => ({ person: personRef(id), state });
const scr = (id: string, name: string, version: number): ReviewScreen => ({ id, name, version });

const base = {
  source: 'figma' as const,
  summary: '',
  targetRelease: null,
};

let reviews: StoredReview[] = [
  { ...base, id: 'r12', number: 12, projectSlug: 'checkout-app', title: 'Add payment error state', status: 'open', author: personRef('u1'), reviewers: [reviewer('u2'), reviewer('u5')], description: 'Adds the error state for a declined card, with a retry action.\n\nPlease check the contrast of the error message.', screens: [scr('s2', 'Payment', 4)], labels: ['design', 'bug'], createdAt: minutesAgo(90), updatedAt: minutesAgo(25) },
  { ...base, id: 'r11', number: 11, projectSlug: 'checkout-app', title: 'Payment v4', status: 'changes_requested', author: personRef('u1'), reviewers: [reviewer('u2', 'changes'), reviewer('u5')], description: 'New payment layout with saved cards and a wallet option.', screens: [scr('s2', 'Payment', 4)], labels: ['design', 'blocker'], createdAt: minutesAgo(1500), updatedAt: minutesAgo(127), summary: 'The error message is hard to read and the Pay now label is inconsistent with the design system.', targetRelease: 'v1.4' },
  { ...base, id: 'r15', number: 15, projectSlug: 'checkout-app', title: 'Empty cart', status: 'draft', author: personRef('u1'), reviewers: [], description: 'Illustration and a link back to the shop.', screens: [scr('s4', 'Empty cart', 1)], labels: ['design'], createdAt: minutesAgo(186), updatedAt: minutesAgo(186) },
  { ...base, id: 'r8', number: 8, projectSlug: 'checkout-app', title: 'Cart v3', status: 'approved', author: personRef('u1'), reviewers: [reviewer('u2', 'approved')], description: 'Quantity steppers and a promo code field.', screens: [scr('s1', 'Cart', 3)], labels: ['design'], createdAt: minutesAgo(4300), updatedAt: minutesAgo(60), targetRelease: 'v1.3' },
  { ...base, id: 'r9', number: 9, projectSlug: 'onboarding', title: 'Onboarding flow', status: 'open', author: personRef('u1'), reviewers: [reviewer('u2')], description: 'Three-step setup after signup.', screens: [scr('s7', 'Sign up', 1)], labels: ['onboarding'], source: 'claude', createdAt: minutesAgo(700), updatedAt: minutesAgo(600), summary: '', targetRelease: null },
  { ...base, id: 'r17', number: 17, projectSlug: 'onboarding', title: 'Welcome screen', status: 'draft', author: personRef('u1'), reviewers: [], description: 'Copy and imagery for the first screen.', screens: [scr('s6', 'Welcome screen', 2)], labels: ['onboarding', 'copy'], source: 'claude', createdAt: minutesAgo(190), updatedAt: minutesAgo(186), summary: '', targetRelease: null },
  { ...base, id: 'r7', number: 7, projectSlug: 'settings-revamp', title: 'Settings redesign', status: 'changes_requested', author: personRef('u8'), reviewers: [reviewer('u2', 'changes')], description: 'New profile header and a grouped settings list.', screens: [scr('s10', 'Profile header', 1), scr('s11', 'Settings list', 1)], labels: ['design'], source: 'claude', createdAt: minutesAgo(1800), updatedAt: minutesAgo(1500), summary: 'The avatar upload target is too small.', targetRelease: null },
  { ...base, id: 'r10', number: 10, projectSlug: 'design-system', title: 'Tokens update', status: 'approved', author: personRef('u4'), reviewers: [reviewer('u6', 'approved')], description: 'Renamed colour tokens and added spacing tokens.', screens: [scr('s9', 'Tokens', 1)], labels: ['tokens'], createdAt: minutesAgo(1300), updatedAt: minutesAgo(1020), targetRelease: 'v2.0' },
  { ...base, id: 'r13', number: 13, projectSlug: 'crea-portfolio', title: 'Home page review', status: 'open', author: personRef('u4'), reviewers: [reviewer('u6')], description: 'Hero, our works preview and enquiry call to action.', screens: [scr('s14', 'Home', 1)], labels: ['design'], source: 'claude', createdAt: minutesAgo(60), updatedAt: minutesAgo(25), summary: '', targetRelease: null },
];

const comment = (id: string, userId: string, text: string, minutes: number) => ({ id, author: personRef(userId), text, at: minutesAgo(minutes) });

let threads: (Thread & { reviewId: string })[] = [
  { reviewId: 'r11', ...comment('t1', 'u2', 'The error message contrast is too low on the card background.', 130), pin: 1, screenId: 's2', x: 52, y: 38, resolved: false, replies: [comment('t1r1', 'u1', 'Thanks. I will move it to the danger token.', 100)] },
  { reviewId: 'r11', ...comment('t2', 'u2', 'Label should say “Pay now”, not “Submit”.', 128), pin: 2, screenId: 's2', x: 50, y: 82, resolved: true, replies: [] },
  { reviewId: 'r11', ...comment('t3', 'u5', 'Saved cards look good. Can we show the last four digits larger?', 400), pin: null, screenId: null, x: 0, y: 0, resolved: false, replies: [] },
  { reviewId: 'r12', ...comment('t4', 'u2', 'Does the retry button stay disabled while the request is running?', 30), pin: null, screenId: null, x: 0, y: 0, resolved: false, replies: [] },
];

let events: (ReviewEvent & { reviewId: string })[] = [
  { reviewId: 'r12', id: 'e1', kind: 'opened', actor: personRef('u1'), at: minutesAgo(90), text: '' },
  { reviewId: 'r11', id: 'e2', kind: 'opened', actor: personRef('u1'), at: minutesAgo(1500), text: '' },
  { reviewId: 'r11', id: 'e3', kind: 'changes', actor: personRef('u2'), at: minutesAgo(127), text: 'The error message is hard to read and the Pay now label is inconsistent with the design system.' },
  { reviewId: 'r8', id: 'e4', kind: 'opened', actor: personRef('u1'), at: minutesAgo(4300), text: '' },
  { reviewId: 'r8', id: 'e5', kind: 'approved', actor: personRef('u2'), at: minutesAgo(60), text: 'Looks good.' },
  { reviewId: 'r9', id: 'e6', kind: 'opened', actor: personRef('u1'), at: minutesAgo(700), text: '' },
  { reviewId: 'r7', id: 'e7', kind: 'opened', actor: personRef('u8'), at: minutesAgo(1800), text: '' },
  { reviewId: 'r7', id: 'e8', kind: 'changes', actor: personRef('u2'), at: minutesAgo(1500), text: 'The avatar upload target is too small.' },
  { reviewId: 'r10', id: 'e9', kind: 'opened', actor: personRef('u4'), at: minutesAgo(1300), text: '' },
  { reviewId: 'r10', id: 'e10', kind: 'approved', actor: personRef('u6'), at: minutesAgo(1020), text: '' },
  { reviewId: 'r13', id: 'e11', kind: 'opened', actor: personRef('u4'), at: minutesAgo(60), text: '' },
  { reviewId: 'r15', id: 'e12', kind: 'opened', actor: personRef('u1'), at: minutesAgo(186), text: '' },
  { reviewId: 'r17', id: 'e13', kind: 'opened', actor: personRef('u1'), at: minutesAgo(190), text: '' },
];

let counter = 100;
const nextId = (prefix: string) => `${prefix}${++counter}`;
const now = () => new Date().toISOString();

const withCounts = (list: StoredReview[]): Review[] =>
  list.map((item) => ({
    ...item,
    commentCount: threads.filter((t) => t.reviewId === item.id).reduce((sum, t) => sum + 1 + t.replies.length, 0),
  }));

function patchReview(id: string, patch: Partial<StoredReview>): void {
  reviews = reviews.map((item) => (item.id === id ? { ...item, ...patch, updatedAt: now() } : item));
}

function addEvent(reviewId: string, kind: ReviewEventKind, actorId: string, text = ''): void {
  events = [...events, { reviewId, id: nextId('e'), kind, actor: personRef(actorId), at: now(), text }];
}

const finish = () => bumpDataVersion(REVIEWS_TOPIC);

/** Swap each function body for a real API call; callers stay unchanged. */
export function fetchReviews(): Promise<Review[]> {
  return simulateRequest(withCounts(reviews));
}

export function fetchProjectReviews(slug: string): Promise<Review[]> {
  return simulateRequest(withCounts(reviews.filter((item) => item.projectSlug === slug)));
}

export function fetchReviewDetail(slug: string, number: number): Promise<ReviewDetail | null> {
  const found = withCounts(reviews).find((item) => item.projectSlug === slug && item.number === number);
  if (!found) return simulateRequest(null);
  const timeline: TimelineEntry[] = [
    ...threads.filter((t) => t.reviewId === found.id).map<TimelineEntry>((thread) => ({ kind: 'thread', id: thread.id, at: thread.at, thread })),
    ...events.filter((e) => e.reviewId === found.id).map<TimelineEntry>((event) => ({ kind: 'event', id: event.id, at: event.at, event })),
  ].sort((a, b) => a.at.localeCompare(b.at));
  return simulateRequest({ review: found, timeline });
}

export async function createReview(input: NewReviewInput, actorId: string): Promise<Review> {
  await simulateRequest(null);
  const project = await fetchProject(input.projectSlug);
  const number = Math.max(0, ...reviews.map((item) => item.number)) + 1;
  const chosen = screensOfProject(input.projectSlug).filter((item) => input.screenIds.includes(item.id));
  const created: StoredReview = {
    id: nextId('r'),
    number,
    projectSlug: input.projectSlug,
    source: project?.source ?? 'figma',
    title: input.title,
    status: input.draft ? 'draft' : 'open',
    author: personRef(actorId),
    reviewers: input.reviewerIds.map((id) => reviewer(id)),
    description: input.description,
    screens: chosen.map((item) => scr(item.id, item.name, item.version)),
    labels: input.labels,
    targetRelease: input.targetRelease,
    createdAt: now(),
    updatedAt: now(),
    summary: '',
  };
  reviews = [created, ...reviews];
  addEvent(created.id, 'opened', actorId);
  if (!input.draft) setScreensStatus(input.screenIds, 'in_review');
  finish();
  return { ...created, commentCount: 0 };
}

export async function addThread(
  reviewId: string,
  actorId: string,
  text: string,
  pin?: { screenId: string; x: number; y: number },
): Promise<void> {
  await simulateRequest(null);
  const pinNumber = pin ? Math.max(0, ...threads.filter((t) => t.reviewId === reviewId).map((t) => t.pin ?? 0)) + 1 : null;
  threads = [
    ...threads,
    {
      reviewId,
      id: nextId('t'),
      author: personRef(actorId),
      text,
      at: now(),
      pin: pinNumber,
      screenId: pin?.screenId ?? null,
      x: pin?.x ?? 0,
      y: pin?.y ?? 0,
      resolved: false,
      replies: [],
    },
  ];
  patchReview(reviewId, {});
  finish();
}

export async function addReply(threadId: string, actorId: string, text: string): Promise<void> {
  await simulateRequest(null);
  threads = threads.map((t) =>
    t.id === threadId ? { ...t, replies: [...t.replies, { id: nextId('c'), author: personRef(actorId), text, at: now() }] } : t,
  );
  finish();
}

export async function setThreadResolved(threadId: string, resolved: boolean): Promise<void> {
  await simulateRequest(null);
  threads = threads.map((t) => (t.id === threadId ? { ...t, resolved } : t));
  finish();
}

const decisionState: Record<Decision, ReviewerState> = { comment: 'comment', approve: 'approved', changes: 'changes' };
const decisionEvent: Record<Decision, ReviewEventKind> = { comment: 'commented', approve: 'approved', changes: 'changes' };

export async function submitDecision(reviewId: string, actorId: string, decision: Decision, summary: string): Promise<void> {
  await simulateRequest(null);
  const current = reviews.find((item) => item.id === reviewId);
  if (!current) return;
  const reviewers = current.reviewers.some((r) => r.person.id === actorId)
    ? current.reviewers.map((r) => (r.person.id === actorId ? { ...r, state: decisionState[decision] } : r))
    : [...current.reviewers, { person: personRef(actorId), state: decisionState[decision] }];
  let status: ReviewStatus = current.status;
  if (decision === 'changes') status = 'changes_requested';
  if (decision === 'approve') status = reviewers.every((r) => r.state === 'approved') ? 'approved' : current.status;
  patchReview(reviewId, { reviewers, status, summary: decision === 'changes' ? summary : current.summary });
  addEvent(reviewId, decisionEvent[decision], actorId, summary);
  const ids = current.screens.map((item) => item.id);
  if (status === 'approved') setScreensStatus(ids, 'approved');
  if (decision === 'changes') setScreensStatus(ids, 'changes_requested');
  finish();
}

const statusEvent: Partial<Record<ReviewStatus, ReviewEventKind>> = { closed: 'closed', open: 'reopened' };

/** Closes, reopens or (for an approved review) revokes approval. */
export async function setReviewStatus(reviewId: string, actorId: string, status: ReviewStatus): Promise<void> {
  await simulateRequest(null);
  const current = reviews.find((item) => item.id === reviewId);
  if (!current) return;
  const kind: ReviewEventKind =
    current.status === 'approved' && status === 'open' ? 'revoked' : current.status === 'draft' ? 'ready' : (statusEvent[status] ?? 'ready');
  const reviewersReset = kind === 'revoked' ? current.reviewers.map((r) => ({ ...r, state: 'pending' as const })) : current.reviewers;
  patchReview(reviewId, { status, reviewers: reviewersReset });
  addEvent(reviewId, kind, actorId);
  const ids = current.screens.map((item) => item.id);
  if (kind === 'revoked') setScreensStatus(ids, 'in_review');
  if (kind === 'ready') setScreensStatus(ids, 'in_review');
  finish();
}

export async function rerequestReview(reviewId: string, actorId: string): Promise<void> {
  await simulateRequest(null);
  const current = reviews.find((item) => item.id === reviewId);
  if (!current) return;
  patchReview(reviewId, {
    status: 'open',
    reviewers: current.reviewers.map((r) => ({ ...r, state: 'pending' as const })),
  });
  addEvent(reviewId, 'rerequested', actorId);
  setScreensStatus(current.screens.map((item) => item.id), 'in_review');
  finish();
}
