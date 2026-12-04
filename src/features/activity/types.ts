export interface ActivityEvent {
  id: string;
  projectSlug: string;
  /** First name of the person who acted. */
  actor: string;
  /** "approved", "uploaded", ... */
  verb: string;
  /** What they acted on, shown in bold. */
  target: string;
  at: string;
  /** Internal path the target links to, when it has a page. */
  to?: string;
}
