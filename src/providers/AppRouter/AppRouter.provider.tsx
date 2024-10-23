import { RouterProvider } from 'react-router-dom';
import { router } from './router';

export const AppRouterProvider: React.FC = () => {
  return <RouterProvider router={router} />;
};
