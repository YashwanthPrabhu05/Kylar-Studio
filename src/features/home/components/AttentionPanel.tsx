import { copy } from '@/config/copy';
import { useSession } from '@/features/session/useSession';
import { AsyncView } from '@/components/ui/AsyncView';
import { Count } from '@/components/ui/Count';
import { EmptyState } from '@/components/ui/EmptyState';
import { Panel } from '@/components/ui/Panel';
import { Skeleton } from '@/components/ui/Skeleton';
import { useAttentionItems } from '../hooks';
import { AttentionRow } from './AttentionRow';

export function AttentionPanel() {
  const { role } = useSession();
  const state = useAttentionItems(role);
  return (
    <AsyncView state={state} loading={<Skeleton className="h-56 rounded-panel" />}>
      {(items) => (
        <Panel
          title={copy.home.attention.title}
          action={<Count value={items.length} label={copy.home.attention.countLabel(items.length)} />}
          flush
        >
          {items.length ? (
            <ul>
              {items.map((item) => (
                <AttentionRow key={item.id} item={item} />
              ))}
            </ul>
          ) : (
            <EmptyState title={copy.home.attention.emptyTitle} description={copy.home.attention.emptyBody} />
          )}
        </Panel>
      )}
    </AsyncView>
  );
}
