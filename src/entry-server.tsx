import { renderToString } from 'react-dom/server';
import App from './App';
import { getRouteMeta, getStaticRoutes, renderHeadTags } from './seo';

export { getStaticRoutes };

export function renderRoute(pathname: string): { html: string; head: string } {
  const html = renderToString(<App initialPath={pathname} />);
  const meta = getRouteMeta(pathname);
  const head = renderHeadTags(meta);
  return { html, head };
}
