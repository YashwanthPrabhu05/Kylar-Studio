import type { ReactNode } from 'react';

interface ErrorStateProps {
  title: string;
  description: string;
  /** Recovery actions, e.g. a Retry button. */
  children?: ReactNode;
}

export function ErrorState({ title, description, children }: ErrorStateProps) {
  return (
    <div role="alert" className="mx-auto max-w-md px-4 py-16 text-center">
      <h1 className="text-2xl leading-8 font-semibold">{title}</h1>
      <p className="mt-2 text-fg-muted">{description}</p>
      {children && <div className="mt-6 flex justify-center gap-2">{children}</div>}
    </div>
  );
}
