import { memo } from 'react';
import { Link } from 'react-router-dom';
import { copy } from '@/config/copy';
import { statusMeta } from '@/config/status';
import { formatRelative } from '@/lib/time';
import { Badge } from '@/components/ui/Badge';
import { Pill } from '@/components/ui/Pill';
import { sourceMeta } from '../sources';
import type { Project } from '../types';
import { StarButton } from './StarButton';

interface ProjectRowProps {
  project: Project;
  onToggleStar: (project: Project) => void;
}

export const ProjectRow = memo(function ProjectRow({ project, onToggleStar }: ProjectRowProps) {
  const status = statusMeta[project.status];
  return (
    <li className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line px-6 py-3.5 first:border-t-0 hover:bg-hover">
      <span className="flex min-w-0 flex-wrap items-center gap-3">
        <StarButton name={project.name} starred={project.starred} onToggle={() => onToggleStar(project)} />
        <Link to={`/projects/${project.slug}`} className="truncate font-semibold text-accent hover:underline">
          {project.name}
        </Link>
        <Badge>{sourceMeta[project.source].label}</Badge>
        <Pill tone={status.tone}>{status.label}</Pill>
      </span>
      <span className="text-xs text-fg-muted">
        {copy.projects.screenCount(project.screenCount)} · {copy.projects.updated(formatRelative(project.updatedAt))}
      </span>
    </li>
  );
});
