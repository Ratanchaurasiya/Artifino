import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './app';
import { APP_ROUTES, getRouteMeta } from './config/routes.config';

export const ROUTES = APP_ROUTES;

export function renderRoute(routePath = '/') {
  const html = renderToString(
    <StaticRouter location={routePath}>
      <App />
    </StaticRouter>,
  );

  const meta = getRouteMeta(routePath);
  return {
    html,
    title: meta.title,
    description: meta.description,
  };
}
