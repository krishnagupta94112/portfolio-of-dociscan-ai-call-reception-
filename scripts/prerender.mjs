import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, '.prerender-tmp');
const HEAD_START = '<!--SEO_HEAD_START-->';
const HEAD_END = '<!--SEO_HEAD_END-->';
const BODY_MARKER = '<!--PRERENDER_BODY-->';

const templatePath = path.join(DIST_DIR, 'index.html');
const template = fs.readFileSync(templatePath, 'utf8');

if (!template.includes(HEAD_START) || !template.includes(HEAD_END)) {
  throw new Error('Missing SEO_HEAD_START / SEO_HEAD_END markers in dist/index.html');
}
if (!template.includes(BODY_MARKER)) {
  throw new Error('Missing PRERENDER_BODY marker in dist/index.html');
}

const candidates = ['entry-prerender.js', 'entry-prerender.mjs', 'entry-prerender.cjs'];
const entryFile = candidates
  .map((name) => path.join(SSR_DIR, name))
  .find((fullPath) => fs.existsSync(fullPath));

if (!entryFile) {
  throw new Error(`Could not find compiled SSR bundle inside ${SSR_DIR}`);
}

const { ALL_ROUTES, buildRouteHeadHtml, renderRouteBody } = await import(
  pathToFileURL(entryFile).href
);

for (const route of ALL_ROUTES) {
  const headHtml = buildRouteHeadHtml(route);
  const bodyHtml = renderRouteBody(route);

  const headReplaced = template.replace(
    new RegExp(`${HEAD_START}[\\s\\S]*?${HEAD_END}`),
    `${HEAD_START}\n${headHtml}\n    ${HEAD_END}`,
  );
  const finalHtml = headReplaced.replace(BODY_MARKER, bodyHtml);

  const outPath =
    route === '/'
      ? path.join(DIST_DIR, 'index.html')
      : path.join(DIST_DIR, route.slice(1), 'index.html');

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, finalHtml, 'utf8');
  console.log(`Prerendered ${route} -> ${path.relative(ROOT_DIR, outPath)} (${finalHtml.length} bytes)`);
}
