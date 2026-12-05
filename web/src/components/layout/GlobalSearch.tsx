import { useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { copy } from '@/config/copy';
import { useSearchShortcut } from '@/hooks/useSearchShortcut';
import { Icon } from '@/components/ui/Icon';

export function GlobalSearch() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  useSearchShortcut(inputRef);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/projects?q=${encodeURIComponent(trimmed)}` : '/projects');
  };

  return (
    <form
      role="search"
      onSubmit={onSubmit}
      className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-pill border border-line bg-surface pr-2 pl-3.5 text-fg-muted focus-within:border-accent focus-within:ring-3 focus-within:ring-accent/20 md:ml-auto md:max-w-80"
    >
      <Icon name="search" />
      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={copy.topbar.searchPlaceholder}
        aria-label={copy.topbar.searchLabel}
        aria-keyshortcuts="Control+K Meta+K /"
        autoComplete="off"
        className="min-w-0 flex-1 bg-transparent text-fg outline-none placeholder:text-fg-muted"
      />
      <kbd
        aria-hidden="true"
        className="hidden rounded-md border border-line px-1.5 text-xs leading-[18px] font-sans lg:inline"
      >
        {copy.topbar.searchHint}
      </kbd>
    </form>
  );
}
