import { copy } from '@/config/copy';
import { Toast } from './Toast';

export interface ToastItem {
  id: number;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface ToastViewportProps {
  toasts: readonly ToastItem[];
  onDismiss: (id: number) => void;
}

/** Always-mounted live region so screen readers announce new toasts. */
export function ToastViewport({ toasts, onDismiss }: ToastViewportProps) {
  return (
    <div
      role="region"
      aria-live="polite"
      aria-label={copy.common.notifications}
      className="pointer-events-none fixed bottom-[calc(var(--tabbar-height)+1rem)] left-1/2 z-90 flex max-w-[calc(100vw-2rem)] -translate-x-1/2 flex-col items-center gap-2 md:bottom-6"
    >
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          actionLabel={toast.actionLabel}
          onAction={toast.onAction}
          onDismiss={() => onDismiss(toast.id)}
        />
      ))}
    </div>
  );
}
