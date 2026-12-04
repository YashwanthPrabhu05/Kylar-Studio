import { useId, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface PanelProps {
  /** Heading shown in the panel header. Also names the region for screen readers. */
  title?: string;
  /** Count chip, link or button aligned to the end of the header. */
  action?: ReactNode;
  /** Remove body padding for lists and tables that run edge to edge. */
  flush?: boolean;
  className?: string;
  children: ReactNode;
}

export function Panel({ title, action, flush, className, children }: PanelProps) {
  const headingId = useId();
  return (
    <section
      aria-labelledby={title ? headingId : undefined}
      className={cn('overflow-hidden rounded-panel border border-line bg-surface', className)}
    >
      {title && (
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-6 pt-5 pb-1">
          <h2 id={headingId} className="text-lg font-semibold">
            {title}
          </h2>
          {action}
        </div>
      )}
      <div className={cn(!flush && 'p-6', flush && title && 'pt-2')}>{children}</div>
    </section>
  );
}
