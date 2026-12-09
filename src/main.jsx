import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import App from './App.jsx';
import { initAnalytics, initConversionTracking } from './lib/tracking.js';
import './styles/global.css';

initConversionTracking();
initAnalytics();

const rootElement = document.getElementById('root');
const app = (
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <HelmetProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </HelmetProvider>
    </MotionConfig>
  </React.StrictMode>
);

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
