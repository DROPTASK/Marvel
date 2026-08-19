import { RouterProvider } from 'react-router-dom';
import { router } from './router';

export default function App() {
  return (
    <RouterProvider router={router} fallbackElement={<div className="loading-hud">INITIALIZING...</div>} />
  );
}
