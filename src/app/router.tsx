import { createBrowserRouter } from 'react-router-dom';
import HomePage from '../features/home/HomePage';
import LinksPage from '../features/links/LinksPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/links',
    element: <LinksPage />,
  },
]);