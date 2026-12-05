import { Suspense, useRef } from 'react';
import { Outlet } from 'react-router-dom';
import { useSidebarSummary } from '@/features/navigation/useSidebarSummary';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { useRouteFocus } from '@/hooks/useRouteFocus';
import { OfflineBanner } from './OfflineBanner';
import { PageFallback } from './PageFallback';
import { Sidebar } from './Sidebar';
import { SkipLink } from './SkipLink';
import { Topbar } from './Topbar';

export function AppShell() {
  const mainRef = useRef<HTMLElement>(null);
  const summary = useSidebarSummary();
  const { online, recheck } = useOnlineStatus();
  useRouteFocus(mainRef);

  return (
    <>
      <SkipLink />
      {!online && <OfflineBanner onRetry={recheck} />}
      <Topbar />
      <div className="flex px-3 pt-4 pb-24 md:gap-10 md:px-6 md:pt-5 md:pb-8">
        <Sidebar summary={summary} />
        <main id="main" ref={mainRef} tabIndex={-1} className="min-w-0 flex-1 animate-page-in outline-none">
          <Suspense fallback={<PageFallback />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </>
  );
}
