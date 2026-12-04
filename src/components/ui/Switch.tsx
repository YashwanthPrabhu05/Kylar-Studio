import { cn } from '@/lib/cn';

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Accessible name describing what the switch controls. */
  label: string;
  disabled?: boolean;
}

export function Switch({ checked, onChange, label, disabled }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative h-6 w-10 shrink-0 rounded-pill border transition-colors duration-(--duration-fast) disabled:opacity-50',
        checked ? 'border-ink bg-ink' : 'border-line-strong bg-chip',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute top-0.5 left-0.5 size-4.5 rounded-full bg-on-solid shadow-pop transition-transform duration-(--duration-fast)',
          checked && 'translate-x-4',
        )}
      />
    </button>
  );
}
