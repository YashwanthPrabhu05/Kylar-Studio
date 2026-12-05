import { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import type { IconName } from '@/components/ui/iconPaths';
import type { SidebarCounts } from '@/features/navigation/types';
import { copy } from './copy';

export type NavPlacement = 'sidebar' | 'account' | 'hidden';
export type NavSection = 'core' | 'workflows';

export interface NavEntry {
  id: string;
  /** Absolute path. Nested routes belong to the page component, not this file. */
  path: string;
  label: string;
  icon: IconName;
  /** Where the entry is linked from: the sidebar, the account menu, or nowhere. */
  placement: NavPlacement;
  /** Sidebar group. Required when placement is "sidebar". */
  section?: NavSection;
  /** Shows the matching number from the sidebar summary as a count badge. */
  countKey?: keyof SidebarCounts;
  /** Entry shown before this one in the breadcrumb. */
  parentId?: string;
  /** Route param whose value is used as this entry's breadcrumb label (e.g. a project slug). */
  crumbParam?: string;
  /** Formats the crumbParam value for display, e.g. 12 → "Review #12". */
  crumbFormat?: (value: string) => string;
  component: LazyExoticComponent<ComponentType>;
}

/**
 * The single source of truth for pages.
 * Adding a page = adding one entry here. The router, sidebar, mobile tab bar,
 * account menu and breadcrumbs are all generated from this list.
 */
export const navigation: readonly NavEntry[] = [
  {
    id: 'home',
    path: '/',
    label: copy.nav.home,
    icon: 'home',
    placement: 'sidebar',
    section: 'core',
    component: lazy(() => import('@/pages/HomePage')),
  },
  {
    id: 'projects',
    path: '/projects',
    label: copy.nav.projects,
    icon: 'folder',
    placement: 'sidebar',
    section: 'core',
    countKey: 'projects',
    component: lazy(() => import('@/pages/ProjectsPage')),
  },
  {
    id: 'review-new',
    path: '/reviews/new',
    label: copy.reviews.newTitle,
    icon: 'review',
    placement: 'hidden',
    parentId: 'reviews',
    component: lazy(() => import('@/pages/NewReviewPage')),
  },
  {
    id: 'project-review-new',
    path: '/projects/:slug/reviews/new',
    label: copy.reviews.newTitle,
    icon: 'review',
    placement: 'hidden',
    parentId: 'project',
    component: lazy(() => import('@/pages/NewReviewPage')),
  },
  {
    id: 'project-issue-new',
    path: '/projects/:slug/issues/new',
    label: copy.issues.newTitle,
    icon: 'issue',
    placement: 'hidden',
    parentId: 'project',
    component: lazy(() => import('@/pages/NewIssuePage')),
  },
  {
    id: 'review',
    path: '/projects/:slug/reviews/:number/:section?',
    label: copy.nav.reviews,
    icon: 'review',
    placement: 'hidden',
    parentId: 'project',
    crumbParam: 'number',
    crumbFormat: copy.reviews.crumb,
    component: lazy(() => import('@/pages/ReviewPage')),
  },
  {
    id: 'issue',
    path: '/projects/:slug/issues/:number',
    label: copy.nav.projects,
    icon: 'issue',
    placement: 'hidden',
    parentId: 'project',
    crumbParam: 'number',
    crumbFormat: copy.issues.crumb,
    component: lazy(() => import('@/pages/IssuePage')),
  },
  {
    id: 'project',
    path: '/projects/:slug/:tab?',
    label: copy.nav.projects,
    icon: 'folder',
    placement: 'hidden',
    parentId: 'projects',
    crumbParam: 'slug',
    component: lazy(() => import('@/pages/ProjectPage')),
  },
  {
    id: 'reviews',
    path: '/reviews',
    label: copy.nav.reviews,
    icon: 'review',
    placement: 'sidebar',
    section: 'core',
    countKey: 'reviews',
    component: lazy(() => import('@/pages/ReviewsPage')),
  },
  {
    id: 'releases',
    path: '/releases',
    label: copy.nav.releases,
    icon: 'package',
    placement: 'sidebar',
    section: 'workflows',
    countKey: 'releases',
    component: lazy(() => import('@/pages/ReleasesPage')),
  },
  {
    id: 'notifications',
    path: '/notifications',
    label: copy.nav.notifications,
    icon: 'bell',
    placement: 'sidebar',
    section: 'workflows',
    countKey: 'notifications',
    component: lazy(() => import('@/pages/NotificationsPage')),
  },
  {
    id: 'members',
    path: '/members',
    label: copy.nav.members,
    icon: 'user-plus',
    placement: 'account',
    component: lazy(() => import('@/pages/MembersPage')),
  },
  {
    id: 'settings',
    path: '/settings',
    label: copy.nav.settings,
    icon: 'settings',
    placement: 'account',
    component: lazy(() => import('@/pages/SettingsPage')),
  },
];

export const sidebarSections: readonly NavSection[] = ['core', 'workflows'];

export interface CreateAction {
  id: string;
  label: string;
  icon: IconName;
  path: string;
}

/** Entries of the sidebar "New Project" menu. */
export const createActions: readonly CreateAction[] = [
  { id: 'new-project', label: copy.createMenu.newProject, icon: 'folder-plus', path: '/projects?new=1' },
  { id: 'new-review', label: copy.createMenu.newReview, icon: 'review', path: '/reviews/new' },
];
