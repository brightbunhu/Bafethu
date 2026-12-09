import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_URL, getCanonical, pageSeo } from '../src/data/seo.js';
import { servicePages } from '../src/data/servicePages.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const publicDir = path.resolve(__dirname, '../public');

const errors = [];
const warnings = [];
const checked = [];

function fail(message) {
  errors.push(message);
}

function warn(message) {
  warnings.push(message);
}

function readRouteHtml(routePath) {
  const filePath =
    routePath === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, routePath.replace(/^\//, ''), 'index.html');
  if (!fs.existsSync(filePath)) {
    fail(`Missing prerendered HTML: ${path.relative(distDir, filePath)}`);
    return null;
  }
  return fs.readFileSync(filePath, 'utf8');
}

function collect(html, regex, group = 1) {
  return [...html.matchAll(regex)].map((match) => match[group]);
}

function decodeEntities(value = '') {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

const titles = new Map();
const descriptions = new Map();

for (const seo of Object.values(pageSeo)) {
  const html = readRouteHtml(seo.path);
  if (!html) {
    continue;
  }
  checked.push(seo.path);

  const isNoindex = /<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(html);
  if (isNoindex) {
    warn(`${seo.path} is marked noindex`);
  }

  const titlesFound = collect(html, /<title[^>]*>([\s\S]*?)<\/title>/g);
  if (titlesFound.length !== 1) {
    fail(`${seo.path} has ${titlesFound.length} <title> tags (expected 1)`);
  } else {
    const title = decodeEntities(titlesFound[0].trim());
    if (title !== seo.title) {
      fail(`${seo.path} title mismatch: "${title}" !== "${seo.title}"`);
    }
    if (title.length < 25 || title.length > 65) {
      warn(`${seo.path} title length ${title.length}: "${title}"`);
    }
    if (titles.has(title)) {
      fail(`Duplicate title on ${seo.path} and ${titles.get(title)}: "${title}"`);
    }
    titles.set(title, seo.path);
  }

  const descriptionTags = collect(
    html,
    /<meta[^>]+name="description"[^>]+content="([^"]*)"/g
  );
  if (descriptionTags.length !== 1) {
    fail(`${seo.path} has ${descriptionTags.length} meta descriptions (expected 1)`);
  } else {
    const description = decodeEntities(descriptionTags[0]).trim();
    if (description.length < 100 || description.length > 180) {
      warn(`${seo.path} description length ${description.length}`);
    }
    if (descriptions.has(description)) {
      fail(
        `Duplicate description on ${seo.path} and ${descriptions.get(description)}`
      );
    }
    descriptions.set(description, seo.path);
  }

  const canonicals = collect(
    html,
    /<link[^>]+rel="canonical"[^>]+href="([^"]+)"/g
  );
  const expectedCanonical = getCanonical(seo.path);
  if (canonicals.length !== 1) {
    fail(`${seo.path} has ${canonicals.length} canonical links (expected 1)`);
  } else if (canonicals[0] !== expectedCanonical) {
    fail(`${seo.path} canonical "${canonicals[0]}" !== "${expectedCanonical}"`);
  }

  const h1s = collect(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/g).map((value) =>
    value.replace(/<[^>]+>/g, '').trim()
  );
  if (h1s.length !== 1) {
    fail(`${seo.path} has ${h1s.length} H1 elements (expected 1)`);
  } else if (!h1s[0]) {
    fail(`${seo.path} H1 is empty`);
  }

  const jsonLdBlocks = collect(
    html,
    /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g
  );
  if (!jsonLdBlocks.length) {
    fail(`${seo.path} has no JSON-LD blocks`);
  }
  const schemaTypes = new Set();
  for (const block of jsonLdBlocks) {
    try {
      const parsed = JSON.parse(block);
      const nodes = Array.isArray(parsed) ? parsed : [parsed];
      for (const node of nodes) {
        const type = node['@type'];
        if (Array.isArray(type)) {
          type.forEach((value) => schemaTypes.add(value));
        } else if (type) {
          schemaTypes.add(type);
        }
      }
    } catch (error) {
      fail(`${seo.path} has invalid JSON-LD: ${error.message}`);
    }
  }
  if (!schemaTypes.has('Organization') || !schemaTypes.has('LocalBusiness')) {
    fail(`${seo.path} is missing Organization/LocalBusiness schema`);
  }
  if (seo.path !== '/' && !schemaTypes.has('BreadcrumbList')) {
    warn(`${seo.path} has no BreadcrumbList schema`);
  }
  if (servicePages.some((page) => page.path === seo.path)) {
    if (!schemaTypes.has('Service') || !schemaTypes.has('FAQPage')) {
      fail(`${seo.path} is missing Service or FAQPage schema`);
    }
  }

  if (!html.includes(`href="${SITE_URL}`)) {
    warn(`${seo.path} has no absolute ${SITE_URL} links`);
  }
  if (html.includes('https://bafethuevents.co.zw')) {
    fail(`${seo.path} still contains non-www canonical host URLs`);
  }
  if (/(?:src|href)=["']https:\/\/images\.unsplash\.com/i.test(html)) {
    warn(`${seo.path} references Unsplash-hosted images`);
  }
  if (!/name="viewport"[^>]+width=device-width/i.test(html)) {
    fail(`${seo.path} is missing a responsive viewport meta tag`);
  }
}

