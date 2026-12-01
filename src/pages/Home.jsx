import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Accordion from '@radix-ui/react-accordion';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronDown, HelpCircle, MessageCircle, Sparkles } from 'lucide-react';
import {
  FiClock,
  FiDollarSign,
  FiMapPin,
  FiShield,
  FiTruck,
  FiUsers,
  FiMail,
  FiPhone,
  FiArrowRight,
  FiStar,
  FiCheckCircle,
  FiGrid,
  FiX,
  FiMessageSquare,
  FiChevronLeft,
  FiChevronRight
} from 'react-icons/fi';
import { 
  FaChair, 
  FaCouch, 
  FaVolumeUp, 
  FaCampground, 
  FaLightbulb, 
  FaBorderAll, 
  FaSmile, 
  FaCalendarAlt,
  FaWhatsapp 
} from 'react-icons/fa';
import { GiTable, GiPartyPopper, GiSoundWaves } from 'react-icons/gi';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import { HOME_FAQS, buildFaqJsonLd, pageSeo } from '../data/seo.js';
import { business, WHATSAPP_NUMBER } from '../data/business.js';
import { projects } from '../data/projects.js';
import { services } from '../data/services.js';

// Counter component that animates when it is scrolled into view
function AnimatedCounter({ endValue, label, icon }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const end = parseInt(endValue, 10);
          const duration = 1500; // ms
          const increment = end / (duration / 16); // ~60fps
          
          const counterInterval = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(counterInterval);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [endValue, hasAnimated]);

  return (
    <div className="premium-stat-card" ref={elementRef}>
      <span className="stat-card-icon">{icon}</span>
      <div className="stat-card-text">
        <div className="stat-card-number">
          {count}
          {endValue.includes('+') ? '+' : ''}
        </div>
        <div className="stat-card-label">{label}</div>
      </div>
    </div>
  );
}

const heroImages = [
  'https://images.unsplash.com/photo-1675376616537-c8aa9ddc9977?auto=format&w=1400&q=80',
  'https://images.unsplash.com/photo-1696271026800-0959e9cbf38c?auto=format&w=1400&q=80',
  'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&w=1400&q=80',
  'https://images.unsplash.com/photo-1560439514-0fc9d2cd5e1b?auto=format&w=1400&q=80',
  'https://images.unsplash.com/photo-1661693758705-4fa65572bced?auto=format&w=1400&q=80',
  'https://images.unsplash.com/photo-1644665088789-b5a3de58f278?auto=format&w=1400&q=80'
];

const heroImagesPortrait = [
  'https://images.unsplash.com/photo-1675376616537-c8aa9ddc9977?auto=format&w=900&q=80',
  'https://images.unsplash.com/photo-1696271026800-0959e9cbf38c?auto=format&w=900&q=80',
  'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&w=900&q=80',
  'https://images.unsplash.com/photo-1560439514-0fc9d2cd5e1b?auto=format&w=900&q=80',
  'https://images.unsplash.com/photo-1661693758705-4fa65572bced?auto=format&w=900&q=80',
  'https://images.unsplash.com/photo-1644665088789-b5a3de58f278?auto=format&w=900&q=80'
];

const heroImageAlts = [
  'Tent hire for weddings in Gweru Zimbabwe',
  'Chair hire and seating layouts in Gweru',
  'VIP lounge furniture hire Gweru events',
  'Corporate stage and PA system hire Gweru',
  'Graduation event equipment hire Midlands Zimbabwe',
  'Memorial service tent and chair hire Gweru'
];

const heroCaptions = [
  'Exquisite Wedding Tent Staging',
  'Prismatic Seating Layouts',
  'Luxury VIP Lounge Setup',
  'High-Profile Corporate Stage',
  'Dignified Graduation Ceremony',
  'Sober Memorial Gathering Shelter'
];

const serviceIcons = [
  <FaChair />,       // Chair Hire
  <GiTable />,       // Table Hire
  <FaCampground />,  // Tent Hire
  <FaVolumeUp />,    // PA Systems
  <FiGrid />,        // Stage Hire
  <FaLightbulb />,   // Lighting
  <GiPartyPopper />, // Decorations
  <FaCouch />        // VIP Furniture
];

const reasons = [
  { icon: <FiDollarSign />, title: 'Affordable Pricing', text: 'Premium event rentals tailored to your budget without compromising on quality or aesthetics.' },
  { icon: <FiShield />, title: 'Quality Equipment', text: 'Meticulously cleaned, polished, and fully functional systems that look spectacular at every venue.' },
  { icon: <FiUsers />, title: 'Professional Staff', text: 'Highly experienced technicians, event setup crews, and coordinators focused on your peace of mind.' },
  { icon: <FiTruck />, title: 'Reliable Delivery', text: 'Punctual, guaranteed delivery and complete event staging. We arrive early, every single time.' }
];

