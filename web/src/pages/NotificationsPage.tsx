import { PageHeader } from '@/components/layout/PageHeader';
import { copy } from '@/config/copy';
import { NotificationsBrowser } from '@/features/notifications/components/NotificationsBrowser';

export default function NotificationsPage() {
  return (
    <>
      <PageHeader title={copy.notifications.title} subtitle={copy.notifications.subtitle} />
      <NotificationsBrowser />
    </>
  );
}