// Internal link checks across every prerendered page
const knownRoutes = new Set(Object.values(pageSeo).map((seo) => seo.path));
const missingPages = new Map();
const missingAssets = new Map();

function routeExists(urlPath) {
  const clean = urlPath.split('#')[0].split('?')[0] || '/';
  if (knownRoutes.has(clean)) {
    return true;
  }
  const candidate = path.join(
    distDir,
    clean === '/' ? 'index.html' : clean.replace(/^\//, '')
  );
  return (
    fs.existsSync(candidate) ||
    fs.existsSync(path.join(candidate, 'index.html'))
  );
}

for (const seo of Object.values(pageSeo)) {
  const html = readRouteHtml(seo.path);
  if (!html) continue;

  const links = collect(html, /<a\b[^>]*href="(\/[^"]*)"/g);
  for (const href of links) {
    if (!routeExists(href)) {
      missingPages.set(href, seo.path);
    }
  }

  const assets = collect(html, /<(?:img|link|script)\b[^>]*(?:src|href)="(\/[^"]*)"/g);
  for (const asset of assets) {
    if (
      asset.startsWith('/real/') ||
      asset.startsWith('/brand/') ||
      asset.startsWith('/og/') ||
      /\.(png|jpg|jpeg|webp|svg|ico|css|js|json|xml|txt|woff2?)$/i.test(asset)
    ) {
      const clean = asset.split('#')[0].split('?')[0];
      if (!fs.existsSync(path.join(distDir, clean.replace(/^\//, '')))) {
        missingAssets.set(clean, seo.path);
      }
    }
  }
}

for (const [href, page] of missingPages) {
  fail(`Broken internal link on ${page}: ${href}`);
}
for (const [asset, page] of missingAssets) {
  warn(`Missing asset linked from ${page}: ${asset}`);
}

// sitemap.xml checks
const sitemapPath = path.join(publicDir, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  fail('public/sitemap.xml is missing');
} else {
  const sitemap = fs.readFileSync(sitemapPath, 'utf8');
  if (sitemap.includes('https://bafethuevents.co.zw')) {
    fail('sitemap.xml contains the non-www host');
  }
  if (sitemap.includes('images.unsplash.com')) {
    fail('sitemap.xml references Unsplash images instead of local photos');
  }
  for (const seo of Object.values(pageSeo)) {
    const loc = getCanonical(seo.path);
    if (!sitemap.includes(`<loc>${loc}</loc>`)) {
      fail(`sitemap.xml is missing ${loc}`);
    }
  }
  const locCount = collect(sitemap, /<loc>/g).length;
  if (locCount !== Object.values(pageSeo).length) {
    warn(
      `sitemap.xml has ${locCount} <loc> entries for ${Object.values(pageSeo).length} expected pages`
    );
  }
}

// robots.txt checks
const robotsPath = path.join(publicDir, 'robots.txt');
if (!fs.existsSync(robotsPath)) {
  fail('public/robots.txt is missing');
} else {
  const robots = fs.readFileSync(robotsPath, 'utf8');
  if (!robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) {
    fail('robots.txt does not point to the www sitemap');
  }
  if (robots.includes('https://bafethuevents.co.zw')) {
    fail('robots.txt contains the non-www host');
  }
  for (const agent of ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'Meta-ExternalAgent']) {
    if (!robots.includes(`User-agent: ${agent}`)) {
      warn(`robots.txt has no explicit rule for ${agent}`);
    }
  }
}

// Required generated assets
for (const asset of [
  'og/bafethu-events-hire-gweru.jpg',
  'brand/logo-320.webp',
  'brand/logo-640.webp',
  ...servicePages.map((page) => `og/${page.slug}.jpg`)
]) {
  if (!fs.existsSync(path.join(publicDir, asset))) {
    fail(`Missing generated asset: public/${asset}`);
  }
}

console.log(`Checked ${checked.length} prerendered pages.`);
if (warnings.length) {
  console.log(`\nWarnings (${warnings.length}):`);
  warnings.forEach((message) => console.log(`  - ${message}`));
}
if (errors.length) {
  console.error(`\nSEO validation failed with ${errors.length} error(s):`);
  errors.forEach((message) => console.error(`  - ${message}`));
  process.exit(1);
}

console.log('\nSEO validation passed.');
