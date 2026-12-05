import { copy } from '@/config/copy';
import { cn } from '@/lib/cn';
import { buttonStyles } from './buttonStyles';

interface PaginationProps {
  /** Zero-based current page. */
  page: number;
  perPage: number;
  total: number;
  onChange: (page: number) => void;
}

export function Pagination({ page, perPage, total, onChange }: PaginationProps) {
  const pageCount = Math.max(1, Math.ceil(total / perPage));
  const from = total === 0 ? 0 : page * perPage + 1;
  const to = Math.min(total, (page + 1) * perPage);
  const pages = Array.from({ length: pageCount }, (_, index) => index);

  return (
    <nav
      aria-label={copy.pagination.label}
      className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-3"
    >
      <span className="text-xs text-fg-muted" aria-live="polite">
        {copy.pagination.range(from, to, total)}
      </span>
      <div className="flex flex-wrap gap-1">
        <button
          type="button"
          disabled={page === 0}
          onClick={() => onChange(page - 1)}
          className={buttonStyles({ size: 'sm' })}
        >
          {copy.pagination.previous}
        </button>
        {pages.map((index) => (
          <button
            key={index}
            type="button"
            aria-label={copy.pagination.page(index + 1)}
            aria-current={index === page ? 'page' : undefined}
            onClick={() => onChange(index)}
            className={cn(
              buttonStyles({ size: 'sm', className: 'min-w-8 px-0' }),
              index === page && 'border-ink bg-ink text-ink-fg hover:bg-ink',
            )}
          >
            {index + 1}
          </button>
        ))}
        <button
          type="button"
          disabled={page >= pageCount - 1}
          onClick={() => onChange(page + 1)}
          className={buttonStyles({ size: 'sm' })}
        >
          {copy.pagination.next}
        </button>
      </div>
    </nav>
  );
}
