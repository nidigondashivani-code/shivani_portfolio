import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiLinkedin, FiX, FiExternalLink, FiGlobe, FiCpu, FiMic, FiMail, FiCheck, FiUsers, FiBookOpen } from 'react-icons/fi';
import { SiSpringboot, SiReact, SiFastapi, SiDjango, SiPostgresql } from 'react-icons/si';
import { FaDatabase } from 'react-icons/fa';
import styles from './Projects.module.css';

const projects = [
  {
    id: 'food-ordering-system',
    title: 'Food Ordering System (Voice & AI)',
    category: 'django',
    tech: ['Python', 'Django', 'Supabase (PostgreSQL)', 'React.js', 'Google Assistant API'],
    desc: 'Full-stack food ordering platform featuring Google Assistant voice-assisted ordering, rule-based AI food recommendations based on user order history, and real-time order tracking.',
    features: [
      'Voice-activated ordering via Google Assistant API integration',
      'Rule-based AI recommendation engine based on user history & popularity',
      'Full cart management, menu browsing & real-time order tracking',
      'Supabase (PostgreSQL) database schema with Postman-validated REST APIs'
    ],
    img: '/assets/img/food-ordering.png',
    github: 'https://github.com/nidigondashivani-code/Food_ordering_System.git',
    linkedin: 'https://www.linkedin.com/in/shivani-nidigonda',
    color: '#ff5252',
    emoji: '🍕',
    badge: 'Voice & AI Powered',
    icon: <FiMic />,
    bentoSpan: 'span8',
    isHero: true,
  },
  {
    id: 'smart-email-app',
    title: 'Smart AI Email App',
    category: 'django',
    tech: ['Django', 'Python', 'AI Summarizer', 'Email Templates', 'REST API'],
    desc: 'Intelligent Django email web app equipped with AI thread summarization to quickly extract key insights and action items, custom HTML email templates, and automated response drafts.',
    features: [
      'AI text summarizer for long email threads & discussions',
      'Customizable reusable HTML email template engine',
      'Clean inbox dashboard & automated response drafts',
      'Built using Django Framework with secure API design'
    ],
    img: '/assets/img/email-app.png',
    github: 'https://github.com/nidigondashivani-code/email_app.git',
    linkedin: 'https://www.linkedin.com/in/shivani-nidigonda',
    color: '#00d2d3',
    emoji: '📧',
    badge: 'AI Summarizer',
    icon: <FiMail />,
    bentoSpan: 'span4',
    isHero: false,
  },
  {
    id: 'asset-management-system',
    title: 'Asset Management System',
    category: 'java',
    tech: ['Spring Boot', 'Hibernate', 'Redis', 'React.js', 'MySQL'],
    desc: 'Enterprise asset tracking platform covering asset registration, allocation, maintenance, and retirement workflows with Redis caching for high API performance.',
    features: [
      'Asset registration, allocation & retirement workflows',
      'Real-time tracking dashboard built with React.js',
      'Redis caching for accelerated API response performance',
      'Optimized indexed MySQL queries and data consistency tests'
    ],
    img: '/assets/img/asset-management.png',
    github: 'https://github.com/nidigondashivani-code/assert_management',
    live: 'https://steady-meerkat-d66589.netlify.app/',
    linkedin: 'https://www.linkedin.com/in/shivani-nidigonda',
    color: '#f89820',
    emoji: '📦',
    badge: 'Spring Boot & Redis',
    icon: <SiSpringboot />,
    bentoSpan: 'span6',
    isHero: false,
  },
  {
    id: 'employee-management-system',
    title: 'Employee Management System',
    category: 'java',
    tech: ['Spring Boot', 'Java', 'Oracle DB', 'Spring Data JPA', 'REST API'],
    desc: 'Spring Boot corporate employee management service implementing RESTful CRUD modules and Spring Data JPA to reduce boilerplate SQL by 60%.',
    features: [
      'Full Employee CRUD operations with Oracle DB integration',
      'Reduced boilerplate SQL code by 60% using Spring Data JPA',
      'Applied OOP principles for clean, maintainable architecture',
      'Postman-tested RESTful endpoints and integration tests'
    ],
    img: '/assets/img/student-management.png',
    github: 'https://github.com/nidigondashivani-code/Spring_Employee_Mangement',
    linkedin: 'https://www.linkedin.com/in/shivani-nidigonda',
    color: '#6db33f',
    emoji: '👥',
    badge: 'Oracle DB & JPA',
    icon: <FaDatabase />,
    bentoSpan: 'span6',
    isHero: false,
  },
  {
    id: 'contact-management-system',
    title: 'Contact Management System',
    category: 'python',
    tech: ['FastAPI', 'Python', 'Pydantic', 'Swagger / OpenAPI', 'REST API'],
    desc: 'RESTful Contact Management System engineered using FastAPI with Pydantic input validation models, structured error handling, and auto-generated Swagger OpenAPI docs.',
    features: [
      'FastAPI Contact CRUD operations with Pydantic models',
      'Auto-generated interactive Swagger/OpenAPI documentation',
      'Structured error handling & modular REST API design',
      'High-performance asynchronous Python backend'
    ],
    img: '/assets/img/vehicle-parking.png',
    github: 'https://github.com/nidigondashivani-code/contacts_management',
    linkedin: 'https://www.linkedin.com/in/shivani-nidigonda',
    color: '#00e676',
    emoji: '📇',
    badge: 'FastAPI Backend',
    icon: <SiFastapi />,
    bentoSpan: 'span4',
    isHero: false,
  },
  {
    id: 'bento-portfolio',
    title: 'Developer Bento Portfolio',
    category: 'frontend',
    tech: ['React.js', 'Vite', 'Framer Motion', 'Bento UI', 'CSS Modules'],
    desc: 'Responsive, high-performance personal developer portfolio built with React.js, glassmorphic design system, and modern Bento Grid architecture.',
    features: [
      'Modern Bento Grid multi-size card layout',
      'Dark / Light theme engine with custom CSS tokens',
      'Interactive project modal popups & category tabs',
      'Fully responsive & animated UI components'
    ],
    img: '/assets/img/portfolio-project.png',
    github: 'https://github.com/nidigondashivani-code',
    live: 'https://wondrous-custard-67b781.netlify.app',
    linkedin: 'https://www.linkedin.com/in/shivani-nidigonda',
    color: '#61dafb',
    emoji: '💼',
    badge: 'React & Bento UI',
    icon: <SiReact />,
    bentoSpan: 'span8',
    isHero: false,
  },
];

