import { Link } from 'react-router-dom';
import { copy } from '@/config/copy';
import { usePermission } from '@/features/session/usePermission';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Tooltip } from '@/components/ui/Tooltip';
import { buttonStyles } from '@/components/ui/buttonStyles';

/** Header action that opens the new-project dialog. Disabled with an explanation for roles that can't create. */
export function NewProjectButton() {
  const allowed = usePermission('create_project');
  if (allowed) {
    return (
      <Link to="/projects?new=1" className={buttonStyles({ variant: 'primary' })}>
        <Icon name="plus" />
        {copy.projects.newProject}
      </Link>
    );
  }
  return (
    <Tooltip content={copy.permissions.denied.create_project}>
      <Button variant="primary" icon="plus" aria-disabled="true">
        {copy.projects.newProject}
      </Button>
    </Tooltip>
  );
}
