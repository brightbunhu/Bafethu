import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  HOME_FAQS,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildLocalBusinessJsonLd,
  buildServiceListJsonLd,
  buildWebSiteJsonLd,
  getCanonical,
  pageSeo
} from '../src/data/seo.js';
import { business, WHATSAPP_NUMBER } from '../src/data/business.js';
import { projects } from '../src/data/projects.js';
import { services } from '../src/data/services.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, '../public');
const distDir = path.resolve(__dirname, '../dist');
const templatePath = path.join(distDir, 'index.html');

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function buildNoscriptContent(routeKey) {
  const navLinks = `
    <nav aria-label="Primary links">
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/services">Services &amp; Equipment Catalog</a></li>
        <li><a href="/projects">Featured Event Projects</a></li>
        <li><a href="/about">About Bafethu Events</a></li>
        <li><a href="/contact">Request a Free Quote</a></li>
      </ul>
    </nav>`;

  if (routeKey === 'services') {
    const serviceItems = services
      .map(
        (s) =>
          `<li><h2>${escapeHtml(s.title)}</h2><p>${escapeHtml(s.description)}</p></li>`
      )
      .join('');
    return `<noscript><main><h1>Chair, Table &amp; Tent Hire in Gweru</h1><p>${escapeHtml(
      pageSeo.services.description
    )}</p><ul>${serviceItems}</ul>${navLinks}</main></noscript>`;
  }

  if (routeKey === 'home') {
    const faqItems = HOME_FAQS.map(
      (f) => `<article><h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p></article>`
    ).join('');
    return `<noscript><main><h1>Bafethu Events &amp; Logistics – Chair, Table &amp; Tent Hire in Gweru, Zimbabwe</h1><p>${escapeHtml(
      pageSeo.home.description
    )}</p><section aria-label="Common Questions">${faqItems}</section>${navLinks}</main></noscript>`;
  }

  const seo = pageSeo[routeKey];
  return `<noscript><main><h1>${escapeHtml(seo.title)}</h1><p>${escapeHtml(
    seo.description
  )}</p>${navLinks}</main></noscript>`;
}

function renderRouteHtml(template, routeKey) {
  const seo = pageSeo[routeKey];
  const canonical = getCanonical(seo.path);
  const titleEscaped = escapeHtml(seo.title);
  const descEscaped = escapeHtml(seo.description);
  const keywordsEscaped = escapeHtml(seo.keywords);

  const schemas = [buildLocalBusinessJsonLd(), buildWebSiteJsonLd()];
  if (routeKey === 'home') {
    schemas.push(buildFaqJsonLd(HOME_FAQS));
  } else {
    schemas.push(
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: seo.title.split('|')[0].trim(), path: seo.path }
      ])
    );
    if (routeKey === 'services') {
      schemas.push(buildServiceListJsonLd());
    }
  }

  const jsonLdScripts = schemas
    .map((schema) => `<script type="application/ld+json">${JSON.stringify(schema)}</script>`)
    .join('\n    ');

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${titleEscaped}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/,
    () => `<meta name="description" content="${descEscaped}" />`
  );
  html = html.replace(
    /<meta\s+name="keywords"\s+content="[\s\S]*?"\s*\/?>/,
    () => `<meta name="keywords" content="${keywordsEscaped}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    () => `<link rel="canonical" href="${canonical}" />`
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="en-ZW"\s+href="[^"]*"\s*\/?>/,
    () => `<link rel="alternate" hreflang="en-ZW" href="${canonical}" />`
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/?>/,
    () => `<link rel="alternate" hreflang="x-default" href="${canonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    () => `<meta property="og:title" content="${titleEscaped}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/,
    () => `<meta property="og:description" content="${descEscaped}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    () => `<meta property="og:url" content="${canonical}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    () => `<meta name="twitter:title" content="${titleEscaped}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/,
    () => `<meta name="twitter:description" content="${descEscaped}" />`
  );
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    () => jsonLdScripts
  );
  html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, () => buildNoscriptContent(routeKey));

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
    '## Featured Event Staging Portfolio',
    ...projects.flatMap((p, idx) => [
      `### ${idx + 1}. ${p.title} (${p.eventType})`,
      `Location: ${p.location}`,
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

for (const routeKey of Object.keys(pageSeo)) {
  const seo = pageSeo[routeKey];
  const outputHtml = renderRouteHtml(template, routeKey);
  const outPath =
    seo.path === '/'
      ? templatePath
      : path.join(distDir, seo.path.replace(/^\//, ''), 'index.html');

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, outputHtml, 'utf8');
  console.log(`Prerendered SEO HTML: ${path.relative(distDir, outPath)}`);
}
