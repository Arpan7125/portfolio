import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiGithub, FiExternalLink, FiX } from 'react-icons/fi'
import './Projects.css'

const projects = [
  {
    title: 'UberClone',
    category: 'Full Stack',
    description: 'Full-stack ride-sharing application with real-time booking, live tracking, and luggage management. Features dynamic routing and fare calculation.',
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&h=400&fit=crop',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'Google Maps API'],
    features: [
      'Real-time communication using Socket.io',
      'Dynamic routing with Google Maps API',
      'Fare calculation system',
      'Responsive user interfaces'
    ],
    github: 'https://github.com/Arpan7125',
    color: '#00d4ff'
  },
  {
    title: 'College Vehicle Management System',
    category: 'Web App',
    description: 'Centralized platform for fleet tracking, registration, and maintenance scheduling with role-based access control.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'CSS3'],
    features: [
      'Fleet tracking and registration',
      'Maintenance scheduling',
      'Role-based access control',
      'Responsive booking interface'
    ],
    github: 'https://github.com/Arpan7125',
    color: '#7c3aed'
  },
  {
    title: 'AI-Powered Mining Law Chatbot',
    category: 'AI/ML',
    description: 'AI-driven chatbot for Ministry of Mining Law queries. Features NLP for context-aware responses and regulatory compliance assistance.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
    tech: ['React.js', 'Node.js', 'MongoDB', 'NLP', 'AI/ML'],
    features: [
      'AI-driven query processing',
      'NLP for context-aware responses',
      'Structured legislation database',
      'Fast query resolution'
    ],
    github: 'https://github.com/Arpan7125',
    badge: '🏆 SIH Winner',
    color: '#ec4899'
  }
]

function ProjectCard({ project, index, onSelect }) {
  return (
    <motion.div
      className="project-card glass-card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{ y: -10, rotateY: 5, rotateX: 5 }}
      style={{ '--accent-color': project.color }}
      onClick={() => onSelect(project)}
    >
      <div className="project-image">
        <img src={project.image} alt={project.title} loading="lazy" />
        <div className="project-overlay">
          <span>View Details</span>
        </div>
        {project.badge && <div className="project-badge">{project.badge}</div>}
      </div>
      
      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        
        <div className="project-tech">
          {project.tech.slice(0, 4).map((tech) => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
          {project.tech.length > 4 && (
            <span className="tech-more">+{project.tech.length - 4}</span>
          )}
        </div>
        
        <div className="project-links">
          <a href={project.github} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
            <FiGithub /> Code
          </a>
        </div>
      </div>
    </motion.div>
  )
}

function ProjectModal({ project, onClose }) {
  if (!project) return null

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="project-modal glass-card"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        style={{ '--accent-color': project.color }}
      >
        <button className="modal-close" onClick={onClose}>
          <FiX />
        </button>

        <div className="modal-image">
          <img src={project.image} alt={project.title} />
        </div>

        <div className="modal-content">
          <h2>{project.title}</h2>
          {project.badge && <span className="modal-badge">{project.badge}</span>}
          <p>{project.description}</p>

          <h4>Key Features</h4>
          <ul className="features-list">
            {project.features.map((feature, i) => (
              <li key={i}>{feature}</li>
            ))}
          </ul>

          <h4>Technologies</h4>
          <div className="modal-tech">
            {project.tech.map((tech) => (
              <span key={tech} className="tech-tag">{tech}</span>
            ))}
          </div>

          <div className="modal-links">
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <FiGithub /> View on GitHub
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All')
  const categories = ['All', ...new Set(projects.map((project) => project.category))]
  const visibleProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Featured Projects
        </motion.h2>

        <motion.p
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Some of the things I've built
        </motion.p>

        <motion.div
          className="projects-filters"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-chip ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </motion.div>

        <div className="projects-grid">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
