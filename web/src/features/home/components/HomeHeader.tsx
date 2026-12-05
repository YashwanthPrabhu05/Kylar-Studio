import { copy } from '@/config/copy';
import { useSession } from '@/features/session/useSession';
import { dayPartOf } from '@/lib/time';
import { useAttentionItems } from '../hooks';

export function HomeHeader() {
  const { user, role } = useSession();
  const attention = useAttentionItems(role);
  const greeting = copy.home.greeting[dayPartOf(new Date().getHours())];
  const firstName = user?.name.split(' ')[0] ?? '';

  return (
    <div className="mb-6">
      <h1 className="text-[28px] leading-9 font-semibold tracking-tight md:text-[32px] md:leading-10">
        {copy.home.title(greeting, firstName)}
      </h1>
      <p className="mt-1 min-h-5 text-fg-muted">
        {attention.status === 'success' && copy.home.subtitle[role](attention.data.length)}
      </p>
    </div>
  );
}
