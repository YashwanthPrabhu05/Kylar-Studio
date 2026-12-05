import { Link } from 'react-router-dom';
import { copy } from '@/config/copy';
import { NotificationsMenu } from '@/features/notifications/components/NotificationsMenu';
import { useBreadcrumbs } from '@/hooks/useBreadcrumbs';
import logo from '@/assets/logo.png';
import { AccountMenu } from './AccountMenu';
import { Breadcrumb } from './Breadcrumb';
import { GlobalSearch } from './GlobalSearch';
import { ThemeToggle } from './ThemeToggle';

export function Topbar() {
  const breadcrumbs = useBreadcrumbs();
  return (
    <header className="sticky top-0 z-30 flex h-(--topbar-height-mobile) items-center gap-3 border-b border-line bg-canvas px-3 md:h-(--topbar-height) md:gap-4 md:px-6">
      <Link to="/" aria-label={copy.app.homeLabel} className="hidden w-(--sidebar-width) shrink-0 md:block">
        <img src={logo} alt={copy.app.logoAlt} className="h-7.5 w-auto dark:invert" />
      </Link>
      <Breadcrumb items={breadcrumbs} />
      <GlobalSearch />
      <div className="flex shrink-0 items-center gap-1">
        <NotificationsMenu />
        <ThemeToggle />
        <AccountMenu />
      </div>
    </header>
  );
}
