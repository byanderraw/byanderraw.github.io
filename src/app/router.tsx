import { createBrowserRouter } from 'react-router-dom';
import AppLayout from './AppLayout';
import HomePage from '../features/home/HomePage';
import WorkPage from '../features/work/WorkPage';
import WorkDetailPage from '../features/work/WorkDetailPage';
import LabPage from '../features/lab/LabPage';
import LabSandboxPage from '../features/lab/LabSanboxPage';
import AboutPage from '../features/about/AboutPage';
import ContactPage from '../features/contact/ContactPage';
import LinksPage from '../features/links/LinksPage';
import NotFoundPage from '../features/not-found/NotFoundPage';

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/work', element: <WorkPage /> },
      { path: '/work/:slug', element: <WorkDetailPage /> },
      { path: '/lab', element: <LabPage /> },
      { path: '/lab/:slug', element: <LabSandboxPage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    path: '/links',
    element: <LinksPage />,
  },
]);