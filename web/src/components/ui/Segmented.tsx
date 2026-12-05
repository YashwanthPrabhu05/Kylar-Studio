import { cn } from '@/lib/cn';
import { Icon } from './Icon';
import type { IconName } from './iconPaths';

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  icon?: IconName;
  /** Show only the icon; `label` becomes the accessible name. */
  iconOnly?: boolean;
}

interface SegmentedProps<T extends string> {
  /** Names the group, e.g. "Filter projects". */
  label: string;
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

/** Toggle-button group for choosing one view or filter. */
export function Segmented<T extends string>({ label, options, value, onChange, className }: SegmentedProps<T>) {
  return (
    <div role="group" aria-label={label} className={cn('inline-flex gap-0.5 rounded-control bg-neutral-soft p-0.75', className)}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          aria-label={option.iconOnly ? option.label : undefined}
          onClick={() => onChange(option.value)}
          className={cn(
            'inline-flex h-7.5 items-center gap-1 rounded-[9px] px-3 text-xs font-medium transition-colors duration-(--duration-fast)',
            option.value === value ? 'bg-surface text-fg shadow-pop' : 'text-fg-muted hover:text-fg',
          )}
        >
          {option.icon && <Icon name={option.icon} />}
          {!option.iconOnly && option.label}
        </button>
      ))}
    </div>
  );
}
