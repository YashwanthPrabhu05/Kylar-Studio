import { useRef, type KeyboardEvent, type ReactNode } from 'react';
import { panelId, tabId } from '@/lib/a11y';
import { cn } from '@/lib/cn';

export interface TabItem {
  id: string;
  label: string;
  /** Optional trailing element such as a Count. */
  trailing?: ReactNode;
}

type Orientation = 'horizontal' | 'vertical';

const listStyles: Record<Orientation, string> = {
  horizontal: 'flex gap-1 overflow-x-auto border-b border-line',
  vertical: 'flex flex-col gap-0.5 max-md:flex-row max-md:overflow-x-auto max-md:border-b max-md:border-line',
};

const tabStyles: Record<Orientation, string> = {
  horizontal:
    'h-11 border-b-2 border-transparent px-3 aria-selected:border-ink aria-selected:font-semibold aria-selected:text-fg',
  vertical:
    'relative h-8 rounded-control px-3 aria-selected:bg-active aria-selected:font-semibold aria-selected:text-fg max-md:h-10 max-md:rounded-none max-md:border-b-2 max-md:border-transparent max-md:aria-selected:border-ink max-md:aria-selected:bg-transparent',
};

const nextKeys: Record<Orientation, { next: string; previous: string }> = {
  horizontal: { next: 'ArrowRight', previous: 'ArrowLeft' },
  vertical: { next: 'ArrowDown', previous: 'ArrowUp' },
};

interface TabsProps {
  label: string;
  items: readonly TabItem[];
  value: string;
  onChange: (id: string) => void;
  /** Prefix for generated ids; match it on each TabPanel. */
  idPrefix: string;
  orientation?: Orientation;
}

/** WAI-ARIA tabs with roving focus. Render a TabPanel for the selected tab. */
export function Tabs({ label, items, value, onChange, idPrefix, orientation = 'horizontal' }: TabsProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const keys = nextKeys[orientation];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = items.findIndex((item) => item.id === value);
    const target =
      event.key === keys.next ? index + 1
      : event.key === keys.previous ? index - 1
      : event.key === 'Home' ? 0
      : event.key === 'End' ? items.length - 1
      : null;
    if (target === null) return;
    event.preventDefault();
    const nextItem = items[(target + items.length) % items.length];
    if (!nextItem) return;
    onChange(nextItem.id);
    listRef.current?.querySelector<HTMLElement>(`[id="${tabId(idPrefix, nextItem.id)}"]`)?.focus();
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      aria-orientation={orientation}
      onKeyDown={onKeyDown}
      className={listStyles[orientation]}
    >
      {items.map((item) => (
        <button
          key={item.id}
          id={tabId(idPrefix, item.id)}
          type="button"
          role="tab"
          aria-selected={item.id === value}
          aria-controls={panelId(idPrefix, item.id)}
          tabIndex={item.id === value ? 0 : -1}
          onClick={() => onChange(item.id)}
          className={cn(
            'inline-flex items-center gap-2 text-left font-medium whitespace-nowrap text-fg-muted transition-colors duration-(--duration-fast) hover:text-fg',
            tabStyles[orientation],
          )}
        >
          {item.label}
          {item.trailing}
        </button>
      ))}
    </div>
  );
}
