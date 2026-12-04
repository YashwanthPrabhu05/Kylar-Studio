import { fetchProjects } from '@/features/projects/data';
import { fetchNotifications } from '@/features/notifications/data';
import { fetchReleases } from '@/features/releases/data';
import { fetchReviews } from '@/features/reviews/data';
import { isOpenReview } from '@/features/reviews/filters';
import { simulateRequest } from '@/lib/delay';
import type { SidebarSummary } from './types';

/** Swap the body for a real API call; callers stay unchanged. */
export async function fetchSidebarSummary(): Promise<SidebarSummary> {
  const [projects, reviews, releases, notifications] = await Promise.all([
    fetchProjects(),
    fetchReviews(),
    fetchReleases(),
    fetchNotifications(),
  ]);
  const open = reviews.filter(isOpenReview);
  return simulateRequest({
    counts: { projects: projects.length, reviews: open.length, releases: releases.length, notifications: notifications.filter((item) => !item.read).length },
    starred: projects
      .filter((item) => item.starred)
      .map((item) => ({ id: item.id, slug: item.slug, name: item.name, openReviews: open.filter((review) => review.projectSlug === item.slug).length })),
  });
}
