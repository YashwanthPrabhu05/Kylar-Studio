import { Link } from 'react-router-dom';
import { copy } from '@/config/copy';
import { usePermission } from '@/features/session/usePermission';
import { Icon } from '@/components/ui/Icon';
import { Tooltip } from '@/components/ui/Tooltip';

const cardStyles =
  'flex min-h-48 w-full flex-col items-center justify-center gap-2 rounded-card border border-dashed border-line-strong p-6 text-center text-fg-muted';

/** Dashed "create" tile shown after the last project card. */
export function NewProjectCard() {
  const allowed = usePermission('create_project');
  const content = (
    <>
      <Icon name="plus" size="lg" />
      <b className="font-semibold text-fg">{copy.projects.newCardTitle}</b>
      <span>{copy.projects.newCardBody}</span>
    </>
  );
  return (
    <li className="flex">
      {allowed ? (
        <Link to="/projects?new=1" className={`${cardStyles} hover:border-accent hover:bg-surface-muted hover:text-accent`}>
          {content}
        </Link>
      ) : (
        <Tooltip content={copy.permissions.denied.create_project}>
          <button type="button" aria-disabled="true" className={`${cardStyles} opacity-55`}>
            {content}
          </button>
        </Tooltip>
      )}
    </li>
  );
}
