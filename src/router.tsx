import { lazy } from 'react';
import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { navigation } from '@/config/navigation';
import RouteErrorPage from '@/pages/RouteErrorPage';

const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

const pageRoutes: RouteObject[] = navigation.map(({ path, component: Page }) =>
  path === '/' ? { index: true, element: <Page /> } : { path: path.slice(1), element: <Page /> },
);

/** Routes are generated from config/navigation.ts; add pages there. */
export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      {
        errorElement: <RouteErrorPage />,
        children: [...pageRoutes, { path: '*', element: <NotFoundPage /> }],
      },
    ],
  },
]);
