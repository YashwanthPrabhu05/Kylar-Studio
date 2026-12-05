export interface StarredProject {
  id: string;
  slug: string;
  name: string;
  openReviews: number;
}

/** Keys that navigation entries can reference to show a count badge. */
export interface SidebarCounts {
  projects: number;
  reviews: number;
  releases: number;
  notifications: number;
}

export interface SidebarSummary {
  counts: SidebarCounts;
  starred: StarredProject[];
}