const testimonials = [
  {
    name: 'Sarah Moyo',
    event: 'Wedding Reception',
    rating: 5,
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    review: 'Bafethu made our wedding absolutely perfect! The tents, tiffany chairs, and VIP stage setup were breathtaking. Their staff worked tirelessly to ensure every single detail was spectacular.',
    location: 'Gweru'
  },
  {
    name: 'John Nkomo',
    event: 'Corporate AGM',
    rating: 5,
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    review: 'Extremely professional PA sound system setup and clean corporate chairs for our regional conference. The acoustics were pristine, and the technical team was on standby throughout.',
    location: 'Bulawayo'
  },
  {
    name: 'Grace Dube',
    event: 'Memorial Service',
    rating: 5,
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    review: 'During a very difficult period for our family, Bafethu provided respectful, efficient, and compassionate service. Tents and chairs were set up promptly and respectfully.',
    location: 'Mkoba'
  }
];

const projectCategories = ['All', 'Weddings', 'Corporate', 'Church', 'Graduation', 'Birthday', 'Funeral'];

function Home() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    business.whatsappMessage
  )}`;

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);

  // Contact Form State
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    email: '',
    eventDate: '',
    eventType: '',
    equipmentNeeded: [],
    message: ''
  });
  const [formStatus, setFormStatus] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setContactForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (item) => {
    setContactForm((prev) => {
      const current = prev.equipmentNeeded;
      const updated = current.includes(item)
        ? current.filter((i) => i !== item)
        : [...current, item];
      return { ...prev, equipmentNeeded: updated };
    });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormStatus('Sending your request...');
    
    // Simulate API call
    setTimeout(() => {
      setFormStatus('Thank you! Your quotation request has been received. We will contact you shortly.');
      setContactForm({
        name: '',
        phone: '',
        email: '',
        eventDate: '',
        eventType: '',
        equipmentNeeded: [],
        message: ''
      });
    }, 1200);
  };

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.eventType === activeCategory);

  return (
    <>
      <Seo
        {...pageSeo.home}
        jsonLd={[buildFaqJsonLd(HOME_FAQS)]}
      />

      {/* Hero Section */}
      <section id="home" className="premium-hero">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImageIndex}
            className="hero-bg-slide"
            style={{
              '--hero-image-wide': `url(${heroImages[currentImageIndex]})`,
              '--hero-image-tall': `url(${heroImagesPortrait[currentImageIndex]})`
            }}
            role="img"
            aria-label={heroImageAlts[currentImageIndex]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
          />
        </AnimatePresence>
        <div className="hero-bg-overlay" aria-hidden="true"></div>

        <div className="container hero-layout-grid">
          <motion.div
            className="hero-text-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="hero-compact-title">
              Event Equipment Hire<br />in Gweru, Zimbabwe
            </h1>
            <p className="hero-desc-compact">
              Hire chairs, tables, tents, PA systems, stages, lighting and décor in Gweru for weddings, corporate events, graduations, church gatherings and special occasions across Midlands Province and Bulawayo.
            </p>

            <div className="hero-cta-group-compact">
              <Link className="btn-primary-premium" to="/contact">
                Get a Free Quote
              </Link>
              <a className="btn-whatsapp-premium" href={whatsappUrl} target="_blank" rel="noreferrer">
                <FaWhatsapp /> Chat on WhatsApp
              </a>
            </div>

            <div className="hero-slide-meta">
              <span className="hero-slide-caption">{heroCaptions[currentImageIndex]}</span>
              <div className="hero-slide-controls">
                <button
                  type="button"
                  className="hero-nav-arrow"
                  onClick={() =>
                    setCurrentImageIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length)
                  }
                  aria-label="Previous slide"
                >
                  <FiChevronLeft />
                </button>
                <div className="hero-carousel-dots" aria-label="Hero image selector">
                  {heroImages.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`carousel-dot-btn ${idx === currentImageIndex ? 'active' : ''}`}
                      onClick={() => setCurrentImageIndex(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      aria-current={idx === currentImageIndex ? 'true' : undefined}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="hero-nav-arrow"
                  onClick={() => setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)}
                  aria-label="Next slide"
                >
                  <FiChevronRight />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Animated Statistics Section — commented out (business started July 2026)
      <section className="premium-stats-section">
        <div className="container">
          <div className="stats-layout-grid">
            <AnimatedCounter endValue="500+" label="Successful Events" icon={<FaSmile />} />
            <AnimatedCounter endValue="300+" label="Happy Clients" icon={<FiUsers />} />
            <AnimatedCounter endValue="10+" label="Years Experience" icon={<FaCalendarAlt />} />
            <AnimatedCounter endValue="50+" label="Equipment Types" icon={<FaBorderAll />} />
          </div>
        </div>
      </section>
      */}

      {/* Services Preview Grid */}
      <section id="services" className="premium-section bg-light">
        <div className="container">
          <motion.div
            className="section-header-centered"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-eyebrow">OUR SERVICE OFFERINGS</span>
            <h2>Chair, Table &amp; Tent Hire in Gweru</h2>
            <p>From Tiffany chairs and round tables to marquees and PA systems — Bafethu delivers and sets up event equipment across Gweru, Mkoba, Midlands and Bulawayo.</p>
          </motion.div>

          <div className="premium-services-grid">
            {services.slice(0, 4).map((service, index) => (
              <motion.article 
                className="premium-service-card" 
                key={service.title}
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileTap={{ scale: 0.98 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <div className="service-card-image-box">
                  <img src={service.image} alt={`${service.title} in Gweru Zimbabwe`} loading="lazy" decoding="async" />
                  <div className="service-card-icon-overlay">
                    {serviceIcons[index] || <FiCheckCircle />}
                  </div>
                </div>
                <div className="service-card-details">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="service-card-features-tag">
                    {service.features.slice(0, 3).map(f => (
                      <span key={f} className="feature-pill">{f}</span>
                    ))}
                  </div>
                  <Link to="/services" className="service-details-action">
                    View Details <FiArrowRight />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            className="section-preview-actions"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link to="/services" className="btn-primary-premium">
              View All Services <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="about" className="premium-section">
        <div className="container">
          <motion.div
            className="section-header-centered"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-eyebrow">UNMATCHED SERVICE STANDARDS</span>
            <h2>Why Choose Bafethu Events?</h2>
            <p>We combine premium quality equipment with meticulous planning and timing to ensure your special day runs without a hitch.</p>
          </motion.div>

          <div className="why-choose-grid">
            {reasons.map((reason, index) => (
              <motion.div 
                className="why-choose-card" 
                key={reason.title}
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <div className="why-choose-icon-frame">{reason.icon}</div>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Grid (Portfolio Showcase) */}
      <section id="projects" className="premium-section bg-light">
        <div className="container">
          <motion.div
            className="section-header-centered"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-eyebrow">PORTFOLIO</span>
            <h2>Featured Event Staging</h2>
            <p>Browse through some of our recent professional setups and gatherings successfully staged across Zimbabwe.</p>
          </motion.div>

          {/* Responsive Portfolio Grid */}
          <div className="portfolio-masonry-grid">
            {projects.slice(0, 4).map((project, idx) => (
              <motion.button
                type="button"
                key={`${project.title}-${idx}`}
                className="portfolio-item-card"
                onClick={() => setLightboxImage(project)}
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileTap={{ scale: 0.98 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                aria-label={`View ${project.title} in ${project.location}`}
              >
                <div className="portfolio-card-img-wrapper">
                  <img src={project.image} alt={`${project.title} in ${project.location}`} loading="lazy" decoding="async" />
                  <div className="portfolio-card-hover-overlay">
                    <div className="overlay-content-block">
                      <span className="overlay-tag">{project.eventType}</span>
                      <h4>{project.title}</h4>
                      <span className="overlay-loc"><FiMapPin /> {project.location}</span>
                      <span className="overlay-action-btn">Tap to Expand</span>
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          <motion.div
            className="section-preview-actions"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link to="/projects" className="btn-primary-premium">
              View All Projects <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="premium-section testimonials-slider-bg">
        <div className="container">
          <motion.div
            className="section-header-centered text-white"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-eyebrow text-accent">WHAT OUR CLIENTS SAY</span>
            <h2 className="text-white">Success Stories</h2>
            <p className="text-gray-light">Read direct feedback from couple celebrations, corporate organizers, and community representatives.</p>
          </motion.div>

          <div className="testimonials-carousel-wrapper">
            <div className="carousel-slide-outer">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonialIndex}
                  className="premium-testimonial-card"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="testimonial-upper-stars">
                    {[...Array(testimonials[currentTestimonialIndex].rating)].map((_, i) => (
                      <FiStar key={i} className="star-filled-icon" />
                    ))}
                  </div>
                  <p className="testimonial-text">
                    "{testimonials[currentTestimonialIndex].review}"
                  </p>
                  
                  <div className="testimonial-client-row">
                    <img 
                      className="client-avatar-photo" 
                      src={testimonials[currentTestimonialIndex].photo} 
                      alt={testimonials[currentTestimonialIndex].name} 
                    />
                    <div className="client-meta-info">
                      <strong className="client-name">{testimonials[currentTestimonialIndex].name}</strong>
                      <span className="client-event-desc">
                        {testimonials[currentTestimonialIndex].event} • {testimonials[currentTestimonialIndex].location}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Testimonial Selectors */}
            <div className="testimonial-dot-selectors">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`testimonial-selector-dot ${index === currentTestimonialIndex ? 'active' : ''}`}
                  onClick={() => setCurrentTestimonialIndex(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Local SEO FAQ */}
      <section id="faq" className="premium-section bg-light">
        <div className="container">
          <motion.div
            className="section-header-centered"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="section-eyebrow">GWERU EVENT HIRE FAQ</span>
            <h2>Common Questions About Event Equipment Hire in Gweru</h2>
            <p>Tap any question below for quick answers on chairs, tables, tents, delivery, and event booking across Gweru and Zimbabwe.</p>
          </motion.div>

          <div className="faq-layout-shell">
            <Accordion.Root
              type="single"
              defaultValue="faq-0"
              collapsible
              className="seo-faq-accordion"
            >
              {HOME_FAQS.map((faq, index) => (
                <Accordion.Item
                  key={faq.question}
                  value={`faq-${index}`}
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

            <motion.aside
              className="faq-quick-help-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.15 }}
            >
              <div className="faq-help-badge">
                <HelpCircle size={16} />
                <span>Fast Event Support</span>
              </div>
              <h3>Need a custom quote for your date?</h3>
              <p>
                Tell us your guest count, venue in Gweru or Midlands, and equipment list — we reply quickly with availability and pricing.
              </p>
              <div className="faq-help-actions">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-whatsapp-premium"
                >
                  <MessageCircle size={17} /> Ask on WhatsApp
                </a>
                <Link to="/contact" className="btn-primary-premium">
                  <Sparkles size={16} /> Get Free Quote
                </Link>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* Booking CTA Banner */}
      <motion.section
        className="premium-cta-strip-banner"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container cta-banner-inner">
          <div className="cta-banner-text">
            <h2>Planning Your Next Event?</h2>
            <p>Receive a fully itemized, custom equipment rental quotation within 24 hours.</p>
          </div>
          <div className="cta-banner-buttons">
            <Link to="/contact" className="btn-cta-primary">Request Quote</Link>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-cta-secondary">
              <FaWhatsapp /> WhatsApp Us
            </a>
          </div>
        </div>
      </motion.section>

      {/* Accessible Lightbox Modal (Radix UI Dialog + Framer Motion) */}
      <Dialog.Root open={Boolean(lightboxImage)} onOpenChange={(open) => !open && setLightboxImage(null)}>
        <AnimatePresence>
          {lightboxImage && (
            <Dialog.Portal forceMount>
              <Dialog.Overlay asChild>
                <motion.div
                  className="portfolio-lightbox-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Dialog.Content asChild>
                    <motion.div
                      className="lightbox-modal-box"
                      initial={{ opacity: 0, scale: 0.94, y: 16 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.94, y: 16 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                    >
                      <Dialog.Close asChild>
                        <button
                          type="button"
                          className="lightbox-close-btn"
                          aria-label="Close details"
                        >
                          <FiX />
                        </button>
                      </Dialog.Close>
                      <img src={lightboxImage.image} alt={lightboxImage.title} />
                      <div className="lightbox-details-panel">
                        <span className="lightbox-tag">{lightboxImage.eventType}</span>
                        <Dialog.Title asChild>
                          <h3>{lightboxImage.title}</h3>
                        </Dialog.Title>
                        <Dialog.Description asChild>
                          <p>{lightboxImage.description}</p>
                        </Dialog.Description>
                        <span className="lightbox-loc"><FiMapPin /> Located in {lightboxImage.location}</span>
                        <a href={whatsappUrl} target="_blank" rel="noreferrer" className="lightbox-whatsapp-action">
                          Inquire About This Setup
                        </a>
                      </div>
                    </motion.div>
                  </Dialog.Content>
                </motion.div>
              </Dialog.Overlay>
            </Dialog.Portal>
          )}
        </AnimatePresence>
      </Dialog.Root>
    </>
  );
}

export default Home;
