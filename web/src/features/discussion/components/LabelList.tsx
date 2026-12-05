import type { Label } from '@/config/labels';
import { LabelChip } from './LabelChip';

export function LabelList({ labels }: { labels: readonly Label[] }) {
  if (!labels.length) return null;
  return (
    <ul className="flex flex-wrap gap-1.5">
      {labels.map((label) => (
        <li key={label}>
          <LabelChip label={label} />
        </li>
      ))}
    </ul>
  );
}
