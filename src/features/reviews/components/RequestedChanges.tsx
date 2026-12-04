import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { Panel } from '@/components/ui/Panel';
import { copy } from '@/config/copy';

interface RequestedChangesProps {
  /** Items to address: the reviewer's summary and each open pin. */
  items: readonly string[];
  canRerequest: boolean;
  onRerequest: () => void;
}

const box = copy.reviews.detail.changesBox;

/** A personal checklist for the author after changes were requested. Checks are not shared. */
export function RequestedChanges({ items, canRerequest, onRerequest }: RequestedChangesProps) {
  const [done, setDone] = useState<ReadonlySet<string>>(new Set());
  const toggle = (item: string) =>
    setDone((previous) => {
      const next = new Set(previous);
      if (next.has(item)) next.delete(item);
      else next.add(item);
      return next;
    });

  return (
    <Panel title={box.title}>
      <p className="mb-3 text-xs text-fg-muted">{box.note}</p>
      {items.length ? (
        <ul className="flex flex-col gap-2">
          {items.map((item) => (
            <li key={item}>
              <Checkbox label={item} checked={done.has(item)} onChange={() => toggle(item)} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-fg-muted">{box.none}</p>
      )}
      {canRerequest && (
        <div className="mt-4 flex justify-end">
          <Button variant="primary" onClick={onRerequest}>
            {box.rerequest}
          </Button>
        </div>
      )}
    </Panel>
  );
}