const categories = [
  { label: 'All Work', value: 'all' },
  { label: 'Django & Python', value: 'django' },
  { label: 'Java & Spring Boot', value: 'java' },
  { label: 'FastAPI', value: 'python' },
  { label: 'Frontend & UI', value: 'frontend' },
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
        initial={{ scale: 0.85, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0, y: 30 }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        onClick={e => e.stopPropagation()}
        style={{ borderTop: `4px solid ${project.color}` }}
      >
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
          <FiX />
        </button>

        <div className={styles.modalHeader}>
          <span className={styles.modalBadge} style={{ background: `${project.color}22`, color: project.color, borderColor: `${project.color}44` }}>
            {project.emoji} {project.badge}
          </span>
          <h3 className={styles.modalTitle}>{project.title}</h3>
        </div>

        <p className={styles.modalDesc}>{project.desc}</p>

        {project.features && (
          <div className={styles.featuresSection}>
            <h4 className={styles.featuresHeading}>Key Highlights & Features:</h4>
            <ul className={styles.featuresList}>
              {project.features.map(f => (
                <li key={f} className={styles.featureItem}>
                  <span className={styles.checkIcon} style={{ color: project.color }}><FiCheck /></span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className={styles.modalTags}>
          {project.tech.map(t => (
            <span key={t} className={styles.techTag} style={{ borderColor: `${project.color}66`, color: project.color }}>
              {t}
            </span>
          ))}
        </div>

        <div className={styles.modalBtns}>
          <a href={project.github} target="_blank" rel="noreferrer" className={`btn btn-primary ${styles.ghBtn}`} style={{ background: project.color, borderColor: project.color }}>
            <FiGithub /> GitHub Repository
          </a>
          {project.live && (
            <a href={project.live} target="_blank" rel="noreferrer" className={`btn btn-outline ${styles.liveBtn}`}>
              <FiGlobe /> Live Demo
            </a>
          )}
          <a href={project.linkedin} target="_blank" rel="noreferrer" className={`btn btn-outline ${styles.liBtn}`}>
            <FiLinkedin /> LinkedIn
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

function BentoCard({ project, idx, onOpen }) {
  return (
    <motion.article
      className={`glass-card ${styles.bentoCard} ${styles[project.bentoSpan]} ${project.isHero ? styles.heroCard : ''}`}
      style={{ '--proj-color': project.color }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: idx * 0.06 }}
      whileHover={{ y: -6 }}
      layout
    >
      <div className={styles.cardGlow} style={{ background: `radial-gradient(circle at 80% 20%, ${project.color}18, transparent 70%)` }} />

      <div className={styles.cardHeaderRow}>
        <span className={styles.badgePill} style={{ background: `${project.color}15`, color: project.color, borderColor: `${project.color}40` }}>
          <span className={styles.badgeIcon}>{project.icon}</span>
          {project.badge}
        </span>
        <span className={styles.cardEmoji}>{project.emoji}</span>
      </div>

      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{project.title}</h3>
        <p className={styles.cardDesc}>{project.desc}</p>

        <div className={styles.techRow}>
          {project.tech.map(t => (
            <span key={t} className={styles.techPill}>{t}</span>
          ))}
        </div>
      </div>

      <div className={styles.cardFooter}>
        <a href={project.github} target="_blank" rel="noreferrer" className={styles.actionBtn} title="GitHub Repository">
          <FiGithub /> <span>Code</span>
        </a>
        {project.live && (
          <a href={project.live} target="_blank" rel="noreferrer" className={styles.actionBtn} title="Live Demo">
            <FiGlobe /> <span>Live</span>
          </a>
        )}
        <button className={`${styles.actionBtn} ${styles.primaryAction}`} onClick={() => onOpen(project)} style={{ background: project.color }}>
          <FiExternalLink /> <span>Details</span>
        </button>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selected, setSelected] = useState(null);
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="section">
      <div className="container" ref={ref}>
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Bento Showcase</span>
          <h2 className="section-title">Featured Resume Projects</h2>
          <div className="section-line" />
        </motion.div>

        {/* Category Filter Tabs */}
        <motion.div
          className={styles.filterTabs}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          {categories.map(cat => (
            <button
              key={cat.value}
              className={`${styles.filterBtn} ${activeCategory === cat.value ? styles.filterBtnActive : ''}`}
              onClick={() => setActiveCategory(cat.value)}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Bento Grid Container */}
        <motion.div className={styles.bentoGrid} layout>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <BentoCard key={project.id} project={project} idx={idx} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
