import { Link } from 'react-router-dom';
import { ErrorState } from '@/components/ui/ErrorState';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { copy } from '@/config/copy';

export function ReviewForbidden() {
  const text = copy.reviews.detail.forbidden;
  return (
    <ErrorState title={text.title} description={text.body}>
      <Link to="/" className={buttonStyles({ variant: 'primary' })}>
        {text.back}
      </Link>
    </ErrorState>
  );
}
