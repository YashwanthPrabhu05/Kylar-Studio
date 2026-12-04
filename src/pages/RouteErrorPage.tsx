import { Button } from '@/components/ui/Button';
import { ErrorState } from '@/components/ui/ErrorState';
import { copy } from '@/config/copy';

/** Router error boundary: a crashed page keeps the shell and offers a reload. */
export default function RouteErrorPage() {
  return (
    <ErrorState title={copy.errors.title} description={copy.errors.body}>
      <Button variant="primary" onClick={() => window.location.reload()}>
        {copy.errors.reload}
      </Button>
    </ErrorState>
  );
}
