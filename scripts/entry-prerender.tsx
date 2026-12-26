import { renderToStaticMarkup } from 'react-dom/server';
import App from '../src/App';
import {
  ALL_ROUTES,
  buildRouteHeadHtml,
  type RoutePath,
} from '../src/utils/seo';

export { ALL_ROUTES, buildRouteHeadHtml };

export function renderRouteBody(route: RoutePath): string {
  return renderToStaticMarkup(<App initialPath={route} />);
}
