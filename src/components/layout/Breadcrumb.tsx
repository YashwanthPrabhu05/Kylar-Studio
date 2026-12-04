import { Link } from 'react-router-dom';
import { copy } from '@/config/copy';
import type { BreadcrumbItem } from '@/hooks/useBreadcrumbs';

interface BreadcrumbProps {
  items: readonly BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  if (items.length === 0) return null;
  return (
    <nav
      aria-label={copy.topbar.breadcrumbLabel}
      className="hidden min-w-0 items-center gap-2 overflow-hidden rounded-pill border border-line bg-surface-muted px-3.5 py-1.5 text-sm text-fg-muted md:flex"
    >
      {items.map((item, index) => {
        const last = index === items.length - 1;
        return (
          <span key={item.label} className="flex min-w-0 items-center gap-2">
            {index > 0 && (
              <span aria-hidden="true" className="text-line-strong">
                /
              </span>
            )}
            {item.to && !last ? (
              <Link to={item.to} className="hover:text-fg">
                {item.label}
              </Link>
            ) : (
              <span aria-current={last ? 'page' : undefined} className={last ? 'truncate font-medium text-fg' : undefined}>
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
