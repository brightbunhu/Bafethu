import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import { FiClock, FiMail, FiMapPin, FiPhone, FiCheck } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import { pageSeo } from '../data/seo.js';
import { business, WHATSAPP_NUMBER } from '../data/business.js';
import { servicePageBySlug } from '../data/servicePages.js';
import { trackEvent } from '../lib/tracking.js';

const logo = '/brand/logo-640.webp';

const serviceToEquipment = {
  'Chair Hire': 'Chairs',
  'Table Hire': 'Tables',
  'Tent Hire': 'Tents',
  'PA Systems': 'PA Systems',
  'Stage Hire': 'Stage Hire',
  Lighting: 'Lighting',
  Decorations: 'Decorations',
  'VIP Furniture': 'VIP Furniture'
};

const initialForm = {
  name: '',
  phone: '',
  email: '',
  eventType: '',
  eventDate: '',
  requestType: 'quotation',
  equipmentRequired: [],
  customEquipmentRequired: '',
  servicesNeeded: [],
  customServiceNeeded: '',
  message: ''
};

const equipmentOptions = [
  'Chairs', 
  'Tables', 
  'Tents', 
  'PA Systems', 
  'Stage Hire', 
  'Lighting', 
  'Decorations', 
  'VIP Furniture',
  'Other'
];

const serviceOptions = [
  'MC',
  'DJ',
  'Catering Services',
  'Other'
];

const emailJsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
const emailJsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

