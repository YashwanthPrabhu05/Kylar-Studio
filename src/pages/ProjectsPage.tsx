import { PageHeader } from '@/components/layout/PageHeader';
import { copy } from '@/config/copy';
import { NewProjectButton } from '@/features/projects/components/NewProjectButton';
import { NewProjectDialog } from '@/features/projects/components/NewProjectDialog';
import { ProjectsBrowser } from '@/features/projects/components/ProjectsBrowser';

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title={copy.projects.title} actions={<NewProjectButton />} />
      <ProjectsBrowser />
      <NewProjectDialog />
    </>
  );
}
