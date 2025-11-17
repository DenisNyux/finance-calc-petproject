import { createBrowserRouter, Outlet } from 'react-router-dom';
import { Layout } from '@/app/layout';
import { HomePage, ComponentsPage } from '@/pages';

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Layout>
        <Outlet />
      </Layout>
    ),
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'components',
        element: <ComponentsPage />,
      },
    ],
  },
]);

