import { useEffect, useId, useRef, type MouseEvent, type ReactNode } from 'react';
import { copy } from '@/config/copy';
import { IconButton } from './IconButton';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: ReactNode;
  /** Buttons aligned to the end of the dialog. */
  actions?: ReactNode;
}

/**
 * Built on the native <dialog> element: the browser traps focus, makes the page
 * behind it inert, closes on Escape and restores focus to the trigger.
 */
export function Modal({ open, onClose, title, description, children, actions }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // Prefer the field marked data-autofocus over the close button the browser would pick.
      dialog.querySelector<HTMLElement>('[data-autofocus]')?.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    document.body.classList.add('overflow-hidden');
    return () => document.body.classList.remove('overflow-hidden');
  }, [open]);

  const onBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={onBackdropClick}
      className="mx-auto mt-[10vh] mb-auto max-h-[80vh] w-[min(520px,calc(100%-2rem))] animate-pop-in overflow-auto rounded-panel border border-line bg-popover p-0 text-fg shadow-pop backdrop:bg-overlay"
    >
      {open && (
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <h2 id={titleId} className="text-xl leading-7 font-semibold">
              {title}
            </h2>
            <IconButton icon="x" label={copy.common.close} onClick={onClose} className="-mt-2 -mr-2 size-8" />
          </div>
          {description && (
            <p id={descriptionId} className="mt-2 text-fg-muted">
              {description}
            </p>
          )}
          {children && <div className="mt-4">{children}</div>}
          {actions && <div className="mt-6 flex flex-wrap justify-end gap-2">{actions}</div>}
        </div>
      )}
    </dialog>
  );
}
