import { RouterProvider } from 'react-router-dom';
import { ToastProvider } from '@/context/ToastProvider';
import { SessionProvider } from '@/features/session/SessionProvider';
import { router } from './router';

export function App() {
  return (
    <SessionProvider>
      <ToastProvider>
        <RouterProvider router={router} />
      </ToastProvider>
    </SessionProvider>
  );
}
