import { generatePath, matchPath, useLocation, type Params } from 'react-router-dom';
import { navigation, type NavEntry } from '@/config/navigation';

export interface BreadcrumbItem {
  label: string;
  /** Omit for the current page. */
  to?: string;
}

const byId = (id: string): NavEntry | undefined => navigation.find((entry) => entry.id === id);

/** The entry's label, or its route param when it names a specific item (a project slug, a review number). */
function crumbLabel(entry: NavEntry, params: Params): string {
  const value = entry.crumbParam ? params[entry.crumbParam] : undefined;
  if (!value) return entry.label;
  return entry.crumbFormat ? entry.crumbFormat(value) : value;
}

/** Breadcrumb trail derived from the navigation config and the current URL. */
export function useBreadcrumbs(): BreadcrumbItem[] {
  const { pathname } = useLocation();
  for (const entry of navigation) {
    const match = matchPath({ path: entry.path, end: true }, pathname);
    if (!match) continue;
    const trail: BreadcrumbItem[] = [];
    for (let parent = entry.parentId ? byId(entry.parentId) : undefined; parent; parent = parent.parentId ? byId(parent.parentId) : undefined) {
      trail.unshift({ label: crumbLabel(parent, match.params), to: generatePath(parent.path, match.params) });
    }
    trail.push({ label: crumbLabel(entry, match.params) });
    return trail;
  }
  return [];
}
