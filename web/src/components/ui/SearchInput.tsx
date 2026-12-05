import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { Icon } from './Icon';

interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Accessible name; placeholders are not labels. */
  label: string;
  wrapperClassName?: string;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(function SearchInput(
  { label, wrapperClassName, className, ...rest },
  ref,
) {
  return (
    <span
      className={cn(
        'flex h-9 min-w-60 items-center gap-2 rounded-pill border border-line-strong bg-surface pr-2 pl-3 text-fg-muted focus-within:border-accent focus-within:outline-2 focus-within:-outline-offset-1 focus-within:outline-accent',
        wrapperClassName,
      )}
    >
      <Icon name="search" />
      <input
        ref={ref}
        type="search"
        aria-label={label}
        autoComplete="off"
        className={cn('min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-fg-muted', className)}
        {...rest}
      />
    </span>
  );
});
