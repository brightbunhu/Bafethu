import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import {
  HOME_FAQS,
  SITE_URL,
  getCanonical,
  pageSeo
} from '../src/data/seo.js';
import { business, WHATSAPP_NUMBER } from '../src/data/business.js';
import { projects } from '../src/data/projects.js';
import { services } from '../src/data/services.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.resolve(__dirname, '../public');
const distDir = path.resolve(__dirname, '../dist');
const templatePath = path.join(distDir, 'index.html');

function renderRouteHtml(template, routeKey, renderedRoute) {
  const seo = pageSeo[routeKey];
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

function buildLlmsTxt() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    business.whatsappMessage
  )}`;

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
    '- **Operating Hours**: Monday - Sunday, 08:00 - 18:00 CAT',
    '',
    '## Pages',
    ...Object.values(pageSeo).map(
      (p) => `- [${p.title}](${getCanonical(p.path)}): ${p.description}`
    ),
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
    'Operating Hours: Monday - Sunday, 08:00 - 18:00',
    '',
    '## Equipment & Services Catalog',
    ...services.flatMap((s, idx) => [
      `### ${idx + 1}. ${s.title}`,
      `${s.description}`,
      `Options: ${s.features.join(', ')}`,
      `Pricing: ${s.price}`,
      `Image: ${s.image}`,
      ''
    ]),
    '## Equipment & Setup Gallery',
    ...projects.flatMap((p, idx) => [
      `### ${idx + 1}. ${p.title} (${p.eventType})`,
      `${p.description}`,
      `Image: ${p.image}`,
      ''
    ]),
    '## Frequently Asked Questions',
    ...HOME_FAQS.flatMap((f) => [`**Q: ${f.question}**`, `A: ${f.answer}`, '']),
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
      schemaVersion: '1.0',
      siteUrl: SITE_URL,
      aiCrawlerPolicy: 'allow',
      business: {
        ...business,
        whatsappNumber: WHATSAPP_NUMBER,
        whatsappUrl,
        hours: 'Monday - Sunday: 08:00 - 18:00 CAT'
      },
      pages: Object.values(pageSeo).map((p) => ({
        path: p.path,
        url: getCanonical(p.path),
        title: p.title,
        description: p.description,
        keywords: p.keywords
      })),
      services,
      projects,
      faqs: HOME_FAQS,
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

const aiFiles = {
  'llms.txt': buildLlmsTxt(),
  'llms-full.txt': buildLlmsFullTxt(),
  'ai-data.json': buildAiDataJson()
};

for (const [fileName, content] of Object.entries(aiFiles)) {
  fs.mkdirSync(publicDir, { recursive: true });
  fs.writeFileSync(path.join(publicDir, fileName), content, 'utf8');
  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, fileName), content, 'utf8');
  }
  console.log(`Generated AI endpoint: ${fileName}`);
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

  for (const routeKey of Object.keys(pageSeo)) {
    const seo = pageSeo[routeKey];
    const renderedRoute = render(seo.path);
    let outputHtml = renderRouteHtml(template, routeKey, renderedRoute);

    for (const [source, asset] of Object.entries(manifest)) {
      if (source.startsWith('src/') && asset.file) {
        outputHtml = outputHtml.replaceAll(`/${source}`, `/${asset.file}`);
      }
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
