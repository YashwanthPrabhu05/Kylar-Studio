import { useNavigate, useParams } from 'react-router-dom';
import { copy } from '@/config/copy';
import { ActivityTab } from '@/features/projects/components/ActivityTab';
import { ProjectDetail, type ProjectTab } from '@/features/projects/components/ProjectDetail';
import { IssuesTab } from '@/features/issues/components/IssuesTab';
import { ReadmeTab } from '@/features/projects/components/ReadmeTab';
import { ProjectReviewsTab } from '@/features/reviews/components/ProjectReviewsTab';
import { ScreensTab } from '@/features/projects/components/ScreensTab';
import NotFoundPage from './NotFoundPage';

const DEFAULT_TAB = 'screens';

/** Tabs on a project page. Adding a tab = adding one entry here. */
const tabs: readonly ProjectTab[] = [
  { id: 'screens', label: copy.projects.detail.tabs.screens, render: (project) => <ScreensTab project={project} /> },
  { id: 'reviews', label: copy.projects.detail.tabs.reviews, render: (project) => <ProjectReviewsTab project={project} /> },
  { id: 'issues', label: copy.projects.detail.tabs.issues, render: (project) => <IssuesTab project={project} /> },
  { id: 'activity', label: copy.projects.detail.tabs.activity, render: (project) => <ActivityTab project={project} /> },
  { id: 'readme', label: copy.projects.detail.tabs.readme, render: (project) => <ReadmeTab project={project} /> },
];

export default function ProjectPage() {
  const { slug, tab = DEFAULT_TAB } = useParams();
  const navigate = useNavigate();
  if (!slug) return <NotFoundPage />;
  return (
    <ProjectDetail
      slug={slug}
      tab={tab}
      tabs={tabs}
      onTabChange={(id) => navigate(id === DEFAULT_TAB ? `/projects/${slug}` : `/projects/${slug}/${id}`)}
    />
  );
}
