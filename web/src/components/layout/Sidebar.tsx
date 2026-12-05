import type { SidebarSummaryState } from '@/features/navigation/useSidebarSummary';
import { CreateMenu } from './CreateMenu';
import { SidebarNav } from './SidebarNav';
import { SidebarStarred } from './SidebarStarred';

interface SidebarProps {
  summary: SidebarSummaryState;
}

export function Sidebar({ summary }: SidebarProps) {
  return (
    <aside className="md:sticky md:top-[calc(var(--topbar-height)+1rem)] md:max-h-[calc(100vh-var(--topbar-height)-2rem)] md:w-(--sidebar-width) md:shrink-0 md:self-start md:overflow-y-auto md:pb-2">
      <CreateMenu />
      <SidebarNav counts={summary.status === 'success' ? summary.data.counts : undefined} />
      <SidebarStarred summary={summary} />
    </aside>
  );
}
