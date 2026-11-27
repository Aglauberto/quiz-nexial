import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import '@fontsource-variable/source-serif-4';
import './styles.css';
import App from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import { initTracking } from './lib/tracking';
import { captureUtms } from './lib/utm';

captureUtms();
initTracking();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
