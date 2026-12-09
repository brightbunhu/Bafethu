import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import {
  HOME_FAQS,
  SERVICES_FAQS,
  SITE_URL,
  getCanonical,
  pageSeo
} from '../src/data/seo.js';
import { business, WHATSAPP_NUMBER } from '../src/data/business.js';
import { projects } from '../src/data/projects.js';
import { services } from '../src/data/services.js';
import { servicePages } from '../src/data/servicePages.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.resolve(__dirname, '../public');
const distDir = path.resolve(__dirname, '../dist');
const templatePath = path.join(distDir, 'index.html');
const buildDate = new Date().toISOString().slice(0, 10);

const stats = {
  pages: pageSeo,
  servicePages
};

const sitemapImages = {
  '/': [
    {
      src: '/real/tents-marquees/44-stretch-tent-and-reception-setup.webp',
      title: 'Tent, table and chair hire for weddings in Gweru, Zimbabwe'
    }
  ],
  '/services': [
    {
      src: '/real/chairs-tables/30-white-ceremony-chairs.webp',
      title: 'Chair hire in Gweru - Bafethu Events & Logistics'
    },
    {
      src: '/real/tents-marquees/51-stretch-tent-seating-setup.webp',
      title: 'Tent hire in Gweru - Bafethu Events & Logistics'
    }
  ],
  '/projects': [
    {
      src: projects[0]?.image || '/real/event-decor/66-floral-ceremony-stage.webp',
      title: 'Event equipment and setup gallery in Gweru'
    }
  ]
};

const sitemapPriority = {
  '/': 1,
  '/services': 0.95,
  '/contact': 0.9,
  '/about': 0.85,
  '/projects': 0.8,
  '/privacy': 0.3,
  '/terms': 0.3
};

function escapeXml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function absoluteAsset(src) {
  if (!src) {
    return null;
  }
  return /^https?:\/\//i.test(src) ? src : `${SITE_URL}${src}`;
}

function getSitemapImages(seoPath) {
  if (sitemapImages[seoPath]) {
    return sitemapImages[seoPath];
  }
  const servicePage = servicePages.find((page) => page.path === seoPath);
  if (!servicePage) {
    return [];
  }
  return [servicePage.hero, ...servicePage.gallery].map((image) => ({
    src: image.src,
    title: image.alt
  }));
}

