import { memo } from 'react';
import { Link } from 'react-router-dom';
import { formatRelative } from '@/lib/time';
import { IconTile } from '@/components/ui/IconTile';
import { Pill } from '@/components/ui/Pill';
import type { AttentionItem } from '../types';

export const AttentionRow = memo(function AttentionRow({ item }: { item: AttentionItem }) {
  return (
    <li className="grid grid-cols-[2rem_minmax(0,1fr)] items-center gap-x-3 gap-y-2 border-t border-line px-6 py-3.5 first:border-t-0 hover:bg-hover sm:grid-cols-[2rem_minmax(0,1fr)_auto]">
      <IconTile icon={item.icon} tone={item.tone} />
      <span className="min-w-0">
        <Link to={item.to} className="block font-semibold text-accent hover:underline sm:truncate">
          {item.title}
        </Link>
        <span className="block text-xs text-fg-muted sm:truncate">{item.context}</span>
      </span>
      <span className="col-start-2 flex items-center gap-2 sm:col-start-auto sm:flex-col sm:items-end sm:gap-1">
        <span className="text-xs whitespace-nowrap text-fg-muted">{formatRelative(item.at)}</span>
        <Pill tone={item.tone}>{item.pill}</Pill>
      </span>
    </li>
  );
});
