import { Pill } from '@/components/ui/Pill';
import { copy } from '@/config/copy';
import { labelTone, type Label } from '@/config/labels';

export function LabelChip({ label }: { label: Label }) {
  return <Pill tone={labelTone[label]}>{copy.labels[label]}</Pill>;
}
