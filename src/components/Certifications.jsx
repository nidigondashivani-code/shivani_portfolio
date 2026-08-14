import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { FiAward, FiStar, FiCheckCircle } from 'react-icons/fi';
import styles from './Certifications.module.css';

const certs = [
  {
    icon: <FiAward />,
    title: 'Java Full Stack Development',
    issuer: 'Melmatech / Industry Certification',
    year: '2026',
    color: '#f89820',
    badge: 'Certified',
  },
  {
    icon: <FiStar />,
    title: 'Responsive Web Development Design',
    issuer: 'Certified Developer',
    year: '2025',
    color: '#61dafb',
    badge: 'Certified',
  },
  {
    icon: <FiCheckCircle />,
    title: 'Python Full Stack Development',
    issuer: 'Proficient / In Progress',
    year: '2026',
    color: '#00e676',
    badge: 'Proficient',
  },
];

export default function Certifications() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="certifications" className={`section ${styles.certs}`}>
      <div className="container" ref={ref}>
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">My Credentials</span>
          <h2 className="section-title">Certifications</h2>
          <div className="section-line" />
        </motion.div>

        <div className={styles.grid}>
          {certs.map((cert, idx) => (
            <motion.div
              key={cert.title}
              className={`glass-card ${styles.card}`}
              style={{ '--cert-color': cert.color }}
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              {/* Glow accent */}
              <div className={styles.cardGlow} style={{ background: cert.color }} />

              <div className={styles.iconWrap} style={{ background: `${cert.color}20`, borderColor: `${cert.color}40` }}>
                <span style={{ color: cert.color }}>{cert.icon}</span>
              </div>

              <div className={styles.badge} style={{ color: cert.color, background: `${cert.color}15`, borderColor: `${cert.color}30` }}>
                {cert.badge}
              </div>

              <h3 className={styles.title}>{cert.title}</h3>
              <p className={styles.issuer}>{cert.issuer}</p>
              <span className={styles.year}>{cert.year}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
