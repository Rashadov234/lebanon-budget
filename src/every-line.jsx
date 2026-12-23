import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// The global styles come first, so that each section's own styles can override them.
import './styles/global.css';
import EveryLinePage from './pages/EveryLinePage.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EveryLinePage />
  </StrictMode>,
);
