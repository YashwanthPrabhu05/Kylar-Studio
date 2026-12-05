import type { Role } from '@/features/session/types';
import { simulateRequest } from '@/lib/delay';
import { minutesAgo } from '@/lib/time';
import { buildActivityDays } from './activityGraph';
import type { ActivityDay, AttentionItem } from './types';

const item = (
  id: string,
  icon: AttentionItem['icon'],
  tone: AttentionItem['tone'],
  pill: string,
  title: string,
  context: string,
  minutes: number,
  to: string,
): AttentionItem => ({ id, icon, tone, pill, title, context, at: minutesAgo(minutes), to });

const attentionByRole: Record<Role, AttentionItem[]> = {
  designer: [
    item('n1', 'message', 'danger', 'Changes requested', 'Changes requested on Payment v4', 'checkout-app · Payment · v4 · from Sam Carter', 25, '/projects/checkout-app'),
    item('n2', 'file-pen', 'neutral', 'Draft', 'Draft review not yet submitted', 'onboarding · Welcome screen · v2', 186, '/projects/onboarding'),
    item('n3', 'message', 'accent', 'New comment', 'Dev Rao asked about spacing on Order summary', 'checkout-app · Order summary · v1', 900, '/projects/checkout-app'),
  ],
  manager: [
    item('n4', 'review', 'warning', 'Review requested', 'Review requested: Add payment error state #12', 'checkout-app · Payment · v3 · by Mira Chen', 40, '/projects/checkout-app'),
    item('n5', 'review', 'warning', 'Review requested', 'Review requested: Onboarding flow #9', 'onboarding · 2 screens · by Priya Nair', 237, '/projects/onboarding'),
    item('n6', 'refresh', 'accent', 'Updated', 'Updated after your feedback: Settings redesign #7', 'settings-revamp · Profile header · v3 · by Kiko Tanaka', 1000, '/projects/settings-revamp'),
  ],
  developer: [
    item('n7', 'package-check', 'success', 'Ready', 'Release ready: Checkout v1.2', 'checkout-app · 18 screens · tag v1.2', 146, '/projects/checkout-app'),
    item('n8', 'check-circle', 'violet', 'Resolved', 'Your issue was resolved: Button label #14', 'design-system · Button · v1', 320, '/projects/design-system'),
    item('n9', 'palette', 'accent', 'Updated', 'Tokens updated in Design system v2.3', 'design-system · Tokens · v1', 1000, '/projects/design-system'),
  ],
  admin: [
    item('n1', 'message', 'danger', 'Changes requested', 'Changes requested on Payment v4', 'checkout-app · Payment · v4 · from Sam Carter', 25, '/projects/checkout-app'),
    item('n4', 'review', 'warning', 'Review requested', 'Review requested: Add payment error state #12', 'checkout-app · Payment · v3 · by Mira Chen', 40, '/projects/checkout-app'),
    item('n7', 'package-check', 'success', 'Ready', 'Release ready: Checkout v1.2', 'checkout-app · 18 screens · tag v1.2', 146, '/projects/checkout-app'),
  ],
};

/** Swap each function body for a real API call; callers stay unchanged. */
export function fetchAttentionItems(role: Role): Promise<AttentionItem[]> {
  return simulateRequest(attentionByRole[role]);
}

export function fetchActivityGraph(): Promise<ActivityDay[]> {
  return simulateRequest(buildActivityDays());
}
