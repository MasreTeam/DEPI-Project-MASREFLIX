import { createBrowserRouter } from 'react-router-dom';
import AuthLayout from '../components/layout/AuthLayout';
import Layout from '../components/layout/Layout';
import NotFoundPage from '../features/NotFoundPage';
import LoginPage from '../features/auth/LoginPage';
import SignupPage from '../features/auth/SignupPage';
import DiscoverPage from '../features/discover/DiscoverPage';
import GamePage from '../features/game/GamePage';
import HomePage from '../features/home/HomePage';
import { PrivacyPage, TermsPage } from '../features/legal/LegalPages';
import MovieDetailsPage from '../features/movie-details/MovieDetailsPage';
import SupportPage from '../features/support/SupportPage';
import TierListPage from '../features/tier-list/TierListPage';
import WatchlistPage from '../features/watchlist/WatchlistPage';

export const router = createBrowserRouter(
  [
    {
      element: <Layout />,
      children: [
        { path: '/', element: <HomePage /> },
        { path: '/discover', element: <DiscoverPage /> },
        { path: '/game', element: <GamePage /> },
        { path: '/tier-list', element: <TierListPage /> },
        { path: '/watchlist', element: <WatchlistPage /> },
        { path: '/support', element: <SupportPage /> },
        { path: '/movie/:id', element: <MovieDetailsPage /> },
        { path: '/terms', element: <TermsPage /> },
        { path: '/privacy', element: <PrivacyPage /> },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
    {
      // Auth screens use the slim chrome from the design: logo only, no navigation.
      element: <AuthLayout />,
      children: [
        { path: '/login', element: <LoginPage /> },
        { path: '/signup', element: <SignupPage /> },
      ],
    },
  ],
  // GitHub Pages project site: routes live under /masreflix/.
  { basename: import.meta.env.BASE_URL.replace(/\/$/, '') },
);
