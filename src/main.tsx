import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/libre-baskerville/400.css';
import '@fontsource/libre-baskerville/700.css';
import '@fontsource-variable/manrope';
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
