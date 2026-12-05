import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { Panel } from '@/components/ui/Panel';
import { Textarea } from '@/components/ui/Textarea';
import { copy } from '@/config/copy';
import type { Decision } from '../types';

interface DecisionBoxProps {
  onSubmit: (decision: Decision, summary: string) => Promise<void>;
}

const box = copy.reviews.detail.box;
const choices: readonly { value: Decision; label: string; hint: string }[] = [
  { value: 'comment', label: box.comment, hint: box.commentHint },
  { value: 'approve', label: box.approve, hint: box.approveHint },
  { value: 'changes', label: box.request, hint: box.requestHint },
];

/** The "Finish your review" form for assigned reviewers and admins. */
export function DecisionBox({ onSubmit }: DecisionBoxProps) {
  const [decision, setDecision] = useState<Decision>('comment');
  const [summary, setSummary] = useState('');
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (decision === 'changes' && !summary.trim()) {
      setError(box.summaryRequired);
      return;
    }
    setError(undefined);
    setBusy(true);
    await onSubmit(decision, summary.trim());
    setBusy(false);
    setSummary('');
    setDecision('comment');
  };

  return (
    <Panel title={box.title}>
      <form onSubmit={submit} noValidate>
        <fieldset className="mb-3 flex flex-col gap-2">
          <legend className="mb-1 font-semibold">{box.decision}</legend>
          {choices.map((choice) => (
            <label key={choice.value} className="flex cursor-pointer items-start gap-2">
              <input
                type="radio"
                name="decision"
                value={choice.value}
                checked={decision === choice.value}
                onChange={() => setDecision(choice.value)}
                className="mt-1 size-4 accent-accent-solid"
              />
              <span>
                <b className="block font-medium">{choice.label}</b>
                <span className="text-xs text-fg-muted">{choice.hint}</span>
              </span>
            </label>
          ))}
        </fieldset>
        <Field label={box.summary} error={error}>
          {(control) => <Textarea {...control} value={summary} onChange={(event) => setSummary(event.target.value)} />}
        </Field>
        <div className="flex justify-end">
          <Button type="submit" variant="primary" disabled={busy}>
            {box.submit}
          </Button>
        </div>
      </form>
    </Panel>
  );
}
