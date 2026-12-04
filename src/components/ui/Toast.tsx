import { copy } from '@/config/copy';
import { Icon } from './Icon';

interface ToastProps {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss: () => void;
}

/** One transient message, with an optional action such as Undo. */
export function Toast({ message, actionLabel, onAction, onDismiss }: ToastProps) {
  return (
    <div className="pointer-events-auto flex animate-pop-in items-center gap-3 rounded-control bg-ink px-4 py-2 text-ink-fg shadow-pop">
      <span>{message}</span>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="rounded-pill border border-current/50 px-3 py-0.5 font-medium hover:bg-ink-fg/15"
        >
          {actionLabel}
        </button>
      )}
      <button
        type="button"
        aria-label={copy.common.dismissNotification}
        onClick={onDismiss}
        className="-mr-1 inline-flex size-6 items-center justify-center rounded-full hover:bg-ink-fg/15"
      >
        <Icon name="x" size="sm" />
      </button>
    </div>
  );
}
