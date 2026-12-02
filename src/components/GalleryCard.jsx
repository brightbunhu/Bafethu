import { motion } from 'framer-motion';

function GalleryCard({ project }) {
  return (
    <motion.article
      className="gallery-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45 }}
    >
      <img src={project.image} alt={project.alt || project.title} />
      <div className="gallery-card-body">
        <span className="eyebrow">{project.eventType}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <small>{project.caption}</small>
      </div>
    </motion.article>
  );
}

export default GalleryCard;
