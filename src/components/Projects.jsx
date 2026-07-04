import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiLinkedin, FiX, FiExternalLink, FiGlobe } from 'react-icons/fi';
import styles from './Projects.module.css';

const projects = [
  {
    title: 'Asset Management System',
    tech: ['Java', 'Spring Boot', 'Microservices', 'MySQL'],
    desc: 'Enterprise-grade asset management with microservices architecture — API Gateway, Auth Service, Employee & Asset Services, Kafka messaging, Redis caching, and Docker containerization.',
    img: '/assets/img/asset-management.png',
    github: 'https://github.com/nidigondashivani-code/assert_management',
    live: 'https://steady-meerkat-d66589.netlify.app/',
    linkedin: 'https://www.linkedin.com/in/shivani-nidigonda',
    color: '#f89820',
    emoji: '📦',
  },
  {
    title: 'Employee Management',
    tech: ['Spring Boot', 'Java', 'MySQL'],
    desc: 'A robust backend application built with Spring Boot to handle record keeping, scheduling, and management of employees.',
    img: '/assets/img/student-management.png',
    github: 'https://github.com/nidigondashivani-code/Spring_Employee_Mangement',
    linkedin: 'https://www.linkedin.com/in/shivani-nidigonda',
    color: '#6db33f',
    emoji: '👥',
  },
  {
    title: 'Personal Portfolio',
    tech: ['HTML', 'CSS', 'React'],
    desc: 'You are looking at it! A responsive, premium-styled portfolio website featuring dark mode aesthetics and smooth animations.',
    img: '/assets/img/portfolio-project.png',
    github: 'https://github.com/shivaninidigonda-code',
    linkedin: 'https://www.linkedin.com/in/shivani-nidigonda',
    color: '#61dafb',
    emoji: '💼',
  },
  {
    title: 'Food Ordering System',
    tech: ['Java', 'JSP', 'Servlet'],
    desc: 'A web-based food ordering platform allowing users to browse menus, place orders, and track deliveries using Java Server Pages.',
    img: '/assets/img/food-ordering.png',
    github: 'https://github.com/shivaninidigonda-code',
    linkedin: 'https://www.linkedin.com/in/shivani-nidigonda',
    color: '#ff6b6b',
    emoji: '🍕',
  },
  {
    title: 'Vehicle Parking System',
    tech: ['Java', 'CUI', 'OOP'],
    desc: 'A Console User Interface application for managing parking slots, vehicle entry/exit, and fee calculation.',
    img: '/assets/img/vehicle-parking.png',
    github: 'https://github.com/shivaninidigonda-code',
    linkedin: 'https://www.linkedin.com/in/shivani-nidigonda',
    color: '#a78bfa',
    emoji: '🚗',
  },
];

function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      className={styles.overlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className={`glass-card ${styles.modal}`}
        initial={{ scale: 0.8, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 30 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        onClick={e => e.stopPropagation()}
      >
        <button className={styles.closeBtn} onClick={onClose}><FiX /></button>

        <div className={styles.modalEmoji}>{project.emoji}</div>
        <h3 className={styles.modalTitle}>{project.title}</h3>
        <p className={styles.modalDesc}>{project.desc}</p>

        <div className={styles.modalTags}>
          {project.tech.map(t => (
            <span key={t} className={styles.techTag} style={{ borderColor: project.color, color: project.color }}>
              {t}
            </span>
          ))}
        </div>

        <p className={styles.modalCta}>View this project on:</p>
        <div className={styles.modalBtns}>
          <a href={project.github} target="_blank" rel="noreferrer" className={`btn btn-outline ${styles.ghBtn}`}>
            <FiGithub /> GitHub
          </a>
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className={`btn btn-primary ${styles.liveBtn}`}>
              <FiGlobe /> Live Demo
            </a>
          )}
          <a href={project.linkedin} target="_blank" rel="noreferrer" className={`btn btn-primary ${styles.liBtn}`}>
            <FiLinkedin /> LinkedIn
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({ project, idx, onOpen }) {
  return (
    <motion.article
      className={`glass-card ${styles.card}`}
      style={{ '--proj-color': project.color }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.55, delay: idx * 0.08 }}
      whileHover={{ y: -10 }}
    >
      <div className={styles.imgWrap}>
        <img
          src={project.img}
          alt={project.title}
          className={styles.projectImg}
          onError={e => {
            e.target.style.display = 'none';
            e.target.parentElement.classList.add(styles.imgError);
            e.target.parentElement.dataset.emoji = project.emoji;
          }}
        />
        <div className={styles.imgOverlay}>
          <button className={styles.viewBtn} onClick={() => onOpen(project)}>
            <FiExternalLink /> View Project
          </button>
        </div>
      </div>

      <div className={styles.cardBody}>
        <div className={styles.techRow}>
          {project.tech.map(t => (
            <span key={t} className={styles.techPill}>{t}</span>
          ))}
        </div>
        <h3 className={styles.cardTitle}>{project.title}</h3>
        <p className={styles.cardDesc}>{project.desc}</p>
        <div className={styles.cardActions}>
          <a href={project.github} target="_blank" rel="noreferrer" className={styles.actionLink}>
            <FiGithub /> Code
          </a>
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className={styles.actionLink}>
              <FiGlobe /> Live
            </a>
          )}
          <button className={styles.actionLink} onClick={() => onOpen(project)}>
            <FiExternalLink /> Details
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="projects" className="section">
      <div className="container" ref={ref}>
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">My Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <div className="section-line" />
        </motion.div>

        <div className={styles.grid}>
          {projects.map((project, idx) => (
            <ProjectCard key={project.title} project={project} idx={idx} onOpen={setSelected} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
