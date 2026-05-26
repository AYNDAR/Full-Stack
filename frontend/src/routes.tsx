import { RouteObject } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { AboutPage } from './pages/AboutPage';
import { GalleryPage } from './pages/GalleryPage';
import { VirtualTourPage } from './pages/VirtualTourPage';
import { ContactPage } from './pages/ContactPage';
import { ReservationPage } from './pages/ReservationPage';

const NotFound = () => (
  <div className="min-h-screen bg-espresso-950 flex items-center justify-center text-center px-6">
    <div>
      <p className="font-display text-9xl text-espresso-800 font-medium">404</p>
      <h2 className="font-display text-3xl text-cream-50 mt-4 mb-4">Page not found</h2>
      <p className="font-body text-espresso-400 mb-8">That page doesn't exist — but great coffee does.</p>
      <a href="/" className="btn-primary inline-flex">Return Home</a>
    </div>
  </div>
);

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'menu', element: <MenuPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'gallery', element: <GalleryPage /> },
      { path: 'virtual-tour', element: <VirtualTourPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'reservation', element: <ReservationPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
];
