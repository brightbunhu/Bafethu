import { business, WHATSAPP_NUMBER } from './business.js';
import { services } from './services.js';
import { servicePages } from './servicePages.js';

// Production serves www.bafethuevents.co.zw and redirects the apex domain to it.
// Canonicals, sitemap URLs and structured data must use the same host.
export const SITE_URL = 'https://www.bafethuevents.co.zw';

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og/bafethu-events-hire-gweru.jpg`;
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_TYPE = 'image/jpeg';

export const DEFAULT_KEYWORDS = [
  'event equipment hire Gweru',
  'event equipment suppliers Gweru',
  'wedding equipment hire Gweru',
  'wedding equipment hire Midlands',
  'event rentals Midlands Province',
  'chair hire Gweru',
  'chairs for hire Gweru',
  'Tiffany chairs for hire Gweru',
  'table hire Gweru',
  'tables for hire Gweru',
  'tent hire Gweru',
  'tents for hire Gweru',
  'marquee hire Gweru',
  'wedding tents Gweru',
  'PA system hire Gweru',
  'sound system hire Gweru',
  'stage hire Gweru',
  'event lighting hire Gweru',
  'event decoration hire Gweru',
  'VIP furniture hire Gweru',
  'party equipment hire Gweru',
  'event hire Mkoba Gweru',
  'Bafethu Events'
].join(', ');

export const HOME_FAQS = [
  {
    question: 'Where can I hire chairs in Gweru?',
    answer:
      'Bafethu Events & Logistics provides chair hire in Gweru and surrounding areas, including Tiffany chairs, Phoenix chairs, plastic chairs, and conference seating for weddings, corporate events, and church gatherings.'
  },
  {
    question: 'Do you offer table and tent hire in Gweru?',
    answer:
      'Yes. We hire round tables, trestle tables, cocktail tables, peg and pole tents, frame tents, stretch tents, and gazebos across Gweru, Midlands Province, and Bulawayo with delivery and setup.'
  },
  {
    question: 'What event equipment can I hire from Bafethu in Zimbabwe?',
    answer:
      'Our catalog includes chairs, tables, tents, PA systems, stages, lighting, decorations, and VIP lounge furniture for weddings, graduations, memorials, birthdays, and corporate functions.'
  },
  {
    question: 'Does Bafethu deliver and set up equipment in Gweru?',
    answer:
      'Yes. We deliver, assemble, and collect hired equipment. Our team serves Gweru, Mkoba, Midlands Province, Bulawayo, and nearby districts with reliable on-time logistics.'
  },
  {
    question: 'How do I get a quotation for event hire in Gweru?',
    answer: `Contact us via WhatsApp at ${business.phones[0]}, call ${business.phones.join(' or ')}, email ${business.email}, or use the contact form on our website for a custom quote.`
  }
];

export const SERVICES_FAQS = [
  {
    question: 'Can I hire several equipment categories for one event?',
    answer:
      'Yes. Chairs, tables, tents, PA systems, stage, lighting, décor and VIP furniture can be combined into one quotation so a single crew handles delivery, setup and collection.'
  },
  {
    question: 'How far in advance should I book event equipment in Gweru?',
    answer:
      'Book as early as your date is confirmed, especially for weddings and graduations where tents, stages and Tiffany chairs are in demand. Short-notice requests are accepted where stock is available.'
  },
  {
    question: 'Do you deliver outside Gweru?',
    answer:
      'We deliver across Gweru and surrounding areas, with Midlands Province and Bulawayo events arranged in advance so transport and crew time can be scheduled.'
  },
  {
    question: 'How is event equipment hire priced?',
    answer:
      'Every quotation is itemised by equipment, quantity, delivery distance, setup time and event duration. There are no fixed online prices because each event layout is different.'
  }
];

const staticPageSeo = {
  home: {
    path: '/',
    title: 'Event Equipment Hire Gweru | Bafethu Events & Logistics',
    description:
      'Hire chairs, tables, tents, PA systems, stages, lighting and décor in Gweru from Bafethu Events & Logistics. Delivery, setup and collection across Midlands Province.',
    keywords:
      'event equipment hire Gweru, wedding equipment hire Gweru, chair hire Gweru, table hire Gweru, tent hire Gweru, PA system hire Gweru, party equipment hire Gweru'
  },
  about: {
    path: '/about',
    title: 'About Bafethu Events | Gweru Event Hire & Logistics Company',
    description:
      'Meet Gweru\'s event equipment hire team. Bafethu Events & Logistics supplies chairs, tables, tents, PA systems and staging across Gweru, Midlands Province and Bulawayo.',
    keywords:
      'about Bafethu Events, event company Gweru, event logistics Gweru, equipment rental company Zimbabwe, event equipment suppliers Gweru'
  },
  services: {
    path: '/services',
    title: 'Event Equipment Hire Gweru | Chairs, Tables, Tents & PA',
    description:
      'Hire chairs, tables, tents, PA systems, stages, lighting, decorations and VIP furniture in Gweru, Zimbabwe. Delivery, setup and collection across Midlands and Bulawayo.',
    keywords:
      'event equipment hire Gweru, chair hire Gweru, table hire Gweru, tent hire Gweru, PA hire Gweru, stage hire Gweru, event decorations Gweru, VIP furniture hire Gweru'
  },
  projects: {
    path: '/projects',
    title: 'Event Equipment & Setup Gallery | Bafethu Events Gweru',
    description:
      'Explore Bafethu event equipment photos and setup inspiration, including tents, seating, décor, sound systems, and staging in Gweru and Midlands Province.',
    keywords:
      'event projects Gweru, wedding setups Gweru, corporate event staging Zimbabwe, Bafethu portfolio'
  },
  contact: {
    path: '/contact',
    title: 'Contact Bafethu Events Gweru | Chair & Tent Hire Quotes',
    description:
      'Request a free quote for chair, table, tent, PA and stage hire in Gweru. Call, WhatsApp or email Bafethu Events & Logistics for fast event equipment quotations.',
    keywords:
      'contact event hire Gweru, chair hire quote Gweru, tent hire quote Gweru, Bafethu Events contact'
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy Policy | Bafethu Events & Logistics Gweru',
    description:
      'Privacy policy for Bafethu Events & Logistics. Learn how we handle enquiries and booking information for event equipment hire in Gweru, Zimbabwe.',
    keywords: 'Bafethu privacy policy, event hire privacy Gweru'
  },
  terms: {
    path: '/terms',
    title: 'Terms & Conditions | Bafethu Events & Logistics Gweru',
    description:
      'Terms and conditions for hiring event equipment from Bafethu Events & Logistics in Gweru, Midlands Province and Bulawayo, Zimbabwe.',
    keywords: 'Bafethu terms, event hire terms Gweru, equipment rental terms Zimbabwe'
  }
};

const servicePageSeo = Object.fromEntries(
  servicePages.map((page) => [
    page.slug,
    {
      path: page.path,
      title: page.title,
      description: page.description,
      keywords: page.keywords
    }
  ])
);

export const pageSeo = {
  ...staticPageSeo,
  ...servicePageSeo
};

export function absoluteUrl(path = '/') {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }
  return new URL(path, `${SITE_URL}/`).toString();
}

export function getCanonical(path = '/') {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  if (normalizedPath === '/') {
    return `${SITE_URL}/`;
  }
  return `${SITE_URL}${normalizedPath.replace(/\/$/, '')}`;
}

function toInternationalPhone(phone) {
  return `+263${phone.replace(/^0/, '')}`;
}

export function buildLocalBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: business.name,
    alternateName: 'Bafethu Events',
    description: `${business.tagline}. Event equipment hire and logistics based in ${business.location}.`,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo-640.webp`,
    image: [DEFAULT_OG_IMAGE],
    telephone: business.phones.map(toInternationalPhone),
    email: business.email,
    priceRange: '$$',
    currenciesAccepted: 'USD, ZWG',
    paymentAccepted: 'Cash, EcoCash, Bank transfer',
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.streetAddress,
      addressLocality: business.locality,
      addressRegion: business.region,
      addressCountry: business.country
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: business.coordinates.lat,
      longitude: business.coordinates.lng
    },
    hasMap: business.googleMapsUrl,
    areaServed: business.coverage.map((area) => ({
      '@type': area === 'Midlands Province' ? 'AdministrativeArea' : 'City',
      name: area
    })),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: toInternationalPhone(business.phones[0]),
      contactType: 'customer service',
      areaServed: 'ZW',
      availableLanguage: ['en', 'sn', 'nd']
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday'
        ],
        opens: '08:00',
        closes: '18:00'
      }
    ],
    sameAs: [business.facebookUrl, `https://wa.me/${WHATSAPP_NUMBER}`],
    knowsAbout: services.map((service) => `${service.title} in Gweru, Zimbabwe`),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Event Equipment Hire in Gweru',
      itemListElement: services.map((service, index) => ({
        '@type': 'Offer',
        position: index + 1,
        url: getCanonical(service.path),
        itemOffered: {
          '@type': 'Service',
          name: `${service.title} in Gweru`,
          description: service.description,
          url: getCanonical(service.path),
          areaServed: [
            { '@type': 'City', name: 'Gweru' },
            { '@type': 'AdministrativeArea', name: 'Midlands Province' }
          ]
        }
      }))
    }
  };
}

