import type { ReactNode } from 'react';

interface TableProps {
  /** Screen-reader description of what the table lists. */
  caption: string;
  /** `<thead>` and `<tbody>`. Use `<th scope="col">` for headers. */
  children: ReactNode;
}

/** Styled table that scrolls horizontally on narrow screens. */
export function Table({ caption, children }: TableProps) {
  return (
    <div role="region" aria-label={caption} tabIndex={0} className="overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent">
      <table className="w-full min-w-140 border-collapse text-left [&_td]:border-t [&_td]:border-line [&_td]:px-6 [&_td]:py-3.5 [&_td]:align-middle [&_th]:bg-surface-muted [&_th]:px-6 [&_th]:py-2.5 [&_th]:text-xs [&_th]:font-semibold [&_th]:text-fg-muted">
        <caption className="sr-only">{caption}</caption>
        {children}
      </table>
    </div>
  );
}
