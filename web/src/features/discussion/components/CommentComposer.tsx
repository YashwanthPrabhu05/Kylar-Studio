import { useState, type FormEvent, type ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { Textarea } from '@/components/ui/Textarea';

interface CommentComposerProps {
  label: string;
  placeholder: string;
  submitLabel: string;
  emptyError: string;
  onSubmit: (text: string) => Promise<void>;
  /** Extra controls placed before the submit button. */
  children?: ReactNode;
}

/** A labelled textarea with a submit button that validates, sends and clears itself. */
export function CommentComposer({ label, placeholder, submitLabel, emptyError, onSubmit, children }: CommentComposerProps) {
  const [text, setText] = useState('');
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!text.trim()) {
      setError(emptyError);
      return;
    }
    setError(undefined);
    setBusy(true);
    await onSubmit(text.trim());
    setBusy(false);
    setText('');
  };

  return (
    <form onSubmit={submit} noValidate>
      <Field label={label} error={error}>
        {(control) => (
          <Textarea
            {...control}
            value={text}
            placeholder={placeholder}
            onChange={(event) => setText(event.target.value)}
          />
        )}
      </Field>
      <div className="flex flex-wrap items-center justify-end gap-2">
        {children}
        <Button type="submit" variant="primary" disabled={busy}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
