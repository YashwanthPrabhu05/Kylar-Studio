import { copy } from '@/config/copy';
import { ActivityHeatmap } from '@/features/home/components/ActivityHeatmap';
import { AttentionPanel } from '@/features/home/components/AttentionPanel';
import { HomeHeader } from '@/features/home/components/HomeHeader';
import { LatestReleases } from '@/features/home/components/LatestReleases';
import { RecentActivity } from '@/features/home/components/RecentActivity';
import { TeamCard } from '@/features/home/components/TeamCard';
import { YourProjects } from '@/features/home/components/YourProjects';

export default function HomePage() {
  return (
    <>
      <HomeHeader />
      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,7fr)_minmax(0,3fr)]">
        <div className="flex min-w-0 flex-col gap-4">
          <ActivityHeatmap />
          <AttentionPanel />
          <YourProjects />
        </div>
        <aside aria-label={copy.home.activity.asideLabel} className="flex min-w-0 flex-col gap-4">
          <RecentActivity />
          <LatestReleases />
          <TeamCard />
        </aside>
      </div>
    </>
  );
}
