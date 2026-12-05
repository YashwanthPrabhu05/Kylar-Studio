import { copy } from '@/config/copy';
import { statusMeta } from '@/config/status';
import { Badge } from '@/components/ui/Badge';
import { Pill } from '@/components/ui/Pill';
import { sourceMeta } from '../sources';
import type { Project } from '../types';
import { StarButton } from './StarButton';

interface ProjectHeaderProps {
  project: Project;
  onToggleStar: (project: Project) => void;
}

export function ProjectHeader({ project, onToggleStar }: ProjectHeaderProps) {
  const status = statusMeta[project.status];
  const source = sourceMeta[project.source];
  return (
    <header>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-[28px] leading-9 font-semibold tracking-tight">{project.name}</h1>
        <StarButton name={project.name} starred={project.starred} onToggle={() => onToggleStar(project)} />
        {project.isPrivate && <Badge icon="lock">{copy.projects.privateLabel}</Badge>}
        <Pill tone={status.tone}>{status.label}</Pill>
        <Badge icon={source.icon}>{source.label}</Badge>
      </div>
      <p className="mt-1 text-fg-muted">{project.description}</p>
    </header>
  );
}
