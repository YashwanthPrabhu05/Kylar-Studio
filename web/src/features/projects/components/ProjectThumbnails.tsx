/** Decorative placeholder previews shown at the top of a project card. */
export function ProjectThumbnails() {
  const frame = 'flex min-w-0 flex-1 flex-col gap-1.5 overflow-hidden rounded-t-md border border-b-0 border-line bg-surface p-2';
  const bar = 'block h-1 rounded-sm bg-chip';
  return (
    <div aria-hidden="true" className="flex h-28 gap-2 border-b border-line bg-surface-muted px-3 pt-3">
      <span className={frame}>
        <i className="block h-2 w-1/2 rounded-sm bg-accent-solid/60" />
        <i className="block h-5 rounded-sm bg-neutral-soft" />
        <i className={`${bar} w-4/5`} />
        <i className={`${bar} w-1/2`} />
      </span>
      <span className={frame}>
        <i className="block h-2 w-1/2 rounded-sm bg-accent-solid/60" />
        <i className={`${bar} w-1/2`} />
        <i className="block h-2 rounded-sm border border-line bg-surface" />
        <i className="block h-2 rounded-sm border border-line bg-surface" />
      </span>
      <span className={frame}>
        <i className="block h-2 w-1/2 rounded-sm bg-accent-solid/60" />
        <span className="grid grid-cols-2 gap-1">
          <i className="block h-4 rounded-sm bg-neutral-soft" />
          <i className="block h-4 rounded-sm bg-neutral-soft" />
          <i className="block h-4 rounded-sm bg-neutral-soft" />
          <i className="block h-4 rounded-sm bg-neutral-soft" />
        </span>
      </span>
    </div>
  );
}