export function buildBreadcrumbJsonLd(items = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: getCanonical(item.path)
    }))
  };
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: business.name,
    description: pageSeo.home.description,
    inLanguage: 'en-ZW',
    publisher: {
      '@id': `${SITE_URL}/#organization`
    }
  };
}

export function buildFaqJsonLd(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };
}

export function buildServiceJsonLd(page) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${getCanonical(page.path)}#service`,
    name: page.h1,
    serviceType: `${page.serviceTitle} in Gweru`,
    category: 'Event equipment hire',
    description: page.description,
    url: getCanonical(page.path),
    image: absoluteUrl(page.hero.src),
    provider: {
      '@id': `${SITE_URL}/#organization`
    },
    areaServed: [
      { '@type': 'City', name: 'Gweru' },
      { '@type': 'AdministrativeArea', name: 'Midlands Province' }
    ],
    audience: {
      '@type': 'Audience',
      audienceType: 'Weddings, corporate events, graduations, church gatherings and private functions'
    },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: getCanonical('/contact'),
      servicePhone: {
        '@type': 'ContactPoint',
        telephone: toInternationalPhone(business.phones[0]),
        contactType: 'customer service'
      }
    },
    mainEntityOfPage: getCanonical(page.path)
  };
}

export function buildServiceListJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Event Equipment Hire Services in Gweru',
    itemListElement: services.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `${service.title} in Gweru`,
      url: getCanonical(service.path)
    }))
  };
}
