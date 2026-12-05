import type { PersonRef } from '@/features/members/types';
import { Avatar } from '@/components/ui/Avatar';

/** Avatar followed by a name. */
export function PersonLine({ person }: { person: PersonRef }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-2">
      <Avatar initials={person.initials} tone={person.color} size="sm" />
      <span className="truncate">{person.name}</span>
    </span>
  );
}
