import { createBrowserRouter } from 'react-router-dom';

// Layout
import MainLayout from './components/layout/MainLayout'; // We will build this next

// Pages
import HomePage from './pages/HomePage';
import CharactersPage from './pages/CharactersPage';
import CharacterDetailPage from './pages/CharacterDetailPage';
import MoviesPage from './pages/MoviesPage';
import MediaDetailPage from './pages/MediaDetailPage';
import TimelinePage from './pages/TimelinePage';
import DoomsdayPage from './pages/DoomsdayPage';
import RelationMapPage from './pages/RelationMapPage';
import ActorsPage from './pages/ActorsPage';
import ActorDetailPage from './pages/ActorDetailPage';
import TeamsPage from './pages/TeamsPage';
import TeamDetailPage from './pages/TeamDetailPage';
import MultiversePage from './pages/MultiversePage';
import SearchPage from './pages/SearchPage';
import NotFoundPage from './pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'characters', element: <CharactersPage /> },
      { path: 'characters/:slug', element: <CharacterDetailPage /> },
      { path: 'media', element: <MoviesPage /> },
      { path: 'media/:slug', element: <MediaDetailPage /> },
      { path: 'timeline', element: <TimelinePage /> },
      { path: 'doomsday', element: <DoomsdayPage /> },
      { path: 'relations', element: <RelationMapPage /> },
      { path: 'actors', element: <ActorsPage /> },
      { path: 'actors/:slug', element: <ActorDetailPage /> },
      { path: 'teams', element: <TeamsPage /> },
      { path: 'teams/:slug', element: <TeamDetailPage /> },
      { path: 'multiverse', element: <MultiversePage /> },
      { path: 'search', element: <SearchPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
