import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiGrid, FiHome, FiPhoneCall } from 'react-icons/fi';
import Seo from '../components/Seo.jsx';
import { business, WHATSAPP_NUMBER } from '../data/business.js';

function NotFound() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Bafethu Events & Logistics, I was looking for something on your website and could not find it. Please help.'
  )}`;

  return (
    <>
      <Seo
        title="Page Not Found | Bafethu Events & Logistics"
        description="The page you are looking for could not be found. Browse Bafethu Events & Logistics equipment hire services in Gweru or contact us for help."
        path="/"
        noindex
      />

      <section className="not-found-section">
        <div className="not-found-overlay" aria-hidden="true" />
        <div className="container not-found-inner">
          <motion.div
            className="not-found-card"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="not-found-code" aria-hidden="true">404</span>
            <span className="hero-eyebrow">PAGE NOT FOUND</span>
            <h1>This page has moved on</h1>
            <p>
              The link may be old, misspelled, or the page may have been moved. Let&apos;s
              get you back to the celebration.
            </p>

            <div className="not-found-actions">
              <Link to="/" className="not-found-btn-primary">
                <FiHome /> Back to Home
              </Link>
              <Link to="/services" className="not-found-btn-ghost">
                <FiGrid /> Browse Services
              </Link>
            </div>

            <div className="not-found-help">
              <span>Need a hand?</span>
              <a href={`tel:${business.phones[0]}`}>
                <FiPhoneCall /> {business.phones[0]}
              </a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer">
                WhatsApp us <FiArrowRight />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default NotFound;
