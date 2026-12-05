import { useCallback } from 'react';
import { AsyncView } from '@/components/ui/AsyncView';
import { Button } from '@/components/ui/Button';
import { Count } from '@/components/ui/Count';
import { EmptyState } from '@/components/ui/EmptyState';
import { Panel } from '@/components/ui/Panel';
import { Skeleton } from '@/components/ui/Skeleton';
import { TabPanel } from '@/components/ui/TabPanel';
import { Tabs } from '@/components/ui/Tabs';
import { copy } from '@/config/copy';
import { useUrlFilters } from '@/hooks/useUrlFilters';
import { filterNotifications, groupByDay, notificationTabs, type NotificationTab } from '../filters';
import { useNotificationActions, useNotifications } from '../hooks';
import type { AppNotification } from '../types';
import { NotificationRow } from './NotificationRow';

const ID_PREFIX = 'notifications';
const defaults: { [key: string]: string; tab: NotificationTab } = { tab: 'all' };
const allowed = { tab: notificationTabs };

export function NotificationsBrowser() {
  const state = useNotifications();
  const actions = useNotificationActions();
  const { filters, update } = useUrlFilters(defaults, allowed, ['tab']);
  const open = useCallback((item: AppNotification) => void (item.read || actions.markRead(item.id)), [actions]);
  const unread = state.status === 'success' ? state.data.filter((item) => !item.read).length : 0;

  const items = notificationTabs.map((id) => ({
    id,
    label: copy.notifications.tabs[id],
    trailing: id === 'unread' && unread > 0 ? <Count value={unread} /> : undefined,
  }));

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <Tabs
          label={copy.notifications.tabsLabel}
          items={items}
          value={filters.tab}
          onChange={(tab) => update({ tab: tab as NotificationTab })}
          idPrefix={ID_PREFIX}
        />
        <Button size="sm" disabled={unread === 0} onClick={() => actions.markAllRead()}>
          {copy.notifications.markAllRead}
        </Button>
      </div>
      <TabPanel idPrefix={ID_PREFIX} tab={filters.tab}>
        <div aria-live="polite" className="mt-4">
          <AsyncView state={state} loading={<Skeleton className="h-64 rounded-panel" />}>
            {(all) => {
              const groups = groupByDay(filterNotifications(all, filters.tab));
              if (!groups.length) {
                return (
                  <Panel>
                    <EmptyState title={copy.notifications.emptyTitle[filters.tab]} description={copy.notifications.emptyBody} />
                  </Panel>
                );
              }
              return (
                <div className="flex flex-col gap-5">
                  {groups.map(({ group, items: rows }) => (
                    <Panel key={group} title={copy.notifications.groups[group]} flush>
                      <ul>
                        {rows.map((item) => (
                          <NotificationRow key={item.id} item={item} onOpen={open} />
                        ))}
                      </ul>
                    </Panel>
                  ))}
                </div>
              );
            }}
          </AsyncView>
        </div>
      </TabPanel>
    </>
  );
}
