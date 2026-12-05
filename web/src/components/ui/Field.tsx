import { useId, type ReactNode } from 'react';

interface FieldControlProps {
  id: string;
  'aria-describedby': string | undefined;
  invalid: boolean;
}

interface FieldProps {
  label: string;
  hint?: string;
  /** Validation message. Announced to screen readers when it appears. */
  error?: string;
  /** Render the control with the props that link it to the label, hint and error. */
  children: (control: FieldControlProps) => ReactNode;
}

/** Label + control + hint/error, wired together with ids. */
export function Field({ label, hint, error, children }: FieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {children({ id, 'aria-describedby': describedBy, invalid: Boolean(error) })}
      {hint && (
        <p id={hintId} className="text-xs text-fg-muted">
          {hint}
        </p>
      )}
      <p id={errorId} role="alert" className="min-h-4 text-xs text-danger">
        {error}
      </p>
    </div>
  );
}