function Contact() {
  const [searchParams] = useSearchParams();
  const requestedService = servicePageBySlug[searchParams.get('service')] || null;
  const [form, setForm] = useState(() => {
    if (!requestedService) {
      return initialForm;
    }
    const equipment = serviceToEquipment[requestedService.serviceTitle];
    return {
      ...initialForm,
      equipmentRequired: equipment ? [equipment] : [],
      message: `I would like a quotation for ${requestedService.serviceTitle.toLowerCase()} in Gweru. Event date: ___. Guest count: ___. Venue: ___.`
    };
  });
  const [status, setStatus] = useState('');
  const [isSending, setIsSending] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const toggleEquipment = (value) => {
    setForm((current) => {
      const isSelected = current.equipmentRequired.includes(value);
      const nextEquipment = isSelected
        ? current.equipmentRequired.filter((item) => item !== value)
        : [...current.equipmentRequired, value];
      
      const nextForm = {
        ...current,
        equipmentRequired: nextEquipment
      };
      
      if (value === 'Other' && isSelected) {
        nextForm.customEquipmentRequired = '';
      }
      return nextForm;
    });
  };

  const toggleService = (value) => {
    setForm((current) => {
      const isSelected = current.servicesNeeded.includes(value);
      const nextServices = isSelected
        ? current.servicesNeeded.filter((item) => item !== value)
        : [...current.servicesNeeded, value];
      
      const nextForm = {
        ...current,
        servicesNeeded: nextServices
      };
      
      if (value === 'Other' && isSelected) {
        nextForm.customServiceNeeded = '';
      }
      return nextForm;
    });
  };

  const sendInquiry = async (event) => {
    event.preventDefault();
    if (!emailJsServiceId || !emailJsTemplateId || !emailJsPublicKey) {
      setStatus(`The contact form is being configured. Please email ${business.email} or contact us on WhatsApp.`);
      return;
    }

    setIsSending(true);
    setStatus('Sending your inquiry...');

    try {
      const selectedServices = form.servicesNeeded.map(service => {
        if (service === 'Other') {
          return form.customServiceNeeded ? `Other: ${form.customServiceNeeded}` : 'Other';
        }
        return service;
      });

      const selectedEquipment = form.equipmentRequired.map(item => {
        if (item === 'Other') {
          return form.customEquipmentRequired ? `Other: ${form.customEquipmentRequired}` : 'Other';
        }
        return item;
      });

      await emailjs.send(
        emailJsServiceId,
        emailJsTemplateId,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim() || 'Not provided',
          reply_to: form.email.trim(),
          phone: form.phone.trim(),
          event_type: form.eventType,
          event_date: form.eventDate,
          services_needed: selectedServices.join(', ') || 'None specified',
          equipment_required: selectedEquipment.join(', ') || 'None specified',
          request_type:
            form.requestType === 'booking' ? 'Ready to book' : 'Quotation request',
          message: form.message.trim() || 'No extra details provided',
          business_name: business.name
        },
        { publicKey: emailJsPublicKey }
      );
      trackEvent(
        form.requestType === 'booking' ? 'booking_request' : 'quote_submit',
        {
          service: requestedService?.serviceTitle || 'General event hire',
          event_type: form.eventType,
          request_type: form.requestType,
          equipment: selectedEquipment.join(', ')
        }
      );
      setStatus('Inquiry sent successfully! Thank you for contacting Bafethu Events & Logistics.');
      setForm(initialForm);
    } catch {
      setStatus(`We couldn't send your inquiry. Please email ${business.email} or contact us on WhatsApp.`);
    } finally {
      setIsSending(false);
    }
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    business.whatsappMessage
  )}`;

  return (
    <>
      <Seo {...pageSeo.contact} />

      {/* Page Hero */}
      <section className="premium-page-hero">
        <div className="container">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="hero-eyebrow">GET IN TOUCH</span>
            <h1>Contact & Enquiries</h1>
            <p>Ready to stage your event? Let's discuss dates, layouts, and equipment options.</p>
          </motion.div>
        </div>
      </section>

      {/* Form and Info Section */}
      <section className="premium-section">
        <div className="container contact-section-inner">
          {/* Logo Display */}
          <motion.div 
            className="contact-logo-display"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <img src={logo} alt="Bafethu Events & Logistics logo" className="contact-page-logo" width="120" height="120" />
            <p className="contact-slogan">{business.slogan}</p>
          </motion.div>
          
          <div className="contact-grid-split">
            {/* Form Column */}
            <motion.div 
              className="contact-form-wrapper"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h3>Request Quotation</h3>
              {requestedService && (
                <p className="contact-context-note">
                  Enquiring about{' '}
                  <Link to={requestedService.path}>{requestedService.h1}</Link>
                </p>
              )}
              <form className="premium-contact-form" id="quote" onSubmit={sendInquiry}>
                <div className="form-group-row">
                  <div className="form-field-wrapper">
                    <label>Your Name</label>
                    <input 
                      name="name" 
                      value={form.name} 
                      onChange={updateField} 
                      placeholder="e.g. Tendai Moyo" 
                      required 
                    />
                  </div>
                  <div className="form-field-wrapper">
                    <label>Phone Number</label>
                    <input 
                      name="phone" 
                      value={form.phone} 
                      onChange={updateField} 
                      placeholder="e.g. +263 77 552 4121" 
                      required 
                    />
                  </div>
                </div>

                <div className="form-group-row">
                  <div className="form-field-wrapper">
                    <label>Email Address</label>
                    <input 
                      name="email" 
                      type="email" 
                      value={form.email} 
                      onChange={updateField} 
                      placeholder="e.g. name@example.com" 
                    />
                  </div>
                  <div className="form-field-wrapper">
                    <label>Event Date</label>
                    <input 
                      name="eventDate" 
                      type="date" 
                      value={form.eventDate} 
                      onChange={updateField} 
                      required 
                    />
                  </div>
                </div>

                <div className="form-field-wrapper">
                  <label>Event Type</label>
                  <select name="eventType" value={form.eventType} onChange={updateField} required>
                    <option value="">Choose event type...</option>
                    <option>Wedding</option>
                    <option>Funeral</option>
                    <option>Birthday</option>
                    <option>Corporate Event</option>
                    <option>Church Gathering</option>
                    <option>Graduation Ceremony</option>
                    <option>Special Occasion</option>
                  </select>
                </div>

                <div className="form-field-wrapper">
                  <label>What do you need from us?</label>
                  <select name="requestType" value={form.requestType} onChange={updateField}>
                    <option value="quotation">Quotation request</option>
                    <option value="booking">Ready to book a date</option>
                  </select>
                </div>

                <div className="form-field-wrapper">
                  <label>Services Needed</label>
                  <div className="equipment-checkbox-grid">
                    {serviceOptions.map((item) => (
                      <label key={item} className="checkbox-item-label">
                        <input
                          type="checkbox"
                          checked={form.servicesNeeded.includes(item)}
                          onChange={() => toggleService(item)}
                        />
                        <span>{item}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {form.servicesNeeded.includes('Other') && (
                  <motion.div 
                    className="form-field-wrapper"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.2 }}
                  >
                    <label>Specify Other Services Required</label>
                    <input 
                      name="customServiceNeeded" 
                      value={form.customServiceNeeded} 
                      onChange={updateField} 
                      placeholder="e.g. Photography, Videography, Security..." 
                      required 
                    />
                  </motion.div>
                )}

                <div className="form-field-wrapper">
                  <label>Equipment Needed</label>
                  <div className="equipment-checkbox-grid">
                    {equipmentOptions.map((item) => (
                      <label key={item} className="checkbox-item-label">
                        <input
                          type="checkbox"
                          checked={form.equipmentRequired.includes(item)}
                          onChange={() => toggleEquipment(item)}
                        />
                        <span>{item}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {form.equipmentRequired.includes('Other') && (
                  <motion.div 
                    className="form-field-wrapper"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.2 }}
                  >
                    <label>Specify Other Equipment Required</label>
                    <input 
                      name="customEquipmentRequired" 
                      value={form.customEquipmentRequired} 
                      onChange={updateField} 
                      placeholder="e.g. Mobile Toilets, Generators, Cold Rooms..." 
                      required 
                    />
                  </motion.div>
                )}

                <div className="form-field-wrapper">
                  <label>Message / Setup Specifics</label>
                  <textarea
                    name="message"
                    rows="5"
                    value={form.message}
                    onChange={updateField}
                    placeholder="Provide details about your guest count, delivery location, and specific styling preferences..."
                  />
                </div>

                <button className="btn-submit-premium" type="submit" disabled={isSending}>
                  {isSending ? 'Sending...' : 'Send Inquiry'}
                </button>
                {status && <p className="form-feedback-status" role="status" aria-live="polite">{status}</p>}
              </form>
            </motion.div>

            {/* Info and Address Column */}
            <motion.div 
              className="contact-info-wrapper"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="contact-details-card">
                <h3>Contact Information</h3>
                <ul className="details-list-premium">
                  <li>
                    <FiPhone />
                    <div>
                      <strong>Call Support</strong>
                      <span>
                        {business.phones.map((phone, index) => (
                          <span key={phone}>
                            {index > 0 && ' / '}
                            <a href={`tel:+263${phone.replace(/^0/, '')}`}>{phone}</a>
                          </span>
                        ))}
                      </span>
                    </div>
                  </li>
                  <li>
                    <FiMail />
                    <div>
                      <strong>Email Enquiries</strong>
                      <a href={`mailto:${business.email}`}>{business.email}</a>
                    </div>
                  </li>
                  <li>
                    <FiMapPin />
                    <div>
                      <strong>Office Address</strong>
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
                    </div>
                  </li>
                  <li>
                    <FiClock />
                    <div>
                      <strong>Operating Hours</strong>
                      <span>Monday - Sunday: 08:00 AM - 06:00 PM</span>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Map Embed */}
              <div className="google-map-card">
                <iframe
                  title="Bafethu Events location map"
                  src={`https://www.google.com/maps?q=${business.coordinates.lat},${business.coordinates.lng}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Social Channels */}
              <div className="contact-social-card">
                <h3>Follow Our Setups</h3>
                <div className="social-pills-row">
                  <a href={business.facebookUrl} target="_blank" rel="noreferrer" className="social-pill-link fb">
                    <FaFacebookF /> Facebook
                  </a>
                  <a href={whatsappUrl} target="_blank" rel="noreferrer" className="social-pill-link wa">
                    <FaWhatsapp /> WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="contact-areas-panel">
            <h2>Event equipment hire across Gweru and Midlands Province</h2>
            <p>
              Bafethu Events &amp; Logistics is based in {business.location}. We
              deliver, set up and collect chairs, tables, tents, PA systems,
              stages, lighting, décor and VIP furniture at homes, churches,
              hotels, halls and outdoor grounds across Gweru. Events in the
              wider Midlands Province and Bulawayo are arranged in advance so
              transport and crew time are confirmed before your date.
            </p>
            <ul className="contact-areas-list">
              {business.coverage.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
            <a
              className="contact-maps-link"
              href={business.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              <FiMapPin /> Find Bafethu Events on Google Maps
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
