import { useState, type MouseEvent } from 'react';
import { Button } from '@/components/ui/Button';
import { Panel } from '@/components/ui/Panel';
import { Select } from '@/components/ui/Select';
import { copy } from '@/config/copy';
import { CommentComposer } from '@/features/discussion/components/CommentComposer';
import { cn } from '@/lib/cn';
import type { ReviewScreen, Thread } from '../types';

interface Spot {
  x: number;
  y: number;
}

interface ScreenPreviewProps {
  screens: readonly ReviewScreen[];
  /** Threads that have a pin; those on the chosen screen are drawn. */
  pinned: readonly Thread[];
  /** Whether the current person may add pins. */
  canPin: boolean;
  onAddPin: (screenId: string, spot: Spot, text: string) => Promise<void>;
}

const CENTER: Spot = { x: 50, y: 50 };
const clamp = (value: number) => Math.min(100, Math.max(0, Math.round(value)));

/** A stand-in for the screen with numbered pins; in pin mode a click (or Enter) drops a new one. */
export function ScreenPreview({ screens, pinned, canPin, onAddPin }: ScreenPreviewProps) {
  const detail = copy.reviews.detail;
  const [screenId, setScreenId] = useState(screens[0]?.id ?? '');
  const [pinMode, setPinMode] = useState(false);
  const [spot, setSpot] = useState<Spot | null>(null);
  const screen = screens.find((item) => item.id === screenId) ?? screens[0];
  if (!screen) return null;

  const place = (event: MouseEvent<HTMLButtonElement>) => {
    if (event.detail === 0) {
      setSpot(CENTER); // keyboard activation has no pointer position
      return;
    }
    const box = event.currentTarget.getBoundingClientRect();
    setSpot({ x: clamp(((event.clientX - box.left) / box.width) * 100), y: clamp(((event.clientY - box.top) / box.height) * 100) });
  };
  return (
    <Panel
      title={detail.previewHeading(screen.name, screen.version)}
      action={
        <span className="flex flex-wrap items-center gap-2">
          {screens.length > 1 && (
            <Select
              aria-label={detail.screenSelect}
              value={screen.id}
              options={screens.map((item) => ({ value: item.id, label: item.name }))}
              onChange={(event) => setScreenId(event.target.value)}
            />
          )}
          {canPin && (
            <Button size="sm" aria-pressed={pinMode} icon="pen" onClick={() => setPinMode((on) => !on)}>
              {detail.pinMode}
            </Button>
          )}
        </span>
      }
    >
      <div
        role="group"
        aria-label={screen.name}
        className="relative mx-auto aspect-[9/12] w-full max-w-72 overflow-hidden rounded-panel border border-line bg-surface-muted"
      >
        {pinMode && (
          <button
            type="button"
            aria-label={detail.pinPlaceLabel}
            onClick={place}
            className="absolute inset-0 z-0 cursor-crosshair focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
          />
        )}
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-8 flex flex-col gap-3">
          <i className="block h-3 w-2/5 rounded-sm bg-line-strong/50" />
          <i className="block h-8 rounded-md bg-chip" />
          <i className="block h-8 rounded-md bg-chip" />
          <i className="block h-8 w-3/4 rounded-md bg-chip" />
        </span>
        {pinned
          .filter((thread) => thread.screenId === screen.id)
          .map((thread) => (
            <a
              key={thread.id}
              href={`#thread-${thread.id}`}
              aria-label={detail.pinLabel(thread.pin ?? 0, thread.text)}
              style={{ left: `${thread.x}%`, top: `${thread.y}%` }}
              className={cn(
                'absolute z-10 grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-xs font-semibold text-on-solid',
                thread.resolved ? 'bg-success-solid' : 'bg-accent-solid',
              )}
            >
              {thread.pin}
            </a>
          ))}
        {spot && (
          <span
            aria-hidden="true"
            style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            className="absolute size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-accent"
          />
        )}
      </div>
      {pinMode && !spot && <p className="mt-3 text-center text-xs text-fg-muted">{detail.pinHint}</p>}
      {spot && (
        <div className="mt-4">
          <CommentComposer
            label={detail.pinCommentLabel}
            placeholder={detail.commentPlaceholder}
            submitLabel={detail.pinSave}
            emptyError={detail.pinEmpty}
            onSubmit={async (text) => {
              await onAddPin(screen.id, spot, text);
              setSpot(null);
              setPinMode(false);
            }}
          >
            <Button onClick={() => setSpot(null)}>{detail.cancel}</Button>
          </CommentComposer>
        </div>
      )}
    </Panel>
  );
}
