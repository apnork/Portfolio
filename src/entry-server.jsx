import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import AppShell from './AppShell';

export { getMeta, getRoutes, getJsonLd, SITE_URL, OG_IMAGE } from './data/seo';

/** Used by scripts/prerender.mjs: returns the app's HTML for a path. */
export const render = (path) =>
  renderToString(
    <StaticRouter location={path === '/404' ? '/page-not-found' : path}>
      <AppShell />
    </StaticRouter>
  );
