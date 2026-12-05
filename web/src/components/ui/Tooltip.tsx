import { cloneElement, useId, type ReactElement } from 'react';

interface TooltipProps {
  content: string;
  /** A single focusable element. It receives `aria-describedby`. */
  children: ReactElement<{ 'aria-describedby'?: string }>;
}

/** Hover and focus hint. Hidden from the layout until shown; never holds essential information. */
export function Tooltip({ content, children }: TooltipProps) {
  const id = useId();
  return (
    <span className="group relative inline-flex">
      {cloneElement(children, { 'aria-describedby': id })}
      <span
        id={id}
        role="tooltip"
        className="pointer-events-none invisible absolute right-0 bottom-[calc(100%+6px)] z-60 w-max max-w-60 rounded-md bg-ink px-2 py-1.5 text-xs leading-4 text-ink-fg opacity-0 transition-opacity duration-(--duration-fast) group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100"
      >
        {content}
      </span>
    </span>
  );
}
