import { copy } from '@/config/copy';
import { labelNames, labelTone, type Label } from '@/config/labels';
import { toneStyles } from '@/components/ui/tones';
import { cn } from '@/lib/cn';

interface LabelPickerProps {
  legend: string;
  value: readonly Label[];
  onChange: (value: Label[]) => void;
  /** Subset to offer; defaults to every label. */
  options?: readonly Label[];
}

/** Toggle chips for choosing any number of labels. */
export function LabelPicker({ legend, value, onChange, options = labelNames }: LabelPickerProps) {
  const toggle = (label: Label) => onChange(value.includes(label) ? value.filter((item) => item !== label) : [...value, label]);
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1 font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((label) => {
          const on = value.includes(label);
          return (
            <button
              key={label}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(label)}
              className={cn(
                'h-7 rounded-pill border px-3 text-xs font-medium transition-colors duration-(--duration-fast)',
                on ? cn('border-transparent', toneStyles[labelTone[label]]) : 'border-line-strong bg-surface text-fg-muted hover:text-fg',
              )}
            >
              {copy.labels[label]}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
