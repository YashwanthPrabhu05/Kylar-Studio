import { AsyncView } from '@/components/ui/AsyncView';
import { Panel } from '@/components/ui/Panel';
import { Pill } from '@/components/ui/Pill';
import { Skeleton } from '@/components/ui/Skeleton';
import { Switch } from '@/components/ui/Switch';
import { copy } from '@/config/copy';
import { usePermission } from '@/features/session/usePermission';
import { useToast } from '@/hooks/useToast';
import { setIntegrationConnected } from '../data';
import { useIntegrations } from '../hooks';

const text = copy.settings.integrations;

export function IntegrationsSection() {
  const state = useIntegrations();
  const canManage = usePermission('manage');
  const toast = useToast();

  return (
    <Panel title={text.title} flush>
      <p className="px-6 pb-3 text-fg-muted">{text.description}</p>
      {!canManage && <p className="px-6 pb-3 text-xs text-fg-muted">{copy.permissions.denied.manage}</p>}
      <AsyncView state={state} loading={<Skeleton className="m-6 h-24" />}>
        {(items) => (
          <ul>
            {items.map((item) => {
              const name = text.names[item.id];
              return (
                <li key={item.id} className="flex items-center justify-between gap-4 border-t border-line px-6 py-4">
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2 font-semibold">
                      {name}
                      <Pill tone={item.connected ? 'success' : 'neutral'}>{item.connected ? text.connected : text.notConnected}</Pill>
                    </p>
                    <p className="text-xs text-fg-muted">{text.descriptions[item.id]}</p>
                  </div>
                  <Switch
                    label={text.switchLabel(name)}
                    checked={item.connected}
                    disabled={!canManage}
                    onChange={async (connected) => {
                      await setIntegrationConnected(item.id, connected);
                      toast({ message: connected ? text.toasts.connected(name) : text.toasts.disconnected(name) });
                    }}
                  />
                </li>
              );
            })}
          </ul>
        )}
      </AsyncView>
    </Panel>
  );
}
