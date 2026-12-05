import { Link } from 'react-router-dom';
import { ErrorState } from '@/components/ui/ErrorState';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { copy } from '@/config/copy';

export default function NotFoundPage() {
  return (
    <ErrorState title={copy.errors.notFoundTitle} description={copy.errors.notFoundBody}>
      <Link to="/" className={buttonStyles({ variant: 'primary' })}>
        {copy.errors.backHome}
      </Link>
    </ErrorState>
  );
}
