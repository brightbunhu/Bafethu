import { Helmet } from 'react-helmet-async';
import { business } from '../data/business.js';
import {
  DEFAULT_KEYWORDS,
  DEFAULT_OG_IMAGE,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_TYPE,
  OG_IMAGE_WIDTH,
  SITE_URL,
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildLocalBusinessJsonLd,
  buildWebSiteJsonLd,
  getCanonical
} from '../data/seo.js';

function Seo({
  title,
  description,
  path = '/',
  keywords,
  image = DEFAULT_OG_IMAGE,
  imageAlt = `${business.name} event equipment hire in Gweru, Zimbabwe`,
  imageWidth = OG_IMAGE_WIDTH,
  imageHeight = OG_IMAGE_HEIGHT,
  imageType = OG_IMAGE_TYPE,
  type = 'website',
  breadcrumbs,
  jsonLd = [],
  preloadImage,
  noindex = false
}) {
  const canonical = getCanonical(path);
  const keywordContent = keywords || DEFAULT_KEYWORDS;
  const resolvedBreadcrumbs =
    breadcrumbs ||
    (path !== '/'
      ? [
          { name: 'Home', path: '/' },
          { name: title.split('|')[0].trim(), path }
        ]
      : null);

  const structuredData = [
    buildLocalBusinessJsonLd(),
    buildWebSiteJsonLd(),
    ...(resolvedBreadcrumbs ? [buildBreadcrumbJsonLd(resolvedBreadcrumbs)] : []),
    ...jsonLd
  ];

  return (
    <Helmet>
      <html lang="en-ZW" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywordContent} />
      <meta name="author" content={business.name} />
      <meta
        name="robots"
        content={
          noindex
            ? 'noindex, nofollow'
            : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
        }
      />
      <meta
        name="googlebot"
        content={
          noindex
            ? 'noindex, nofollow'
            : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
        }
      />
      <meta
        name="bingbot"
        content={
          noindex
            ? 'noindex, nofollow'
            : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
        }
      />
      <link rel="canonical" href={canonical} />
      <link rel="alternate" hrefLang="en-ZW" href={canonical} />
      <link rel="alternate" hrefLang="x-default" href={canonical} />
      <link rel="alternate" type="text/plain" title="LLMs.txt AI Summary" href={`${SITE_URL}/llms.txt`} />
      <link rel="alternate" type="text/plain" title="LLMs-full.txt Complete Site Content" href={`${SITE_URL}/llms-full.txt`} />
      <link rel="alternate" type="application/json" title="Machine-Readable Business & Catalog Data" href={`${SITE_URL}/ai-data.json`} />
      {preloadImage && (
        <link rel="preload" as="image" href={absoluteUrl(preloadImage)} fetchPriority="high" />
      )}

      <meta name="geo.region" content="ZW-MI" />
      <meta name="geo.placename" content="Gweru, Zimbabwe" />
      <meta
        name="geo.position"
        content={`${business.coordinates.lat};${business.coordinates.lng}`}
      />
      <meta
        name="ICBM"
        content={`${business.coordinates.lat}, ${business.coordinates.lng}`}
      />

      <meta property="og:site_name" content={business.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content={String(imageWidth)} />
      <meta property="og:image:height" content={String(imageHeight)} />
      <meta property="og:image:type" content={imageType} />
      <meta property="og:image:alt" content={imageAlt} />
      <meta property="og:locale" content="en_ZW" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={imageAlt} />

      {structuredData.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}

export default Seo;
