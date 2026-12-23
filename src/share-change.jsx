import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// The global styles come first, so that each section's own styles can override them.
import './styles/global.css';
import ShareChangePage from './pages/ShareChangePage.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ShareChangePage />
  </StrictMode>,
);
