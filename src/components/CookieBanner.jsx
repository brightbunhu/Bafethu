import { AnimatePresence, motion } from 'framer-motion';
import { Check, Cookie, ShieldCheck, X } from 'lucide-react';
import { Link } from 'react-router-dom';

function CookieBanner({ isOpen, currentChoice, onAccept, onDecline }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          className="cookie-consent-backdrop"
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-banner-title"
          aria-describedby="cookie-banner-desc"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 28 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        >
          <div className="cookie-consent-card">
            <div className="cookie-banner-header">
              <div className="cookie-banner-icon" aria-hidden="true">
                <Cookie size={20} />
              </div>
              <div>
                <h2 id="cookie-banner-title" className="cookie-banner-title">
                  Cookies &amp; Privacy Notice
                </h2>
                <span className="cookie-banner-subtitle">
                  <ShieldCheck size={13} /> Bafethu Events &amp; Logistics
                </span>
              </div>
            </div>

            <p id="cookie-banner-desc" className="cookie-banner-text">
              We use essential browser storage and a consent preference cookie to keep this website
              working smoothly, alongside third-party services such as Google Fonts, image delivery,
              EmailJS enquiry forms, and embedded maps. Please choose whether to accept or decline
              cookies for this visit.{' '}
              <Link to="/privacy#cookies" className="cookie-policy-link">
                Read Privacy &amp; Cookie Policy
              </Link>
              .
            </p>

            {currentChoice && (
              <p className="cookie-current-choice">
                Current visit choice: <strong>{currentChoice}</strong>
              </p>
            )}

            <div className="cookie-banner-actions">
              <button
                type="button"
                className="btn-cookie-decline"
                onClick={onDecline}
              >
                <X size={16} /> Decline
              </button>
              <button
                type="button"
                className="btn-cookie-accept"
                onClick={onAccept}
              >
                <Check size={16} /> Accept
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

export default CookieBanner;
