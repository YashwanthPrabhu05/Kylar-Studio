import { Panel } from '@/components/ui/Panel';
import type { ProjectView } from '../filters';
import type { Project } from '../types';
import { NewProjectCard } from './NewProjectCard';
import { ProjectCard } from './ProjectCard';
import { ProjectRow } from './ProjectRow';

interface ProjectListProps {
  projects: readonly Project[];
  view: ProjectView;
  onToggleStar: (project: Project) => void;
  /** Append the dashed "New project" tile (grid view only). */
  showNewCard?: boolean;
}

export function ProjectList({ projects, view, onToggleStar, showNewCard }: ProjectListProps) {
  if (view === 'list') {
    return (
      <Panel flush>
        <ul>
          {projects.map((project) => (
            <ProjectRow key={project.id} project={project} onToggleStar={onToggleStar} />
          ))}
        </ul>
      </Panel>
    );
  }
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} onToggleStar={onToggleStar} />
      ))}
      {showNewCard && <NewProjectCard />}
    </ul>
  );
}
