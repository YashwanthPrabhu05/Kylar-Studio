import { copy } from '@/config/copy';
import { EmptyState } from '@/components/ui/EmptyState';
import { Markdown } from '@/components/ui/Markdown';
import { Panel } from '@/components/ui/Panel';
import type { Project } from '../types';

export function ReadmeTab({ project }: { project: Project }) {
  return (
    <Panel>
      {project.readme ? <Markdown source={project.readme} /> : <EmptyState title={copy.projects.detail.readmeEmpty} />}
    </Panel>
  );
}
