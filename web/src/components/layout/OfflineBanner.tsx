import { copy } from '@/config/copy';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';

interface OfflineBannerProps {
  onRetry: () => void;
}

export function OfflineBanner({ onRetry }: OfflineBannerProps) {
  return (
    <div
      role="alert"
      className="flex items-center justify-between gap-3 border-b border-warning-line bg-warning-soft px-4 py-2 text-sm text-warning"
    >
      <span className="flex items-center gap-2">
        <Icon name="wifi-off" />
        {copy.offline.message}
      </span>
      <Button size="sm" onClick={onRetry}>
        {copy.offline.retry}
      </Button>
    </div>
  );
}