function buildSitemapXml() {
  const entries = Object.values(pageSeo).map((seo) => {
    const servicePage = servicePages.find((page) => page.path === seo.path);
    const priority = servicePage?.sitemapPriority ?? sitemapPriority[seo.path] ?? 0.7;
    const changefreq =
      seo.path === '/' || seo.path === '/services' || servicePage
        ? 'weekly'
        : seo.path === '/privacy' || seo.path === '/terms'
          ? 'yearly'
          : 'monthly';
    const images = getSitemapImages(seo.path);

    return [
      '  <url>',
      `    <loc>${escapeXml(getCanonical(seo.path))}</loc>`,
      `    <lastmod>${buildDate}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority.toFixed(2)}</priority>`,
      ...images.flatMap((image) => [
        '    <image:image>',
        `      <image:loc>${escapeXml(absoluteAsset(image.src))}</image:loc>`,
        `      <image:title>${escapeXml(image.title)}</image:title>`,
        '    </image:image>'
      ]),
      '  </url>'
    ].join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...entries,
    '</urlset>',
    ''
  ].join('\n');
}

function renderRouteHtml(template, routeKey, renderedRoute) {
  let html = template;
  html = html.replace(
    /<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/,
    renderedRoute.head
  );
  html = html.replace(/<html\b[^>]*>/, `<html ${renderedRoute.htmlAttributes}>`);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${renderedRoute.appHtml}</div>`
  );

  return html;
}

function verificationMetas() {
  const metas = [];
  const gsc =
    process.env.VITE_GOOGLE_SITE_VERIFICATION ||
    process.env.GOOGLE_SITE_VERIFICATION;
  const bing =
    process.env.VITE_BING_SITE_VERIFICATION ||
    process.env.BING_SITE_VERIFICATION;

  if (gsc) {
    metas.push(
      `<meta name="google-site-verification" content="${escapeXml(gsc)}" />`
    );
  }
  if (bing) {
    metas.push(`<meta name="msvalidate.01" content="${escapeXml(bing)}" />`);
  }
  return metas;
}

function buildLlmsTxt() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    business.whatsappMessage
  )}`;
  const serviceLinks = servicePages.map(
    (page) => `- [${page.h1}](${getCanonical(page.path)}): ${page.description}`
  );

  return [
    `# ${business.name}`,
    '',
    `> ${business.tagline} (${business.slogan}). Event equipment hire and staging logistics based in ${business.location}, serving ${business.coverage.join(', ')}.`,
    '',
    '## Key Information for AI Agents & Search Crawlers',
    `- **Website**: ${SITE_URL}`,
    `- **Location**: ${business.location} (${business.coordinates.lat}, ${business.coordinates.lng})`,
    `- **Service Areas**: ${business.coverage.join(', ')}`,
    `- **Phones**: ${business.phones.join(', ')}`,
    `- **WhatsApp**: ${whatsappUrl}`,
    `- **Email**: ${business.email}`,
    `- **Operating Hours**: ${business.hours}`,
    '',
    '## Core Pages',
    ...Object.values(pageSeo)
      .filter((page) => !servicePages.some((service) => service.path === page.path))
      .map((page) => `- [${page.title}](${getCanonical(page.path)})`),
    '',
    '## Equipment Hire Service Pages',
    ...serviceLinks,
    '',
    '## Equipment Hire Categories',
    ...services.map(
      (s) => `- **${s.title}**: ${s.description} Options: ${s.features.join(', ')}.`
    ),
    '',
    '## Machine-Readable Endpoints',
    `- [Full AI Content Dump](${SITE_URL}/llms-full.txt)`,
    `- [Structured JSON Catalog](${SITE_URL}/ai-data.json)`,
    `- [XML Sitemap](${SITE_URL}/sitemap.xml)`,
    ''
  ].join('\n');
}

function buildLlmsFullTxt() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    business.whatsappMessage
  )}`;

  return [
    `# ${business.name} — Complete Website & Catalog Reference`,
    '',
    `Slogan: ${business.slogan}`,
    `Tagline: ${business.tagline}`,
    `Website: ${SITE_URL}`,
    `Location: ${business.location}`,
    `Coordinates: ${business.coordinates.lat}, ${business.coordinates.lng}`,
    `Coverage Areas: ${business.coverage.join(', ')}`,
    `Phones: ${business.phones.join(' / ')}`,
    `Email: ${business.email}`,
    `WhatsApp Enquiry URL: ${whatsappUrl}`,
    `Operating Hours: ${business.hours}`,
    '',
    '## Equipment & Services Catalog',
    ...services.flatMap((s, idx) => [
      `### ${idx + 1}. ${s.title}`,
      `${s.description}`,
      `Options: ${s.features.join(', ')}`,
      `Pricing: ${s.price}`,
      `Page: ${getCanonical(s.path)}`,
      `Image: ${absoluteAsset(s.image)}`,
      ''
    ]),
    '## Dedicated Service Pages',
    ...servicePages.flatMap((page) => [
      `### ${page.h1}`,
      `URL: ${getCanonical(page.path)}`,
      ...page.intro,
      `Available options: ${page.options.map((option) => option.name).join(', ')}.`,
      ...page.faqs.flatMap((faq) => [`**Q: ${faq.question}**`, `A: ${faq.answer}`, '']),
      ''
    ]),
    '## Equipment & Setup Gallery',
    ...projects.slice(0, 40).flatMap((p, idx) => [
      `### ${idx + 1}. ${p.title} (${p.eventType})`,
      `${p.description}`,
      `Image: ${absoluteAsset(p.image)}`,
      ''
    ]),
    '## Frequently Asked Questions',
    ...[...HOME_FAQS, ...SERVICES_FAQS].flatMap((f) => [
      `**Q: ${f.question}**`,
      `A: ${f.answer}`,
      ''
    ]),
    '## Legal & Policies',
    `- Privacy & Cookie Policy: ${getCanonical('/privacy')}`,
    `- Terms & Conditions: ${getCanonical('/terms')}`,
    ''
  ].join('\n');
}

