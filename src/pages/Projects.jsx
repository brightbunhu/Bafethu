import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Dialog from '@radix-ui/react-dialog';
import { FiFilter, FiMapPin, FiX } from 'react-icons/fi';
import Seo from '../components/Seo.jsx';
import { pageSeo } from '../data/seo.js';
import { projects } from '../data/projects.js';
import { business, WHATSAPP_NUMBER } from '../data/business.js';

const categories = ['All', 'Weddings', 'Corporate', 'Church', 'Graduation', 'Birthday', 'Funeral'];

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') {
      return projects;
    }
    return projects.filter((project) => project.eventType === activeCategory);
  }, [activeCategory]);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Bafethu Events & Logistics, I am interested in one of your event setups.'
  )}`;

  return (
    <>
      <Seo {...pageSeo.projects} />

      {/* Page Hero */}
      <section className="premium-page-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="hero-eyebrow">PORTFOLIO SHOWCASE</span>
            <h1>Our Completed Projects</h1>
            <p>A curated look at weddings, conferences, church assemblies, and ceremonies we have staged.</p>
          </motion.div>
        </div>
      </section>

      {/* Projects Portfolio Section */}
      <section className="premium-section">
        <div className="container">
          {/* Filtering Tabs */}
          <div className="portfolio-filter-buttons centered-filters" role="tablist" aria-label="Project categories">
            <div className="filter-header-label">
              <FiFilter />
              <span>Event Categories</span>
            </div>
            <div className="filter-buttons-scroll-wrap">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-tab-btn ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Layout */}
          <motion.div 
            className="portfolio-masonry-grid"
            layout
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.button
                  type="button"
                  key={`${project.title}-${index}`}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="portfolio-item-card"
                  onClick={() => setLightboxImage(project)}
                  aria-label={`View ${project.title} in ${project.location}`}
                >
                  <div className="portfolio-card-img-wrapper">
                    <img src={project.image} alt={`${project.title} in ${project.location}`} loading="lazy" decoding="async" />
                    <div className="portfolio-card-hover-overlay">
                      <div className="overlay-content-block">
                        <span className="overlay-tag">{project.eventType}</span>
                        <h4>{project.title}</h4>
                        <span className="overlay-loc"><FiMapPin /> {project.location}</span>
                        <span className="overlay-action-btn">Tap to View</span>
                      </div>
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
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

export default Projects;
