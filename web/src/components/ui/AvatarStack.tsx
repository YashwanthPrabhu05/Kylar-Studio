import { copy } from '@/config/copy';
import { Avatar, type AvatarTone } from './Avatar';

export interface StackedPerson {
  id: string;
  initials: string;
  tone?: AvatarTone;
}

interface AvatarStackProps {
  people: readonly StackedPerson[];
  /** Avatars shown before collapsing the rest into "+N". */
  max?: number;
}

export function AvatarStack({ people, max = 5 }: AvatarStackProps) {
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  return (
    <div role="img" aria-label={copy.avatarStack.label(people.length)} className="flex items-center pl-2">
      {shown.map((person) => (
        <Avatar key={person.id} initials={person.initials} tone={person.tone} className="-ml-2 ring-2 ring-surface" />
      ))}
      {rest > 0 && <Avatar initials={`+${rest}`} tone="gray" className="-ml-2 ring-2 ring-surface" />}
    </div>
  );
}
