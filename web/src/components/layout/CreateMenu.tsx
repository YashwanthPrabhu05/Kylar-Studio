import { useNavigate } from 'react-router-dom';
import { copy } from '@/config/copy';
import { createActions } from '@/config/navigation';
import { Icon } from '@/components/ui/Icon';
import { Menu, type MenuEntry } from '@/components/ui/Menu';
import { buttonStyles } from '@/components/ui/buttonStyles';

/** The sidebar's primary action. A floating button on mobile. */
export function CreateMenu() {
  const navigate = useNavigate();
  const entries: MenuEntry[] = createActions.map((action) => ({
    kind: 'item',
    id: action.id,
    label: action.label,
    icon: action.icon,
    onSelect: () => navigate(action.path),
  }));

  return (
    <Menu
      label={copy.createMenu.label}
      trigger={
        <>
          <Icon name="pen" />
          {copy.createMenu.trigger}
        </>
      }
      triggerClassName={buttonStyles({
        variant: 'primary',
        size: 'lg',
        className: 'w-full rounded-pill px-4 shadow-pop max-md:h-11 md:shadow-none',
      })}
      entries={entries}
      placement="below-start"
      className="fixed right-4 bottom-[calc(var(--tabbar-height)+0.75rem)] z-40 md:relative md:inset-auto md:mb-3"
      panelClassName="w-56 max-md:top-auto max-md:right-0 max-md:bottom-[calc(100%+8px)] max-md:left-auto md:w-full"
    />
  );
}
