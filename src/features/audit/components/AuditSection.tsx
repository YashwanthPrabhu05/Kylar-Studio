import { useState } from 'react';
import { AsyncView } from '@/components/ui/AsyncView';
import { Avatar } from '@/components/ui/Avatar';
import { Pagination } from '@/components/ui/Pagination';
import { Panel } from '@/components/ui/Panel';
import { Skeleton } from '@/components/ui/Skeleton';
import { Table } from '@/components/ui/Table';
import { copy } from '@/config/copy';
import { formatRelative } from '@/lib/time';
import { useAuditLog } from '../hooks';

const text = copy.settings.audit;
const PER_PAGE = 5;

export function AuditSection() {
  const state = useAuditLog();
  const [page, setPage] = useState(0);
  return (
    <Panel title={text.title} flush>
      <AsyncView state={state} loading={<Skeleton className="m-6 h-40" />}>
        {(entries) => (
          <>
            <Table caption={text.caption}>
              <thead>
                <tr>
                  <th scope="col">{text.columns.who}</th>
                  <th scope="col">{text.columns.what}</th>
                  <th scope="col">{text.columns.when}</th>
                </tr>
              </thead>
              <tbody>
                {entries.slice(page * PER_PAGE, (page + 1) * PER_PAGE).map((entry) => (
                  <tr key={entry.id}>
                    <td>
                      <span className="flex items-center gap-2">
                        <Avatar initials={entry.actor.initials} tone={entry.actor.color} size="sm" />
                        {entry.actor.name}
                      </span>
                    </td>
                    <td>
                      {entry.action} <b className="font-semibold">{entry.target}</b>
                    </td>
                    <td className="whitespace-nowrap text-fg-muted">{formatRelative(entry.at)}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <Pagination page={page} perPage={PER_PAGE} total={entries.length} onChange={setPage} />
          </>
        )}
      </AsyncView>
    </Panel>
  );
}
