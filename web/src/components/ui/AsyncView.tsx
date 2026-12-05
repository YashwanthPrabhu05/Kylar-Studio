import type { ReactNode } from 'react';
import { copy } from '@/config/copy';
import type { AsyncState } from '@/hooks/useAsync';
import { OfflineError } from '@/lib/errors';
import { Button } from './Button';
import { ErrorState } from './ErrorState';

type AsyncViewState<T> = AsyncState<T> & { reload: () => void };

interface AsyncViewProps<T> {
  state: AsyncViewState<T>;
  /** Skeleton shown while loading. */
  loading: ReactNode;
  /** Rendered with the loaded data. */
  children: (data: T) => ReactNode;
}

/** Renders the loading, error (including offline) and success states of a fetch hook. */
export function AsyncView<T>({ state, loading, children }: AsyncViewProps<T>) {
  if (state.status === 'loading') return <>{loading}</>;
  if (state.status === 'error') {
    const offline = state.error instanceof OfflineError;
    return (
      <ErrorState
        title={offline ? copy.load.offlineTitle : copy.load.errorTitle}
        description={offline ? copy.load.offlineBody : copy.load.errorBody}
      >
        <Button onClick={state.reload}>{copy.load.retry}</Button>
      </ErrorState>
    );
  }
  return <>{children(state.data)}</>;
}
