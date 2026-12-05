import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description?: string;
  /** Call-to-action buttons. */
  children?: ReactNode;
}

export function EmptyState({ title, description, children }: EmptyStateProps) {
  return (
    <div className="px-4 py-10 text-center text-fg-muted">
      <h2 className="text-base font-semibold text-fg">{title}</h2>
      {description && <p className="mt-2">{description}</p>}
      {children && <div className="mt-4 flex justify-center gap-2">{children}</div>}
    </div>
  );
}