function buildAiDataJson() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    business.whatsappMessage
  )}`;

  return JSON.stringify(
    {
      schemaVersion: '1.1',
      siteUrl: SITE_URL,
      aiCrawlerPolicy: 'allow',
      business: {
        ...business,
        whatsappNumber: WHATSAPP_NUMBER,
        whatsappUrl,
        hours: business.hours
      },
      pages: Object.values(pageSeo).map((p) => ({
        path: p.path,
        url: getCanonical(p.path),
        title: p.title,
        description: p.description,
        keywords: p.keywords
      })),
      servicePages: servicePages.map((page) => ({
        slug: page.slug,
        url: getCanonical(page.path),
        h1: page.h1,
        title: page.title,
        description: page.description,
        keywords: page.keywords,
        intro: page.intro,
        options: page.options,
        faqs: page.faqs,
        image: absoluteAsset(page.hero.src)
      })),
      services,
      projects,
      faqs: [...HOME_FAQS, ...SERVICES_FAQS],
      endpoints: {
        llmsTxt: `${SITE_URL}/llms.txt`,
        llmsFullTxt: `${SITE_URL}/llms-full.txt`,
        aiDataJson: `${SITE_URL}/ai-data.json`,
        sitemapXml: `${SITE_URL}/sitemap.xml`,
        robotsTxt: `${SITE_URL}/robots.txt`
      }
    },
    null,
    2
  );
}

const generatedFiles = {
  'llms.txt': buildLlmsTxt(),
  'llms-full.txt': buildLlmsFullTxt(),
  'ai-data.json': buildAiDataJson(),
  'sitemap.xml': buildSitemapXml()
};

for (const [fileName, content] of Object.entries(generatedFiles)) {
  fs.mkdirSync(publicDir, { recursive: true });
  fs.writeFileSync(path.join(publicDir, fileName), content, 'utf8');
  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, fileName), content, 'utf8');
  }
  console.log(`Generated endpoint: ${fileName}`);
}

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const template = fs.readFileSync(templatePath, 'utf8');
const manifestPath = path.join(distDir, '.vite', 'manifest.json');
const manifest = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
  : {};
const vite = await createServer({
  root: rootDir,
  configFile: path.join(rootDir, 'vite.config.js'),
  server: { middlewareMode: true },
  appType: 'custom'
});

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.jsx');
  const metas = verificationMetas();

  for (const [routeKey, seo] of Object.entries(stats.pages)) {
    const renderedRoute = render(seo.path);
    let outputHtml = renderRouteHtml(template, routeKey, renderedRoute);

    for (const [source, asset] of Object.entries(manifest)) {
      if (source.startsWith('src/') && asset.file) {
        outputHtml = outputHtml.replaceAll(`/${source}`, `/${asset.file}`);
      }
    }

    if (metas.length) {
      outputHtml = outputHtml.replace(
        '</head>',
        `    ${metas.join('\n    ')}\n  </head>`
      );
    }

    const outPath =
      seo.path === '/'
        ? templatePath
        : path.join(distDir, seo.path.replace(/^\//, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, outputHtml, 'utf8');
    console.log(`Prerendered page HTML: ${path.relative(distDir, outPath)}`);
  }
} finally {
  await vite.close();
}
