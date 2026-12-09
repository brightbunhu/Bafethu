import { FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { business, WHATSAPP_NUMBER } from '../data/business.js';
import { servicePages } from '../data/servicePages.js';

const logo = '/brand/logo-320.webp';
function Footer({ onOpenCookieSettings }) {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    business.whatsappMessage
  )}`;

  return (
    <footer className="premium-footer">
      <div className="container footer-upper-grid">
        <div className="footer-col-info">
          <Link to="/" className="brand footer-brand">
            <img className="brand-logo" src={logo} alt="Bafethu Events logo" width="48" height="48" />
            <span className="brand-text">
              <strong className="brand-name">BAFETHU</strong>
              <small className="brand-sub">Events & Logistics</small>
            </span>
          </Link>
          <p className="footer-slogan">{business.slogan}</p>
          <p className="footer-company-desc">
            Creating memorable events with premium equipment rentals and exceptional staging logistics across Gweru, Midlands, and Bulawayo.
          </p>
          <div className="footer-social-row" aria-label="Social media links">
            <a href={business.facebookUrl} target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="WhatsApp">
              <FaWhatsapp />
            </a>
          </div>
        </div>

        <div className="footer-col-links">
          <h3>Equipment Hire</h3>
          <ul>
            {servicePages.map((page) => (
              <li key={page.slug}>
                <Link to={page.path}>{page.navLabel} in Gweru</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col-contact">
          <h3>Contact Us</h3>
          <ul className="footer-contact-list">
            <li>
              <FiPhone />
              <span>
                {business.phones.map((phone, index) => (
                  <span key={phone}>
                    {index > 0 && ' / '}
                    <a href={`tel:+263${phone.replace(/^0/, '')}`}>{phone}</a>
                  </span>
                ))}
              </span>
            </li>
            <li>
              <FiMail />
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </li>
            <li>
              <FiMapPin />
              <span>
                {business.location}{' '}
                <a
                  href={business.googleDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Get directions
                </a>
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="container bottom-bar-inner">
          <span className="copyright-text">
            © {new Date().getFullYear()} Bafethu Events & Logistics. All rights reserved. | Developed by <a href="https://bunhu.biznest.co.zw" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: 'var(--accent-blue)' }}>Bright Tavonga Bunhu</a>
          </span>
          <div className="bottom-policy-links">
            <Link to="/privacy">Privacy &amp; Cookies</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
            {onOpenCookieSettings && (
              <button
                type="button"
                className="footer-cookie-btn"
                onClick={onOpenCookieSettings}
              >
                Cookie Settings
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
