import { memo } from 'react';
import { Link } from 'react-router-dom';
import { copy } from '@/config/copy';
import { statusMeta } from '@/config/status';
import { formatRelative } from '@/lib/time';
import { Badge } from '@/components/ui/Badge';
import { Pill } from '@/components/ui/Pill';
import { sourceMeta } from '../sources';
import type { Project } from '../types';
import { ProjectThumbnails } from './ProjectThumbnails';
import { StarButton } from './StarButton';

interface ProjectCardProps {
  project: Project;
  onToggleStar: (project: Project) => void;
}

export const ProjectCard = memo(function ProjectCard({ project, onToggleStar }: ProjectCardProps) {
  const status = statusMeta[project.status];
  const source = sourceMeta[project.source];
  return (
    <li className="relative flex flex-col overflow-hidden rounded-card border border-line bg-surface transition-[border-color,transform,box-shadow] duration-(--duration-fast) hover:-translate-y-0.5 hover:border-accent hover:shadow-pop focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent">
      <ProjectThumbnails />
      <div className="flex flex-col gap-2 px-4 pt-3 pb-4">
        <div className="flex items-center justify-between gap-2">
          <Link
            to={`/projects/${project.slug}`}
            className="truncate font-semibold text-accent outline-none after:absolute after:inset-0"
          >
            {project.name}
          </Link>
          <StarButton name={project.name} starred={project.starred} onToggle={() => onToggleStar(project)} />
        </div>
        <p className="flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span>{copy.projects.screenCount(project.screenCount)}</span>
          <span aria-hidden="true">·</span>
          <span>{copy.projects.updated(formatRelative(project.updatedAt))}</span>
        </p>
        <div className="mt-1 flex items-center justify-between gap-2">
          <Badge icon={source.icon}>{source.label}</Badge>
          <Pill tone={status.tone}>{status.label}</Pill>
        </div>
      </div>
    </li>
  );
});
