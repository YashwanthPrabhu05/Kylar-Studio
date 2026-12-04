import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { useDismiss } from '@/hooks/useDismiss';
import { cn } from '@/lib/cn';
import { Icon } from './Icon';
import type { IconName } from './iconPaths';

export type MenuEntry =
  | { kind: 'item'; id: string; label: string; icon?: IconName; checked?: boolean; onSelect: () => void }
  | { kind: 'heading'; id: string; label: string }
  | { kind: 'separator'; id: string };

type Placement = 'below-end' | 'below-start' | 'above-end';

const placementClass: Record<Placement, string> = {
  'below-end': 'top-[calc(100%+8px)] right-0 origin-top-right',
  'below-start': 'top-[calc(100%+8px)] left-0 origin-top-left',
  'above-end': 'bottom-[calc(100%+8px)] right-0 origin-bottom-right',
};

interface MenuProps {
  /** Accessible name of the trigger button and of the menu. */
  label: string;
  trigger: ReactNode;
  triggerClassName?: string;
  entries: readonly MenuEntry[];
  placement?: Placement;
  /** Class for the wrapper element (positioning context). */
  className?: string;
  /** Class for the floating panel, e.g. to set its width. */
  panelClassName?: string;
}

export function Menu({
  label,
  trigger,
  triggerClassName,
  entries,
  placement = 'below-end',
  className,
  panelClassName,
}: MenuProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const isRadioMenu = entries.some((entry) => entry.kind === 'item' && entry.checked !== undefined);

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  }, []);

  useDismiss(wrapperRef, open, useCallback(() => close(true), [close]));

  const items = (): HTMLElement[] =>
    Array.from(panelRef.current?.querySelectorAll<HTMLElement>('[role^="menuitem"]') ?? []);

  useEffect(() => {
    if (!open) return;
    const all = items();
    (all.find((el) => el.getAttribute('aria-checked') === 'true') ?? all[0])?.focus();
  }, [open]);

  const onPanelKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const all = items();
    const index = all.indexOf(document.activeElement as HTMLElement);
    const move = (to: number) => {
      event.preventDefault();
      all[(to + all.length) % all.length]?.focus();
    };
    if (event.key === 'ArrowDown') move(index + 1);
    else if (event.key === 'ArrowUp') move(index - 1);
    else if (event.key === 'Home') move(0);
    else if (event.key === 'End') move(all.length - 1);
    else if (event.key === 'Tab') close(false);
  };

  return (
    <div ref={wrapperRef} className={className ?? 'relative'}>
      <button
        ref={triggerRef}
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        className={triggerClassName}
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' && !open) {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        {trigger}
      </button>
      {open && (
        <div
          ref={panelRef}
          id={menuId}
          role="menu"
          aria-label={label}
          onKeyDown={onPanelKeyDown}
          className={cn(
            'absolute z-50 min-w-56 animate-pop-in rounded-card border border-line bg-popover p-1.5 text-[13px] leading-[18px] shadow-menu',
            placementClass[placement],
            panelClassName,
          )}
        >
          {entries.map((entry) => {
            if (entry.kind === 'separator') return <hr key={entry.id} className="my-1.5 border-line" />;
            if (entry.kind === 'heading') {
              return (
                <div key={entry.id} role="presentation" className="px-2 pt-2 pb-1 text-xs font-medium text-fg-muted">
                  {entry.label}
                </div>
              );
            }
            return (
              <button
                key={entry.id}
                type="button"
                role={isRadioMenu ? 'menuitemradio' : 'menuitem'}
                aria-checked={isRadioMenu ? Boolean(entry.checked) : undefined}
                tabIndex={-1}
                onClick={() => {
                  close(true);
                  entry.onSelect();
                }}
                className={cn(
                  'flex min-h-8 w-full items-center gap-2 rounded-md px-2 text-left text-fg outline-none hover:bg-hover focus-visible:bg-hover focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset',
                  entry.checked && 'font-semibold',
                )}
              >
                {isRadioMenu && (
                  <span className="inline-flex size-4 shrink-0 items-center justify-center">
                    {entry.checked && <Icon name="check" />}
                  </span>
                )}
                {entry.icon && <Icon name={entry.icon} />}
                {entry.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
