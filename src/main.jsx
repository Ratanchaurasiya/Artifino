import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import './styles/global.css';
import App from './app.jsx';
import { getAppBasePath } from './utils/asset-url';
import { initContentProtection } from './utils/content-protection';
import { normalizePath } from './config/routes.config';

initContentProtection();

const basePath = getAppBasePath();
const routerBasename = basePath.length > 1 && basePath !== './' ? basePath.replace(/\/+$/, '') : undefined;
const container = document.getElementById('root');

const useHashRouter = Boolean(import.meta.env.VITE_HASH_ROUTER);

const app = (
  <StrictMode>
    {useHashRouter ? (
      <HashRouter>
        <App />
      </HashRouter>
    ) : (
      <BrowserRouter basename={routerBasename}>
        <App />
      </BrowserRouter>
    )}
  </StrictMode>
);

// Pages are pre-rendered at build time. When the server returned the document that matches this
// URL, hydrate it (no flash, the hero film keeps playing). If a host fell back to another page's
// HTML (e.g. an SPA rewrite to /index.html), discard it and render the correct route instead.
const prerenderedRoute = container.dataset.prerenderedRoute;
const currentRoute = normalizePath(window.location.pathname);

if (!useHashRouter && container.hasChildNodes() && prerenderedRoute === currentRoute) {
  hydrateRoot(container, app);
} else {
  container.replaceChildren();
  createRoot(container).render(app);
}
