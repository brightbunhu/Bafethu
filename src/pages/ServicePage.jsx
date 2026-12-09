import * as Accordion from '@radix-ui/react-accordion';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiCheckCircle, FiClock, FiPhone, FiTruck } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import Seo from '../components/Seo.jsx';
import { business, WHATSAPP_NUMBER } from '../data/business.js';
import {
  SITE_URL,
  buildFaqJsonLd,
  buildServiceJsonLd,
  pageSeo
} from '../data/seo.js';
import { servicePageBySlug } from '../data/servicePages.js';

function buildServiceWhatsappUrl(page) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(page.whatsappMessage)}`;
}

function ServicePage({ page }) {
  const whatsappUrl = buildServiceWhatsappUrl(page);
  const seo = pageSeo[page.slug];
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: page.h1, path: page.path }
  ];
  const relatedPages = page.related
    .map((slug) => servicePageBySlug[slug])
    .filter(Boolean);

  return (
    <>
      <Seo
        {...seo}
        breadcrumbs={breadcrumbs}
        jsonLd={[buildServiceJsonLd(page), buildFaqJsonLd(page.faqs)]}
        image={`${SITE_URL}/og/${page.slug}.jpg`}
        imageAlt={page.hero.alt}
      />

      <section className="premium-page-hero service-page-hero" data-service={page.serviceTitle}>
        <div className="container">
          <Breadcrumbs items={breadcrumbs} />
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="hero-eyebrow">GWERU EVENT EQUIPMENT HIRE</span>
            <h1>{page.h1}</h1>
            <p>
              {page.serviceTitle} delivered, set up and collected across Gweru,
              Midlands Province and Bulawayo.
            </p>
            <div className="hero-cta-group-compact service-hero-actions">
              <a
                className="btn-whatsapp-premium"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                <FaWhatsapp /> WhatsApp for a Quote
              </a>
              <Link className="btn-primary-premium" to={`/contact?service=${page.slug}`}>
                Request a Quotation <ArrowRight />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="premium-section">
        <div className="container service-page-layout">
          <div className="service-page-main">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2>{page.h1}: what you can hire</h2>
              {page.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="service-intro-paragraph">
                  {paragraph}
                </p>
              ))}
            </motion.div>

            <div className="service-options-grid">
              {page.options.map((option, index) => (
                <motion.article
                  className="service-option-card"
                  key={option.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <h3>
                    <FiCheckCircle aria-hidden="true" /> {option.name}
                  </h3>
                  <p>{option.detail}</p>
                </motion.article>
              ))}
            </div>

            <div className="service-planning-block">
              <h2>Planning your {page.serviceTitle.toLowerCase()} in Gweru</h2>
              {page.planning.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>

            <div className="service-inline-links">
              <Link to="/services">Compare all equipment hire services</Link>
              <Link to="/projects">See real setup photos</Link>
              <Link to={`/contact?service=${page.slug}`}>Request a quotation</Link>
            </div>
          </div>

          <motion.aside
            className="service-aside-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <img
              src={page.hero.src}
              alt={page.hero.alt}
              width="640"
              height="480"
              loading="eager"
              decoding="async"
            />
            <h2>Get a {page.serviceTitle.toLowerCase()} quotation</h2>
            <p>
              Send your event date, guest count and venue in Gweru. We reply with
              availability and an itemised quotation.
            </p>
            <a
              className="btn-row-whatsapp"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              <FaWhatsapp /> WhatsApp Quote
            </a>
            <Link className="btn-row-primary" to={`/contact?service=${page.slug}`}>
              Use the enquiry form
            </Link>
            <ul className="service-aside-list">
              <li><FiTruck /> Delivery, setup and collection</li>
              <li><FiClock /> Events across Gweru and Midlands</li>
              <li>
                <FiPhone />
                <a href={`tel:+263${business.phones[0].replace(/^0/, '')}`}>
                  {business.phones[0]}
                </a>
              </li>
            </ul>
          </motion.aside>
        </div>
      </section>

      <section className="premium-section bg-light">
        <div className="container">
          <div className="section-header-centered">
            <span className="section-eyebrow">REAL SETUPS</span>
            <h2>{page.serviceTitle} photos from our events</h2>
            <p>
              Actual equipment and layouts from Bafethu Events &amp; Logistics
              events in Gweru and the Midlands.
            </p>
          </div>
          <div className="service-gallery-grid">
            {page.gallery.map((image) => (
              <figure key={image.src} className="service-gallery-item">
                <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                <figcaption>{image.alt}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="premium-section">
        <div className="container">
          <div className="section-header-centered">
            <span className="section-eyebrow">FREQUENTLY ASKED QUESTIONS</span>
            <h2>{page.serviceTitle} hire questions</h2>
            <p>Straight answers for events in Gweru and Midlands Province.</p>
          </div>

          <Accordion.Root
            type="single"
            defaultValue="service-faq-0"
            collapsible
            className="seo-faq-accordion service-faq-accordion"
          >
            {page.faqs.map((faq, index) => (
              <Accordion.Item
                key={faq.question}
                value={`service-faq-${index}`}
                className="seo-faq-item"
              >
                <Accordion.Header asChild>
                  <h3 className="faq-accordion-heading">
                    <Accordion.Trigger className="faq-accordion-trigger">
                      <span className="faq-trigger-left">
                        <span className="faq-index-badge">0{index + 1}</span>
                        <span className="faq-question-text">{faq.question}</span>
                      </span>
                      <span className="faq-chevron-pill" aria-hidden="true">
                        <ChevronDown size={18} />
                      </span>
                    </Accordion.Trigger>
                  </h3>
                </Accordion.Header>
                <Accordion.Content forceMount className="faq-accordion-content">
                  <div className="faq-accordion-content-inner">
                    <p>{faq.answer}</p>
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      </section>

      {relatedPages.length > 0 && (
        <section className="premium-section bg-light">
          <div className="container">
            <div className="section-header-centered">
              <span className="section-eyebrow">KEEP PLANNING</span>
              <h2>Related equipment hire in Gweru</h2>
            </div>
            <div className="related-services-grid">
              {relatedPages.map((related) => (
                <Link
                  className="related-service-card"
                  key={related.slug}
                  to={related.path}
                >
                  <img src={related.hero.src} alt={related.hero.alt} loading="lazy" />
                  <span>
                    <strong>{related.navLabel}</strong>
                    <small>{related.h1}</small>
                  </span>
                  <ArrowRight aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <motion.section
        className="premium-cta-strip-banner"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container cta-banner-inner">
          <div className="cta-banner-text">
            <h2>Need {page.serviceTitle.toLowerCase()} for your date?</h2>
            <p>
              Tell us your guest count and venue in Gweru for a clear, itemised
              quotation.
            </p>
          </div>
          <div className="cta-banner-buttons">
            <Link to={`/contact?service=${page.slug}`} className="btn-cta-primary">
              Request Quote
            </Link>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-cta-secondary">
              <FaWhatsapp /> WhatsApp Us
            </a>
          </div>
        </div>
      </motion.section>
    </>
  );
}

export default ServicePage;
