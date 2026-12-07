import {StrictMode, Suspense, lazy} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Loaded only on /test, so the 3D viewer library doesn't add weight to the home page
const TestPage = lazy(() => import('./pages/TestPage.tsx'));

// Minimal path switch until a router is added: /test shows the 3D model demo page
const isTestPage = window.location.pathname.replace(/\/+$/, '') === '/test';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isTestPage ? (
      <Suspense fallback={null}>
        <TestPage />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
);
