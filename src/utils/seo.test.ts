import test from 'node:test';
import assert from 'node:assert/strict';
import { FAQ_ITEMS } from '../data/dociscanContent';
import {
  ALL_ROUTES,
  OG_IMAGE_URL,
  ORGANIZATION_JSONLD,
  REAL_SOCIAL_PROFILES,
  ROUTE_SEO_META,
  SOFTWARE_APP_JSONLD,
  WEBSITE_JSONLD,
  buildFaqPageJsonLd,
  buildRouteHeadHtml,
  getRouteJsonLdBlocks,
  normalizeRoutePath,
} from './seo';

test('normalizeRoutePath resolves known routes and falls back to /', () => {
  assert.equal(normalizeRoutePath('/'), '/');
  assert.equal(normalizeRoutePath('/features'), '/features');
  assert.equal(normalizeRoutePath('/features/'), '/features');
  assert.equal(normalizeRoutePath('/faq?ref=nav'), '/faq');
  assert.equal(normalizeRoutePath('/about#contact'), '/about');
  assert.equal(normalizeRoutePath('/unknown-path'), '/');
});

test('all routes have unique titles, descriptions, and www canonicals', () => {
  const titles = new Set(ALL_ROUTES.map((r) => ROUTE_SEO_META[r].title));
  const canonicals = new Set(ALL_ROUTES.map((r) => ROUTE_SEO_META[r].canonical));
  assert.equal(titles.size, ALL_ROUTES.length);
  assert.equal(canonicals.size, ALL_ROUTES.length);

  for (const route of ALL_ROUTES) {
    const meta = ROUTE_SEO_META[route];
    assert.ok(meta.canonical.startsWith('https://www.dociscan.in/'));
    assert.ok(meta.description.length >= 100 && meta.description.length <= 165);
    assert.ok(!/₹|\bRs\.?\b/i.test(meta.description));
  }
});

test('homepage JSON-LD includes Organization, WebSite, and SoftwareApplication with real profiles only', () => {
  const blocks = getRouteJsonLdBlocks('/');
  const types = blocks.map((b) => (b as { '@type': string })['@type']);
  assert.deepEqual(types, ['Organization', 'WebSite', 'SoftwareApplication']);
  assert.equal(ORGANIZATION_JSONLD.logo, OG_IMAGE_URL);
  assert.deepEqual(ORGANIZATION_JSONLD.sameAs, [...REAL_SOCIAL_PROFILES]);
  assert.equal(WEBSITE_JSONLD.url, 'https://www.dociscan.in/');
  assert.equal(SOFTWARE_APP_JSONLD.url, 'https://www.dociscan.in/');
  assert.equal(SOFTWARE_APP_JSONLD.publisher.name, 'Dociscan');
  assert.equal('offers' in SOFTWARE_APP_JSONLD, false);
});

test('FAQPage JSON-LD matches FAQ_ITEMS exactly', () => {
  const faqLd = buildFaqPageJsonLd(FAQ_ITEMS);
  assert.equal(faqLd['@type'], 'FAQPage');
  assert.equal(faqLd.mainEntity.length, FAQ_ITEMS.length);
  FAQ_ITEMS.forEach((item, idx) => {
    assert.equal(faqLd.mainEntity[idx].name, item.question);
    assert.equal(faqLd.mainEntity[idx].acceptedAnswer.text, item.answer);
  });
});

test('buildRouteHeadHtml includes canonical, og:image, twitter:image, favicons, and valid JSON-LD', () => {
  for (const route of ALL_ROUTES) {
    const head = buildRouteHeadHtml(route);
    assert.ok(head.includes(`rel="canonical" href="${ROUTE_SEO_META[route].canonical}"`));
    assert.ok(head.includes(`property="og:image" content="${OG_IMAGE_URL}"`));
    assert.ok(head.includes(`name="twitter:image" content="${OG_IMAGE_URL}"`));
    assert.ok(head.includes('href="/favicon.ico"'));
    assert.ok(head.includes('href="/favicon.png"'));

    const matches = [...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    assert.ok(matches.length >= 2);
    for (const match of matches) {
      assert.doesNotThrow(() => JSON.parse(match[1]));
    }
  }
});
