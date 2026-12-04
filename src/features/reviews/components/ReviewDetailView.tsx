import { useNavigate } from 'react-router-dom';
import { AsyncView } from '@/components/ui/AsyncView';
import { Skeleton } from '@/components/ui/Skeleton';
import { TabPanel } from '@/components/ui/TabPanel';
import { Tabs } from '@/components/ui/Tabs';
import { copy } from '@/config/copy';
import NotFoundPage from '@/pages/NotFoundPage';
import { canView } from '../access';
import { useActor, useReviewDetail } from '../hooks';
import { ReviewChangesTab } from './ReviewChangesTab';
import { ReviewConversation } from './ReviewConversation';
import { ReviewForbidden } from './ReviewForbidden';
import { ReviewHeader } from './ReviewHeader';
import { ReviewScreensTab } from './ReviewScreensTab';
import { ReviewSidebar } from './ReviewSidebar';

type Section = keyof typeof copy.reviews.detail.tabs;

const ID_PREFIX = 'review';
const DEFAULT_SECTION: Section = 'conversation';
const sections = Object.keys(copy.reviews.detail.tabs) as Section[];
const items = sections.map((id) => ({ id, label: copy.reviews.detail.tabs[id] }));

interface ReviewDetailViewProps {
  slug: string;
  number: number;
  section: string;
}

export function ReviewDetailView({ slug, number, section }: ReviewDetailViewProps) {
  const state = useReviewDetail(slug, number);
  const actor = useActor();
  const navigate = useNavigate();
  const active = sections.find((id) => id === section);

  return (
    <AsyncView
      state={state}
      loading={
        <div role="status" aria-busy="true" className="flex flex-col gap-4">
          <Skeleton className="h-10 w-96 max-w-full" />
          <Skeleton className="h-72 rounded-panel" />
        </div>
      }
    >
      {(data) => {
        if (!data || !active) return <NotFoundPage />;
        if (!canView(actor, data.review)) return <ReviewForbidden />;
        const { review } = data;
        return (
          <>
            <ReviewHeader review={review} />
            <Tabs
              label={copy.reviews.detail.tabsLabel}
              items={items}
              value={active}
              idPrefix={ID_PREFIX}
              onChange={(id) =>
                navigate(`/projects/${slug}/reviews/${number}${id === DEFAULT_SECTION ? '' : `/${id}`}`)
              }
            />
            <div className="mt-5 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
              <TabPanel idPrefix={ID_PREFIX} tab={active}>
                {active === 'conversation' && <ReviewConversation data={data} />}
                {active === 'screens' && <ReviewScreensTab review={review} />}
                {active === 'changes' && <ReviewChangesTab review={review} />}
              </TabPanel>
              <ReviewSidebar review={review} />
            </div>
          </>
        );
      }}
    </AsyncView>
  );
}
